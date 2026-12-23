import styled from "styled-components";
import { colors } from "@constants";
import type { LinkDesign } from "./types";
import type { LinkTheming } from "./types";
import { linkDesigns } from "./constants";

export const LinkRoot = styled.a<{
  $design: LinkDesign;
  $theming: LinkTheming;
}>`
  display: inline-flex;
  color: inherit;
  font: inherit;
  text-decoration: none;
  transition: color 150ms ease;

  ${({ $design, $theming, theme }) => {
    if ($theming === "none" || !theme.isDark) return linkDesigns[$design];
    if ($design === "unstyled") return linkDesigns.unstyled;
    const palette = {
      header: ["#edf0e9", "#c6e2ca", "#a8c9ad"],
      footer: ["#a8c9ad", "#c6e2ca", "#edf0e9"],
      primary: ["#a8c9ad", "#c6e2ca", "#edf0e9"],
    }[$design];
    return `
      color: ${palette[0]};
      text-decoration: ${$design === "header" ? "none" : "underline"};
      text-underline-offset: 0.2em;
      &:hover { color: ${palette[1]}; }
      &:active { color: ${palette[2]}; }
    `;
  }}

  &:focus-visible {
    outline: 3px solid ${colors.focus};
    outline-offset: 2px;
  }
`;
