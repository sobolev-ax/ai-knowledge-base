import styled, { css, keyframes } from "styled-components";
import { colors, fontSizes, fontWeights, lineHeights } from "@constants";
import type { ButtonVariant } from "./Button";

const variants = {
  primary: css`
    background: ${({ theme }) => (theme.isDark ? "#a8c9a9" : colors.primary)};
    color: ${({ theme }) => (theme.isDark ? "#172019" : colors.onPrimary)};

    &:not(:disabled):hover {
      background: ${({ theme }) =>
        theme.isDark ? "#c1dfc2" : colors.primaryHover};
    }
  `,
  secondary: css`
    border-color: ${({ theme }) =>
      theme.isDark ? "#586358" : colors.secondaryBorder};
    background: ${({ theme }) => (theme.isDark ? "#222722" : colors.surface)};
    color: ${({ theme }) => (theme.isDark ? "#edf0e9" : colors.text)};

    &:not(:disabled):hover {
      background: ${({ theme }) =>
        theme.isDark ? "#303830" : colors.secondaryHover};
    }
  `,
  danger: css`
    background: ${({ theme }) => (theme.isDark ? "#f87171" : colors.danger)};
    color: ${({ theme }) => (theme.isDark ? "#20231f" : colors.onPrimary)};

    &:not(:disabled):hover {
      background: ${({ theme }) =>
        theme.isDark ? "#ef4444" : colors.dangerHover};
    }
  `,
};

export const ButtonRoot = styled.button<{ $variant: ButtonVariant }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 2.5rem;
  padding: 0.5rem 1rem;
  border: 1px solid transparent;
  border-radius: 0.5rem;
  font: inherit;
  font-size: ${fontSizes.small};
  font-weight: ${fontWeights.semibold};
  line-height: ${lineHeights.compact};
  cursor: pointer;
  transition:
    background-color 150ms ease,
    border-color 150ms ease,
    color 150ms ease;

  ${({ $variant }) => variants[$variant]}

  &:focus-visible {
    outline: 3px solid ${colors.focus};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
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
