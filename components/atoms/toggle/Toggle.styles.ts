import styled from "styled-components";

export const ToggleRoot = styled.button<{ $checked: boolean }>`
  display: inline-flex;
  align-items: center;
  width: 2.75rem;
  height: 1.5rem;
  padding: 0.1875rem;
  border: 1px solid
    ${({ theme, $checked }) => {
      if (theme.isDark) return $checked ? "#56765b" : "#586358";
      return $checked ? "#56765b" : "#c9cec7";
    }};
  border-radius: 999px;
  background: ${({ theme, $checked }) => {
    if (theme.isDark) return $checked ? "#56765b" : "#303830";
    return $checked ? "#56765b" : "#f5f7f4";
  }};
  cursor: pointer;
  transition:
    background-color 150ms ease,
    border-color 150ms ease;

  &:focus-visible {
    outline: 3px solid #93c5fd;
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
  background: ${({ theme }) => (theme.isDark ? "#f2f4ee" : "#ffffff")};
  box-shadow: 0 1px 3px rgb(0 0 0 / 20%);
  transform: translateX(${({ $checked }) => ($checked ? "1.25rem" : "0")});
  transition: transform 150ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
