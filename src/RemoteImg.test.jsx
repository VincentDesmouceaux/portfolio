import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { RemoteImg } from "./App";

describe("RemoteImg - Error handling", () => {
  test("replaces a failed image with its fallback", () => {
    render(
      <RemoteImg
        src="/original.png"
        fallbackSrc="/fallback.png"
        alt="Test image"
      />
    );

    const image = screen.getByAltText("Test image");

    fireEvent.error(image);

    expect(image.src).toBe(
      new URL("/fallback.png", document.baseURI).href
    );
  });

  test("does not repeatedly replace a failed fallback", () => {
    render(
      <RemoteImg
        src="/original.png"
        fallbackSrc="/fallback.png"
        alt="Test image"
      />
    );

    const image = screen.getByAltText("Test image");

    fireEvent.error(image);

    const fallbackUrl = image.src;

    fireEvent.error(image);

    expect(image.src).toBe(fallbackUrl);
  });

  test("handles image errors without a fallback", () => {
    render(
      <RemoteImg
        src="/original.png"
        alt="Test image"
      />
    );

    const image = screen.getByAltText("Test image");
    const originalUrl = image.src;

    fireEvent.error(image);

    expect(image.src).toBe(originalUrl);
  });
});

describe("RemoteImg - Rendering configuration", () => {
  test("applies explicit image dimensions", () => {
    render(
      <RemoteImg
        src="/test.png"
        alt="Test image"
        width={400}
        height={200}
      />
    );

    const image = screen.getByAltText("Test image");

    expect(image).toHaveAttribute("width", "400");
    expect(image).toHaveAttribute("height", "200");
    expect(image.style.aspectRatio).toBe("400 / 200");
  });

  test("supports images without known dimensions", () => {
    render(
      <RemoteImg
        src="/unknown-image.png"
        alt="Unknown image"
      />
    );

    const image = screen.getByAltText("Unknown image");

    expect(image).not.toHaveAttribute("width");
    expect(image).not.toHaveAttribute("height");
  });

  test("uses lazy loading and asynchronous decoding by default", () => {
    render(
      <RemoteImg
        src="/test.png"
        alt="Test image"
      />
    );

    const image = screen.getByAltText("Test image");

    expect(image).toHaveAttribute("loading", "lazy");
    expect(image).toHaveAttribute("decoding", "async");
    expect(image).toHaveAttribute("referrerpolicy", "no-referrer");
    expect(image).toHaveAttribute("data-fit", "contain");
  });

  test("supports eager loading and custom image styling", () => {
    render(
      <RemoteImg
        src="/test.png"
        alt="Test image"
        loading="eager"
        fit="cover"
        className="custom-image"
        style={{ borderRadius: "10px" }}
      />
    );

    const image = screen.getByAltText("Test image");

    expect(image).toHaveAttribute("loading", "eager");
    expect(image).toHaveAttribute("data-fit", "cover");
    expect(image).toHaveClass("custom-image");
    expect(image).toHaveStyle({ borderRadius: "10px" });
  });
});
