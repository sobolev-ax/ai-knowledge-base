import styled from "styled-components";
import { breakpoints, colors } from "@constants";
import type {
  PageLayoutBodyBackground,
  PageLayoutBodyDesign,
} from "../../types";

export const LayoutBodyRoot = styled.main<{
  $design: PageLayoutBodyDesign;
  $background?: PageLayoutBodyBackground;
}>`
  --page-layout-inline-padding: clamp(1rem, 3vw, 2rem);

  display: flex;
  width: 100%;
  flex: 1;
  flex-direction: column;
  gap: 1.5rem;
  padding: 2rem var(--page-layout-inline-padding);

  > :first-child {
    margin-block-start: 0;
  }

  ${({ $background, theme }) => {
    if (!$background) return "";
    if ($background === "white") {
      return `background: ${theme.isDark ? colors.darkSurface : colors.surface};`;
    }
    return `background: ${theme.isDark ? colors.darkPageSurface : colors.secondaryHover};`;
  }}

  ${({ $design }) =>
    $design === "three-columns" &&
    `
      display: grid;
      grid-template-columns: minmax(10rem, 1fr) minmax(0, 3fr) minmax(10rem, 1fr);
      align-items: stretch;
      column-gap: 0;
      row-gap: 0;
      padding-inline: 0;
      padding-block: 0;

      @media (width < ${breakpoints.lg}) {
        grid-template-columns: minmax(0, 1fr);
      }
    `}
`;
