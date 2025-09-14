import { describe, expect, it } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../store/Store";

import { Locations } from "./Locations";

describe("Location", () => {
  it("should render as expected", async () => {
    const { getByTestId } = render(
      <Provider store={store}>
        <Locations />
      </Provider>,
    );

    await waitFor(() => {
      expect(getByTestId("location-1").textContent).toContain("Ziemia");
      expect(getByTestId("location-1").textContent).toContain("Planeta");
    });
  });
});
