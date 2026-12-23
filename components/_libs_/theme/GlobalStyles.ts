import { createGlobalStyle } from "styled-components";
import { colors, fontFamilies } from "@constants";

export const GlobalStyles = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    min-height: 100vh;
    margin: 0;
    background: ${colors.page};
    color: ${colors.text};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  code,
  kbd,
  pre,
  samp {
    font-family: ${fontFamilies.mono};
  }
`;
