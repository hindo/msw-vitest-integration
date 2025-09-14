import { describe, expect, it } from "vitest";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { Home } from "./Home";
import { Provider } from "react-redux";
import { store } from "../../store/Store";

describe("Home", () => {
  it("should render as expected", async () => {
    const { getByTestId } = render(
      <Provider store={store}>
        <Home />
      </Provider>,
    );

    await waitFor(() => {
      expect(getByTestId("name-1").textContent).toEqual("Piotrek");
    });
  }, 10_000);

  it("should render dialog", async () => {
    const { getByTestId } = render(
      <Provider store={store}>
        <Home />
      </Provider>,
    );

    await waitFor(() => {
      expect(getByTestId("name-1").textContent).toEqual("Piotrek");
    });

    const itemContainer = getByTestId("item-1-container");
    fireEvent.click(itemContainer);

    await waitFor(() => {
      expect(getByTestId("dialog").textContent).toContain("Piotrek");
    });
  }, 10_000);
});
