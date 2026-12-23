import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithStyles } from "@tests";
import { ThemeProvider } from "@theme";
import { Button, type ButtonVariant } from "../Button";

describe("Button snapshots", () => {
  it.each<ButtonVariant>(["primary", "secondary", "danger"])(
    "renders the %s variant",
    (variant) => {
      expect(
        renderWithStyles(<Button variant={variant}>Continue</Button>),
      ).toMatchSnapshot();
    },
  );

  it("renders the loading state", () => {
    expect(renderWithStyles(<Button loading>Saving</Button>)).toMatchSnapshot();
  });
});

describe("Button behavior", () => {
  it("disables the button and marks it busy while loading", () => {
    render(
      <ThemeProvider>
        <Button loading>Saving</Button>
      </ThemeProvider>,
    );

    const button = screen.getByRole("button", { name: "Saving" });
    expect((button as HTMLButtonElement).disabled).toBe(true);
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it("renders a link button with its icon", () => {
    render(
      <ThemeProvider>
        <Button as="link" href="/next" rightIcon="arrowRight">
          Continue
        </Button>
      </ThemeProvider>,
    );

    const link = screen.getByRole("link", { name: "Continue" });
    expect(link.getAttribute("href")).toBe("/next");
    expect(link.querySelector("svg")).not.toBeNull();
  });
});
