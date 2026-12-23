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
      header: [
        colors.darkTextStrong,
        colors.darkPrimaryHover,
        colors.darkPrimary,
      ],
      footer: [
        colors.darkPrimary,
        colors.darkPrimaryHover,
        colors.darkTextStrong,
      ],
      primary: [
        colors.darkPrimary,
        colors.darkPrimaryHover,
        colors.darkTextStrong,
      ],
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
