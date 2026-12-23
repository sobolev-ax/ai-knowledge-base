import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithStyles } from "@tests";
import { ThemeProvider } from "@theme";
import {
  buttonLinkTestArgs,
  buttonLoadingTestArgs,
  buttonTestArgs,
  buttonTestVariants,
} from "../_mocks_/Button.mocks";
import { Button } from "../Button";

describe("Button snapshots", () => {
  it.each(buttonTestVariants)("renders the %s variant", (variant) => {
    expect(
      renderWithStyles(<Button {...buttonTestArgs} variant={variant} />),
    ).toMatchSnapshot();
  });

  it("renders the loading state", () => {
    expect(
      renderWithStyles(
        <Button loading>{buttonLoadingTestArgs.children}</Button>,
      ),
    ).toMatchSnapshot();
  });
});

describe("Button behavior", () => {
  it("disables the button and marks it busy while loading", () => {
    render(
      <ThemeProvider>
        <Button loading>{buttonLoadingTestArgs.children}</Button>
      </ThemeProvider>,
    );

    const button = screen.getByRole("button", {
      name: buttonLoadingTestArgs.children,
    });
    expect((button as HTMLButtonElement).disabled).toBe(true);
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it("renders a link button with its icon", () => {
    render(
      <ThemeProvider>
        <Button as="link" {...buttonLinkTestArgs} />
      </ThemeProvider>,
    );

    const link = screen.getByRole("link", {
      name: buttonLinkTestArgs.children,
    });
    expect(link.getAttribute("href")).toBe(buttonLinkTestArgs.href);
    expect(link.querySelector("svg")).not.toBeNull();
  });
});
