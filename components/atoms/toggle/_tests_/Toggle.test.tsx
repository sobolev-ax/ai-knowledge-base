import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeProvider } from "@theme";
import { Toggle } from "../Toggle";

describe("Toggle", () => {
  it("exposes its checked state and reports changes", () => {
    let checked = false;
    const onChange = (nextChecked: boolean) => {
      checked = nextChecked;
    };

    render(
      <ThemeProvider>
        <Toggle
          aria-label="Example toggle"
          checked={checked}
          onChange={onChange}
        />
      </ThemeProvider>,
    );

    const toggle = screen.getByRole("switch", { name: "Example toggle" });
    expect(toggle.getAttribute("aria-checked")).toBe("false");

    fireEvent.click(toggle);

    expect(checked).toBe(true);
  });
});
