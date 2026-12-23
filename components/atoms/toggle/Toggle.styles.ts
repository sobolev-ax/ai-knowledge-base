import styled from "styled-components";

export const ToggleRoot = styled.button<{ $checked: boolean }>`
  display: inline-flex;
  align-items: center;
  width: 2.75rem;
  height: 1.5rem;
  padding: 0.1875rem;
  border: 1px solid
    ${({ theme, $checked }) => {
      if (theme.isDark) return $checked ? "#60a5fa" : "#475569";
      return $checked ? "#315b91" : "#cbd5e1";
    }};
  border-radius: 999px;
  background: ${({ theme, $checked }) => {
    if (theme.isDark) return $checked ? "#315b91" : "#1e293b";
    return $checked ? "#315b91" : "#f1f5f9";
  }};
  cursor: pointer;
  transition:
    background-color 150ms ease,
    border-color 150ms ease;

  &:focus-visible {
    outline: 3px solid #60a5fa;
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
  background: ${({ theme }) => (theme.isDark ? "#f8fafc" : "#ffffff")};
  box-shadow: 0 1px 3px rgb(0 0 0 / 20%);
  transform: translateX(${({ $checked }) => ($checked ? "1.25rem" : "0")});
  transition: transform 150ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
