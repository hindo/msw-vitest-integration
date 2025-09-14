import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "./store/Store";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "./App";

describe("App", () => {
  it("should render Home route", () => {
    const { getByTestId } = render(
      <Provider store={store}>
        <MemoryRouter
          initialEntries={["/"]}
          future={{
            v7_relativeSplatPath: true,
            v7_startTransition: true,
          }}
        >
          <AppRoutes />
        </MemoryRouter>
      </Provider>,
    );

    expect(getByTestId("page-header").textContent).toEqual("Home");
  });

  it("should render Location route", () => {
    const { getByTestId } = render(
      <Provider store={store}>
        <MemoryRouter
          initialEntries={["/locations"]}
          future={{
            v7_relativeSplatPath: true,
            v7_startTransition: true,
          }}
        >
          <AppRoutes />
        </MemoryRouter>
      </Provider>,
    );

    expect(getByTestId("page-header").textContent).toEqual("Locations");
  });
});
