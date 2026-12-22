import React, { useEffect, useRef, useState } from "react";

export default function AnimatedVideo({
  sources,
  poster,
  label,
  width,
  height,
  className = "",
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;

    const query = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleChange = (event) => {
      setReducedMotion(event.matches);
    };

    query.addEventListener("change", handleChange);

    return () => {
      query.removeEventListener("change", handleChange);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  const shouldPlay = visible && !paused && !reducedMotion;

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    let active = true;
    let pending = false;

    const startPlayback = () => {
      if (!active || !shouldPlay || pending) return;

      if (!video.paused) return;

      pending = true;

      Promise.resolve(video.play())
        .catch((error) => {
          if (!active) return;

          console.warn("[AnimatedVideo] Playback rejected", {
            name: error.name,
            message: error.message,
            source: video.currentSrc,
            readyState: video.readyState,
            networkState: video.networkState,
          });
        })
        .finally(() => {
          pending = false;
        });
    };

    if (shouldPlay) {
      video.muted = true;
      video.defaultMuted = true;

      video.addEventListener("canplay", startPlayback);
      video.addEventListener("loadeddata", startPlayback);

      startPlayback();
    } else {
      video.pause();
    }

    return () => {
      active = false;

      video.removeEventListener("canplay", startPlayback);
      video.removeEventListener("loadeddata", startPlayback);
    };
  }, [shouldPlay]);

  return (
    <div
      ref={containerRef}
      className={`animated-video ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {visible && !reducedMotion ? (
        <video
          ref={videoRef}
          poster={poster}
          width={width}
          height={height}
          muted
          loop
          playsInline
          preload="auto"
          aria-label={label}
        >
          {sources.map(({ src, type }) => (
            <source key={src} src={src} type={type} />
          ))}
        </video>
      ) : (
        <img
          src={poster}
          alt={label}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
        />
      )}

      {!reducedMotion && (
        <button
          type="button"
          className="animation-control"
          aria-label={`${paused ? "Play" : "Pause"} ${label}`}
          onClick={() => setPaused((previous) => !previous)}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
      )}
    </div>
  );
}
