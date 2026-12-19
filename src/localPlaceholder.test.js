import { localPlaceholder } from "./App";

describe("localPlaceholder", () => {
  test("escapes XML special characters in SVG labels", () => {
    const label = String.fromCharCode(38, 60, 62, 34, 39);

    const result = localPlaceholder(label, 400, 220);

    expect(
      result.startsWith("data:image/svg+xml;charset=utf-8,")
    ).toBe(true);

    const svg = decodeURIComponent(
      result.slice(result.indexOf(",") + 1)
    );

    expect(svg).toContain("&amp;&lt;&gt;&quot;&apos;");
    expect(svg).toContain('width="400"');
    expect(svg).toContain('height="220"');
  });
});
