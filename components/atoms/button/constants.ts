import { css } from "styled-components";
import { colors } from "@constants";
import type { ButtonSize } from "./types";

export const buttonVariants = {
  primary: css`
    background: ${({ theme }) => (theme.isDark ? "#93c5fd" : colors.primary)};
    color: ${({ theme }) => (theme.isDark ? "#10213a" : colors.onPrimary)};

    &:not(:disabled):not([aria-disabled="true"]):hover {
      background: ${({ theme }) =>
        theme.isDark ? "#bfdbfe" : colors.primaryHover};
    }
  `,
  secondary: css`
    border-color: ${({ theme }) =>
      theme.isDark ? "#475569" : colors.secondaryBorder};
    background: ${({ theme }) => (theme.isDark ? "#1f2937" : colors.surface)};
    color: ${({ theme }) => (theme.isDark ? "#e2e8f0" : colors.text)};

    &:not(:disabled):not([aria-disabled="true"]):hover {
      background: ${({ theme }) =>
        theme.isDark ? "#334155" : colors.secondaryHover};
    }
  `,
  danger: css`
    background: ${({ theme }) => (theme.isDark ? "#f87171" : colors.danger)};
    color: ${({ theme }) => (theme.isDark ? "#1e293b" : colors.onPrimary)};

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
