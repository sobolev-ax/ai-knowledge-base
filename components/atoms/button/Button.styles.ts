import styled, { css, keyframes } from "styled-components";
import { colors, fontWeights } from "@constants";
import { Link } from "@atoms";
import type { ButtonSize, ButtonVariant } from "./Button";

const variants = {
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

const sizing = {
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
};

const shared = css<{ $variant: ButtonVariant; $size: ButtonSize }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: 1px solid transparent;
  border-radius: 0.5rem;
  font: inherit;
  font-weight: ${fontWeights.semibold};
  line-height: 1.25;
  cursor: pointer;
  transition:
    background-color 150ms ease,
    border-color 150ms ease,
    color 150ms ease;

  ${({ $size }) => sizing[$size]}
  ${({ $variant }) => variants[$variant]}

  &:focus-visible {
    outline: 3px solid ${colors.focus};
    outline-offset: 2px;
  }

  &:disabled,
  &[aria-disabled="true"] {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

export const ButtonRoot = styled.button<{
  $variant: ButtonVariant;
  $size: ButtonSize;
}>`
  ${shared}
`;

export const ButtonLink = styled(Link)<{
  $variant: ButtonVariant;
  $size: ButtonSize;
}>`
  ${shared}
`;

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const Spinner = styled.span`
  width: 1em;
  height: 1em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: ${spin} 700ms linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 1.5s;
  }
`;
