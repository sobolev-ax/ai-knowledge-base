import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ServerStyleSheet } from "styled-components";
import { describe, expect, it } from "vitest";
import { Button, type ButtonVariant } from "../Button";

function renderWithStyles(element: ReactElement) {
  const sheet = new ServerStyleSheet();

  try {
    const html = renderToStaticMarkup(sheet.collectStyles(element));
    return {
      html,
      styles: sheet.getStyleTags(),
    };
  } finally {
    sheet.seal();
  }
}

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
    expect(
      renderWithStyles(<Button loading>Saving</Button>),
    ).toMatchSnapshot();
  });
});

describe("Button behavior", () => {
  it("disables the button and marks it busy while loading", () => {
    render(<Button loading>Saving</Button>);

    const button = screen.getByRole("button", { name: "Saving" });
    expect((button as HTMLButtonElement).disabled).toBe(true);
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });
});
