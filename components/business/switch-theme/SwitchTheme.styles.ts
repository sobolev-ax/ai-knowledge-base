import styled from "styled-components";
import { colors } from "@constants";

export const SwitchThemeRoot = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
`;

export const Label = styled.span`
  color: ${({ theme }) => (theme.isDark ? "#edf0e9" : colors.text)};
  font-size: 0.875rem;
  font-weight: 600;
`;
