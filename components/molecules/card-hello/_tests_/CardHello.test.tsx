import { render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { ServerStyleSheet } from "styled-components";
import { describe, expect, it } from "vitest";
import { CardHello } from "../CardHello";

function renderWithStyles() {
  const sheet = new ServerStyleSheet();

  try {
    const html = renderToStaticMarkup(sheet.collectStyles(<CardHello />));
    return {
      html,
      styles: sheet.getStyleTags(),
    };
  } finally {
    sheet.seal();
  }
}

describe("CardHello", () => {
  it("matches its markup and styles snapshot", () => {
    expect(renderWithStyles()).toMatchSnapshot();
  });

  it("renders its message and a button linking to the button gallery", () => {
    render(<CardHello />);

    expect(
      screen.getByRole("heading", {
        name: "Подберите стиль кнопки для своего проекта.",
      }),
    ).not.toBeNull();
    const button = screen.getByRole("button", {
      name: "Посмотреть все дизайны",
    });
    expect(button.getAttribute("type")).toBe("submit");
    expect(button.closest("form")?.getAttribute("action")).toBe("/button");
  });
});
