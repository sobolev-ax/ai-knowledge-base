import { css } from "styled-components";
import { colors } from "@constants";
import type { ButtonSize } from "./types";

export const buttonVariants = {
  primary: css`
    background: ${({ theme }) => (theme.isDark ? "#a8c9a9" : colors.primary)};
    color: ${({ theme }) => (theme.isDark ? "#172019" : colors.onPrimary)};

    &:not(:disabled):not([aria-disabled="true"]):hover {
      background: ${({ theme }) =>
        theme.isDark ? "#c1dfc2" : colors.primaryHover};
    }
  `,
  secondary: css`
    border-color: ${({ theme }) =>
      theme.isDark ? "#586358" : colors.secondaryBorder};
    background: ${({ theme }) => (theme.isDark ? "#222722" : colors.surface)};
    color: ${({ theme }) => (theme.isDark ? "#edf0e9" : colors.text)};

    &:not(:disabled):not([aria-disabled="true"]):hover {
      background: ${({ theme }) =>
        theme.isDark ? "#303830" : colors.secondaryHover};
    }
  `,
  danger: css`
    background: ${({ theme }) => (theme.isDark ? "#f87171" : colors.danger)};
    color: ${({ theme }) => (theme.isDark ? "#20231f" : colors.onPrimary)};

    &:not(:disabled):not([aria-disabled="true"]):hover {
      background: ${({ theme }) =>
        theme.isDark ? "#ef4444" : colors.dangerHover};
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
