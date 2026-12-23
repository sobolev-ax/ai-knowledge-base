import { css } from "styled-components";
import { colors } from "@constants";
import type { ButtonSize } from "./types";

export const buttonVariants = {
  primary: css`
    background: ${({ theme }) => (theme.isDark ? colors.darkPrimary : colors.primary)};
    color: ${({ theme }) => (theme.isDark ? colors.darkPrimaryText : colors.onPrimary)};

    &:not(:disabled):not([aria-disabled="true"]):hover {
      background: ${({ theme }) =>
        theme.isDark ? colors.darkPrimaryHover : colors.primaryHover};
    }
  `,
  secondary: css`
    border-color: ${({ theme }) =>
      theme.isDark ? colors.darkBorder : colors.secondaryBorder};
    background: ${({ theme }) => (theme.isDark ? colors.darkSurface : colors.surface)};
    color: ${({ theme }) => (theme.isDark ? colors.darkTextStrong : colors.text)};

    &:not(:disabled):not([aria-disabled="true"]):hover {
      background: ${({ theme }) =>
        theme.isDark ? colors.darkSurfaceElevated : colors.secondaryHover};
    }
  `,
  danger: css`
    background: ${({ theme }) => (theme.isDark ? colors.darkDanger : colors.danger)};
    color: ${({ theme }) => (theme.isDark ? colors.text : colors.onPrimary)};

    &:not(:disabled):not([aria-disabled="true"]):hover {
      background: ${({ theme }) =>
        theme.isDark ? colors.darkDangerHover : colors.dangerHover};
    }
  `,
};

export const buttonSizing = {
  s: css`
    min-height: 2rem;
    padding: 0.375rem 0.75rem;
  `,
  m: css`
    min-height: 2.5rem;
    padding: 0.5rem 1rem;
  `,
  l: css`
    min-height: 3rem;
    padding: 0.75rem 1.25rem;
  `,
} satisfies Record<ButtonSize, ReturnType<typeof css>>;
