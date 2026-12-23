import styled, { css, keyframes } from "styled-components";
import { colors, fontWeights } from "@constants";
import { Link } from "@atoms";
import type { ButtonSize, ButtonVariant } from "./types";
import { buttonSizing, buttonVariants } from "./constants";

const shared = css<{ $variant: ButtonVariant; $size: ButtonSize }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: 1px solid ${colors.transparent};
  border-radius: 0.5rem;
  font: inherit;
  font-weight: ${fontWeights.semibold};
  line-height: 1.25;
  cursor: pointer;
  transition:
    background-color 150ms ease,
    border-color 150ms ease,
    color 150ms ease;

  ${({ $size }) => buttonSizing[$size]}
  ${({ $variant }) => buttonVariants[$variant]}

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
  border-right-color: ${colors.transparent};
  border-radius: 50%;
  animation: ${spin} 700ms linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 1.5s;
  }
`;
