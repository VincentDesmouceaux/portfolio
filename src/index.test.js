import ReactDOM from "react-dom/client";

jest.mock("react-dom/client", () => ({
  __esModule: true,
  default: {
    createRoot: jest.fn(),
  },
}));

test("initializes and renders the React application", () => {
  document.body.innerHTML = '<div id="root"></div>';

  const render = jest.fn();

  ReactDOM.createRoot.mockReturnValue({
    render,
  });

  require("./index");

  expect(ReactDOM.createRoot).toHaveBeenCalledWith(
    document.getElementById("root")
  );

  expect(render).toHaveBeenCalledTimes(1);

  document.body.innerHTML = "";
});
