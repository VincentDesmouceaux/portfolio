import React from "react";
import {
  render,
  screen,
  fireEvent,
  act,
} from "@testing-library/react";

import AnimatedVideo from "./AnimatedVideo";

const props = {
  label: "Computer animation",
  poster: "/poster.webp",
  width: 420,
  height: 375,
  sources: [
    { src: "/animation.webm", type: "video/webm" },
    { src: "/animation.mp4", type: "video/mp4" },
  ],
};

let observerCallback;
let motionCallback;
let observe;
let disconnect;
let mediaQuery;
let play;
let pause;

const originalObserver = global.IntersectionObserver;
const originalMatchMedia = window.matchMedia;

function setVisibility(visible) {
  act(() => {
    observerCallback([
      { isIntersecting: visible },
    ]);
  });
}

beforeEach(() => {
  observerCallback = undefined;
  motionCallback = undefined;

  observe = jest.fn();
  disconnect = jest.fn();

  global.IntersectionObserver = jest.fn((callback) => {
    observerCallback = callback;

    return {
      observe,
      disconnect,
    };
  });

  mediaQuery = {
    matches: false,
    addEventListener: jest.fn((event, callback) => {
      motionCallback = callback;
    }),
    removeEventListener: jest.fn(),
  };

  window.matchMedia = jest.fn(() => mediaQuery);

  play = jest
    .spyOn(HTMLMediaElement.prototype, "play")
    .mockResolvedValue(undefined);

  pause = jest
    .spyOn(HTMLMediaElement.prototype, "pause")
    .mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();

  global.IntersectionObserver = originalObserver;
  window.matchMedia = originalMatchMedia;
});

test("displays the poster before entering the viewport", () => {
  const { container } = render(<AnimatedVideo {...props} />);

  const poster = screen.getByAltText(props.label);

  expect(poster).toHaveAttribute("src", props.poster);
  expect(poster).toHaveAttribute("width", "420");
  expect(poster).toHaveAttribute("height", "375");
  expect(container.querySelector("video")).toBeNull();
  expect(observe).toHaveBeenCalled();
});

test("loads and plays the video when visible", () => {
  const { container } = render(<AnimatedVideo {...props} />);

  setVisibility(true);

  const video = container.querySelector("video");

  expect(video).toBeInTheDocument();
  expect(video).toHaveAttribute("poster", props.poster);
  expect(video).toHaveAttribute("loop");
  expect(video).toHaveAttribute("playsinline");
  expect(video).toHaveAttribute("preload", "metadata");
  expect(video.muted).toBe(true);
  expect(play).toHaveBeenCalled();
});

test("preserves the preferred source order", () => {
  const { container } = render(<AnimatedVideo {...props} />);

  setVisibility(true);

  const sources = container.querySelectorAll("source");

  expect(sources).toHaveLength(2);
  expect(sources[0]).toHaveAttribute("type", "video/webm");
  expect(sources[1]).toHaveAttribute("type", "video/mp4");
});

test("pauses and resumes playback using the control", () => {
  render(<AnimatedVideo {...props} />);

  setVisibility(true);

  fireEvent.click(
    screen.getByRole("button", {
      name: "Pause Computer animation",
    })
  );

  expect(pause).toHaveBeenCalled();

  play.mockClear();

  fireEvent.click(
    screen.getByRole("button", {
      name: "Play Computer animation",
    })
  );

  expect(play).toHaveBeenCalled();
});

test("removes the video when leaving the viewport", () => {
  const { container } = render(<AnimatedVideo {...props} />);

  setVisibility(true);
  expect(container.querySelector("video")).toBeInTheDocument();

  setVisibility(false);
  expect(container.querySelector("video")).toBeNull();
  expect(screen.getByAltText(props.label)).toBeInTheDocument();
});

test("respects reduced motion preferences", () => {
  mediaQuery.matches = true;

  const { container } = render(<AnimatedVideo {...props} />);

  setVisibility(true);

  expect(container.querySelector("video")).toBeNull();
  expect(screen.getByAltText(props.label)).toBeInTheDocument();
  expect(screen.queryByRole("button")).toBeNull();
  expect(play).not.toHaveBeenCalled();
});

test("responds to changes in motion preferences", () => {
  const { container } = render(<AnimatedVideo {...props} />);

  setVisibility(true);

  expect(container.querySelector("video")).toBeInTheDocument();

  act(() => {
    motionCallback({ matches: true });
  });

  expect(container.querySelector("video")).toBeNull();

  act(() => {
    motionCallback({ matches: false });
  });

  expect(container.querySelector("video")).toBeInTheDocument();
});

test("supports browsers without IntersectionObserver", () => {
  global.IntersectionObserver = undefined;

  const { container } = render(<AnimatedVideo {...props} />);

  expect(container.querySelector("video")).toBeInTheDocument();
});

test("supports browsers without matchMedia", () => {
  window.matchMedia = undefined;

  const { container } = render(<AnimatedVideo {...props} />);

  setVisibility(true);

  expect(container.querySelector("video")).toBeInTheDocument();
});

test("handles rejected playback promises", async () => {
  play.mockRejectedValueOnce(
    new Error("Autoplay blocked")
  );

  render(<AnimatedVideo {...props} />);

  await act(async () => {
    observerCallback([{ isIntersecting: true }]);
  });

  expect(play).toHaveBeenCalled();
});

test("disconnects observers and listeners on unmount", () => {
  const { unmount } = render(<AnimatedVideo {...props} />);

  unmount();

  expect(disconnect).toHaveBeenCalled();

  expect(
    mediaQuery.removeEventListener
  ).toHaveBeenCalledWith(
    "change",
    expect.any(Function)
  );
});

test("preserves custom classes and intrinsic dimensions", () => {
  const { container } = render(
    <AnimatedVideo {...props} className="custom-video" />
  );

  const wrapper = container.querySelector(".animated-video");

  expect(wrapper).toHaveClass("custom-video");
  const poster = screen.getByAltText(props.label);

  expect(poster).toHaveAttribute("width", "420");
  expect(poster).toHaveAttribute("height", "375");

  setVisibility(true);

  const video = container.querySelector("video");

  expect(video).toHaveAttribute("width", "420");
  expect(video).toHaveAttribute("height", "375");
});
