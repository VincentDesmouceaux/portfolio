from pathlib import Path
from playwright.sync_api import sync_playwright
import json
import os

BASE_URL = os.getenv("BASE_URL", "http://127.0.0.1:3800")
BROWSER = os.getenv("E2E_BROWSER", "chromium")

if BROWSER not in {"chromium", "webkit"}:
    raise ValueError(f"Unsupported browser: {BROWSER}")

OUTPUT = Path(
    os.getenv("E2E_OUTPUT", f"e2e-results/{BROWSER}")
)

OUTPUT.mkdir(parents=True, exist_ok=True)

results = []
errors = []
network_errors = []


def check(name, condition, details=None):
    status = "PASS" if condition else "FAIL"

    results.append({
        "test": name,
        "status": status,
        "details": details
    })

    print(f"[{status}] {name}")

    if details is not None:
        print(f"       {details}")


with sync_playwright() as playwright:

    browser = getattr(playwright, BROWSER).launch(
        headless=True
    )

    for device, viewport in [
        ("desktop", {"width": 1440, "height": 900}),
        ("mobile", {"width": 390, "height": 844}),
    ]:

        print(f"\n===== {device.upper()} =====")

        context = browser.new_context(
            viewport=viewport,
            device_scale_factor=1,
            reduced_motion="no-preference"
        )

        page = context.new_page()

        page.on("console", lambda message: print("[BROWSER CONSOLE]", message.type, message.text) if "[AnimatedVideo]" in message.text else None)

        page.on(
            "pageerror",
            lambda error: errors.append(str(error))
        )

        page.on(
            "requestfailed",
            lambda request: network_errors.append({
                "url": request.url,
                "failure": request.failure
            })
        )

        response = page.goto(
            BASE_URL,
            wait_until="domcontentloaded"
        )

        check(
            f"{device}: HTTP 200",
            response is not None and response.status == 200
        )

        page.wait_for_timeout(1000)

        check(
            f"{device}: absence de débordement horizontal",
            page.evaluate("""
                document.documentElement.scrollWidth
                <= window.innerWidth
            """)
        )

        animations = page.locator(".animated-video")

        check(
            f"{device}: deux animations présentes",
            animations.count() == 2
        )

        for index in range(animations.count()):

            animation = animations.nth(index)

            animation.scroll_into_view_if_needed()

            video = animation.locator("video")

            try:
                video.wait_for(
                    state="attached",
                    timeout=10000
                )

                video.evaluate("""
                    video => new Promise((resolve, reject) => {
                        const deadline = Date.now() + 10000;

                        const timer = setInterval(() => {
                            if (
                                video.readyState >= 2 &&
                                !video.paused &&
                                video.currentTime > 0
                            ) {
                                clearInterval(timer);
                                resolve(true);
                            } else if (Date.now() > deadline) {
                                clearInterval(timer);
                                const diagnostics = {
                                    currentSrc: video.currentSrc,
                                    readyState: video.readyState,
                                    networkState: video.networkState,
                                    paused: video.paused,
                                    ended: video.ended,
                                    muted: video.muted,
                                    defaultMuted: video.defaultMuted,
                                    currentTime: video.currentTime,
                                    duration: video.duration,
                                    videoWidth: video.videoWidth,
                                    videoHeight: video.videoHeight,
                                    connected: video.isConnected,
                                    error: video.error ? {
                                        code: video.error.code,
                                        message: video.error.message
                                    } : null,
                                    sources: Array.from(
                                        video.querySelectorAll("source")
                                    ).map(source => ({
                                        src: source.src,
                                        type: source.type,
                                        support: video.canPlayType(source.type)
                                    })),
                                    codecs: {
                                        h264: video.canPlayType(
                                            'video/mp4; codecs="avc1.64001f"'
                                        ),
                                        vp9: video.canPlayType(
                                            'video/webm; codecs="vp9"'
                                        ),
                                        vp8: video.canPlayType(
                                            'video/webm; codecs="vp8"'
                                        )
                                    }
                                };

                                reject(new Error(
                                    "Playback timeout: " +
                                    JSON.stringify(diagnostics)
                                ));
                            }
                        }, 100);
                    })
                """)

                info = video.evaluate("""
                    video => ({
                        source: video.currentSrc,
                        duration: video.duration,
                        width: video.videoWidth,
                        height: video.videoHeight,
                        paused: video.paused,
                        muted: video.muted,
                        error: video.error
                            ? video.error.message
                            : null
                    })
                """)

                check(
                    f"{device}: animation {index + 1} en lecture",
                    not info["paused"] and info["error"] is None,
                    info
                )

                button = animation.locator("button")

                button.click()

                page.wait_for_timeout(300)

                check(
                    f"{device}: animation {index + 1} pause",
                    video.evaluate("video => video.paused")
                )

                button.click()

                page.wait_for_timeout(500)

                check(
                    f"{device}: animation {index + 1} reprise",
                    video.evaluate("video => !video.paused")
                )

                ratio = animation.evaluate("""
                    element => getComputedStyle(element).aspectRatio
                """)

                check(
                    f"{device}: ratio CSS explicite",
                    ratio != "auto",
                    ratio
                )

            except Exception as error:

                check(
                    f"{device}: animation {index + 1}",
                    False,
                    str(error)
                )

        page.evaluate("""
            window.scrollTo(
                0,
                document.documentElement.scrollHeight
            )
        """)

        try:
            page.wait_for_function(
                """() =>
                    document.querySelectorAll(
                        ".animated-video video"
                    ).length === 0
                """,
                timeout=5000
            )
            removed = True
        except Exception:
            removed = False

        check(
            f"{device}: vidéos retirées hors écran",
            removed,
            page.locator(".animated-video video").count()
        )

        # Parcourir la page pour déclencher les images lazy.
        page.evaluate("window.scrollTo(0, 0)")

        height = page.evaluate("""
            document.documentElement.scrollHeight
        """)

        for position in range(
            0, height, max(300, viewport["height"] // 2)
        ):
            page.evaluate(
                "(position) => window.scrollTo(0, position)",
                position
            )
            page.wait_for_timeout(250)

        page.wait_for_timeout(3000)

        broken = page.evaluate("""
            Array.from(document.images)
                .filter(img => img.complete && img.naturalWidth === 0)
                .map(img => ({
                    src: img.currentSrc || img.src,
                    alt: img.alt
                }))
        """)

        check(
            f"{device}: aucune image cassée détectée",
            len(broken) == 0,
            broken
        )

        pending = page.evaluate("""
            Array.from(document.images)
                .filter(img => !img.complete)
                .map(img => img.currentSrc || img.src)
        """)

        check(
            f"{device}: aucune image en attente",
            len(pending) == 0,
            pending
        )

        projects = page.evaluate("""
            Array.from(document.images)
                .filter(img =>
                    /cafewithavue|mysearchbar|photographer|deliveroo/i
                    .test(img.currentSrc || img.src)
                )
                .map(img => ({
                    src: img.currentSrc || img.src,
                    loaded: img.complete && img.naturalWidth > 0
                }))
        """)

        check(
            f"{device}: quatre captures locales chargées",
            len(projects) == 4 and
            all(project["loaded"] for project in projects),
            projects
        )

        page.evaluate("window.scrollTo(0, 0)")

        page.wait_for_timeout(500)

        page.screenshot(
            path=str(OUTPUT / f"{device}.png"),
            full_page=True
        )

        # Vérifier la préférence de réduction des animations.
        page.emulate_media(reduced_motion="reduce")

        page.wait_for_timeout(500)

        check(
            f"{device}: reduced motion sans vidéo",
            page.locator(".animated-video video").count() == 0
        )

        check(
            f"{device}: reduced motion avec posters",
            page.locator(".animated-video img").count() == 2
        )

        check(
            f"{device}: reduced motion sans contrôle",
            page.locator(".animation-control").count() == 0
        )

        context.close()

    browser.close()


check(
    "Aucune exception JavaScript",
    len(errors) == 0,
    errors
)

passed = sum(
    result["status"] == "PASS"
    for result in results
)

failed = len(results) - passed

report = {
    "passed": passed,
    "failed": failed,
    "results": results,
    "javascript_errors": errors,
    "network_errors": network_errors
}

(OUTPUT / "report.json").write_text(
    json.dumps(report, indent=2, ensure_ascii=False)
)

print("\n===== RESULTAT GLOBAL =====")
print(f"Tests réussis : {passed}")
print(f"Tests échoués : {failed}")
print(f"Erreurs réseau : {len(network_errors)}")
print(f"Rapport : {OUTPUT / 'report.json'}")

raise SystemExit(1 if failed else 0)
