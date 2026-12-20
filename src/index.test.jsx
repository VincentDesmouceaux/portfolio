import ReactDOM from "react-dom/client";

vi.mock("react-dom/client", () => ({
  __esModule: true,
  default: {
    createRoot: vi.fn(),
  },
}));

test("initializes and renders the React application", async () => {
  document.body.innerHTML = '<div id="root"></div>';

  const render = vi.fn();

  ReactDOM.createRoot.mockReturnValue({
    render,
  });

  await import("./index");

  expect(ReactDOM.createRoot).toHaveBeenCalledWith(
    document.getElementById("root")
  );

  expect(render).toHaveBeenCalledTimes(1);

  document.body.innerHTML = "";
});
