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

    const toggle = screen.getByRole("switch", { name: "Тёмная тема" });
    expect(toggle.getAttribute("aria-checked")).toBe("false");

    fireEvent.click(toggle);

    await waitFor(() => {
      expect(toggle.getAttribute("aria-checked")).toBe("true");
      expect(window.localStorage.getItem("ai-knowledge-base-theme")).toBe(
        "true",
      );
    });
  });
});
