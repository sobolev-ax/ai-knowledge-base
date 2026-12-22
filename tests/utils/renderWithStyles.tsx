import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ServerStyleSheet } from "styled-components";
import { ThemeProvider } from "@theme";

export function renderWithStyles(element: ReactElement) {
  const sheet = new ServerStyleSheet();

  try {
    const template = document.createElement("template");
    template.innerHTML = renderToStaticMarkup(
      sheet.collectStyles(<ThemeProvider>{element}</ThemeProvider>),
    );

    return {
      markup: template.content,
      styles: sheet.getStyleTags(),
    };
  } finally {
    sheet.seal();
  }
}
