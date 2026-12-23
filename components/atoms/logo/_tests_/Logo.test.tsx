import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeProvider } from "@theme";
import { Logo } from "../Logo";

describe("Logo", () => {
  it("renders the standard AI-Docs logo by default", () => {
    render(
      <ThemeProvider>
        <Logo />
      </ThemeProvider>,
    );

    expect(screen.getByText("AI-Docs")).toBeTruthy();
    expect(
      screen
        .getByText("AI-Docs")
        .previousElementSibling?.getAttribute("aria-hidden"),
    ).toBe("true");
  });

  it("renders nothing for the none variant", () => {
    const { container } = render(
      <ThemeProvider>
        <Logo logo="none" />
      </ThemeProvider>,
    );

    expect(container.firstChild).toBeNull();
  });
});
