import styled from "styled-components";
import { breakpoints, colors } from "@constants";
import type {
  PageLayoutColumnBackground,
  PageLayoutColumnPlacement,
} from "../../types";

export const LayoutColumnRoot = styled.div<{
  $placement: PageLayoutColumnPlacement;
  $background?: PageLayoutColumnBackground;
}>`
  min-width: 0;
  padding-block: 2rem;
  padding-inline: var(--page-layout-inline-padding, clamp(1rem, 3vw, 2rem));
  border-left: 1px solid
    ${({ theme }) => (theme.isDark ? colors.darkBorder : colors.secondaryBorder)};

  > :first-child {
    margin-block-start: 0;
  }

  &:first-child {
    border-left: 0;
  }

  ${({ $background, theme }) => {
    if (!$background) return "";
    if ($background === "white") {
      return `background: ${theme.isDark ? colors.darkSurface : colors.surface};`;
    }
    return `background: ${theme.isDark ? colors.darkPageSurface : colors.secondaryHover};`;
  }}

  ${({ $placement }) =>
    $placement === "center"
      ? `
          grid-column: 2;
        `
      : `
          &:first-child {
            grid-column: 1;
          }

          &:last-child {
            grid-column: 3;
          }
        `}

  @media (width < ${breakpoints.lg}) {
    grid-column: 1;
    border-left: 0;

    &:first-child,
    &:last-child {
      grid-column: 1;
    }

    &:not(:first-child) {
      border-top: 1px solid
        ${({ theme }) =>
          theme.isDark ? colors.darkBorder : colors.secondaryBorder};
    }
  }
`;
