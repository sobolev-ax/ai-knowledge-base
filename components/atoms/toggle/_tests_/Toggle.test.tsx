import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeProvider } from "@theme";
import { toggleTestArgs } from "../_mocks_/Toggle.mocks";
import { Toggle } from "../Toggle";

describe("Toggle", () => {
  it("exposes its checked state and reports changes", () => {
    let checked = false;
    const onChange = (nextChecked: boolean) => {
      checked = nextChecked;
    };

    render(
      <ThemeProvider>
        <Toggle {...toggleTestArgs} checked={checked} onChange={onChange} />
      </ThemeProvider>,
    );

    const toggle = screen.getByRole("switch", {
      name: toggleTestArgs["aria-label"],
    });
    expect(toggle.getAttribute("aria-checked")).toBe(
      String(toggleTestArgs.checked),
    );

    fireEvent.click(toggle);

    expect(checked).toBe(true);
  });
});
