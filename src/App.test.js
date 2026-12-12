import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("Portfolio - Application rendering", () => {
  test("renders the application without crashing", () => {
    const { container } = render(<App />);
    expect(container.firstChild).toBeInTheDocument();
  });

  test("renders the portfolio owner name", () => {
    render(<App />);

    expect(
      screen.getAllByText(/Vincent Desmouceaux/i).length
    ).toBeGreaterThan(0);
  });

  test("renders the professional title", () => {
    render(<App />);

    expect(
      screen.getAllByText(/Machine Learning Engineer/i).length
    ).toBeGreaterThan(0);
  });
});

describe("Portfolio - Navigation", () => {
  const sections = [
    "About me",
    "Education",
    "Experience",
    "Projects",
    "Contact",
  ];

  test.each(sections)(
    "renders the %s navigation link",
    (section) => {
      render(<App />);

      expect(
        screen.getAllByRole("link", {
          name: new RegExp(`^${section}$`, "i"),
        }).length
      ).toBeGreaterThan(0);
    }
  );
});

describe("Portfolio - Image optimization", () => {
  test("renders the profile picture with explicit dimensions", () => {
    const { container } = render(<App />);

    const image = container.querySelector("img.profile-pic");

    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("width");
    expect(image).toHaveAttribute("height");

    expect(Number(image.getAttribute("width"))).toBeGreaterThan(0);
    expect(Number(image.getAttribute("height"))).toBeGreaterThan(0);
  });

  test("all lazy-loaded images have explicit dimensions", () => {
    const { container } = render(<App />);

    const images = [
      ...container.querySelectorAll('img[loading="lazy"]'),
    ];

    expect(images.length).toBeGreaterThan(0);

    const invalidImages = images
      .filter(
        (image) =>
          !(Number(image.getAttribute("width")) > 0) ||
          !(Number(image.getAttribute("height")) > 0)
      )
      .map((image) => image.getAttribute("alt"));

    expect(invalidImages).toEqual([]);
  });

  test("all images provide alternative text attributes", () => {
    const { container } = render(<App />);

    const images = [...container.querySelectorAll("img")];

    expect(images.length).toBeGreaterThan(0);

    images.forEach((image) => {
      expect(image).toHaveAttribute("alt");
    });
  });
});

describe("Portfolio - External link security", () => {
  test("external links opened in new tabs prevent opener access", () => {
    const { container } = render(<App />);

    const links = [
      ...container.querySelectorAll('a[target="_blank"]'),
    ];

    expect(links.length).toBeGreaterThan(0);

    links.forEach((link) => {
      const rel = (link.getAttribute("rel") || "")
        .split(/\s+/);

      expect(
        rel.includes("noopener") || rel.includes("noreferrer")
      ).toBe(true);
    });
  });
});
