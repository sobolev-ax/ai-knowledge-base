import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ThemeProvider } from "@theme";
import { SwitchTheme } from "../SwitchTheme";
import { switchThemeTestData } from "../_mocks_/SwitchTheme.mocks";

afterEach(cleanup);

beforeEach(() => {
  window.localStorage.clear();
});

describe("SwitchTheme", () => {
  it("switches the active theme and persists the selection", async () => {
    render(
      <ThemeProvider>
        <SwitchTheme />
      </ThemeProvider>,
    );

    const toggle = screen.getByRole("switch", {
      name: switchThemeTestData.label,
    });
    expect(toggle.getAttribute("aria-checked")).toBe(
      String(switchThemeTestData.initialChecked),
    );

    fireEvent.click(toggle);

    await waitFor(() => {
      expect(toggle.getAttribute("aria-checked")).toBe(
        String(switchThemeTestData.enabledChecked),
      );
      expect(window.localStorage.getItem(switchThemeTestData.storageKey)).toBe(
        switchThemeTestData.enabledValue,
      );
    });
  });
});
