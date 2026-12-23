import styled from "styled-components";
import { colors } from "@constants";

export const ToggleRoot = styled.button<{ $checked: boolean }>`
  display: inline-flex;
  align-items: center;
  width: 2.75rem;
  height: 1.5rem;
  padding: 0.1875rem;
  border: 1px solid
    ${({ theme, $checked }) => {
      if (theme.isDark) return $checked ? colors.focus : colors.darkBorder;
      return $checked ? colors.primaryHover : colors.secondaryBorder;
    }};
  border-radius: 999px;
  background: ${({ theme, $checked }) => {
    if (theme.isDark) return $checked ? colors.primaryHover : colors.text;
    return $checked ? colors.primaryHover : colors.secondaryHover;
  }};
  cursor: pointer;
  transition:
    background-color 150ms ease,
    border-color 150ms ease;

  &:focus-visible {
    outline: 3px solid ${colors.focus};
    outline-offset: 3px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

export const ToggleThumb = styled.span<{ $checked: boolean }>`
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  background: ${({ theme }) =>
    theme.isDark ? colors.darkToggleThumb : colors.surface};
  box-shadow: 0 1px 3px ${colors.shadowBlack};
  transform: translateX(${({ $checked }) => ($checked ? "1.25rem" : "0")});
  transition: transform 150ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
