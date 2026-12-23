import styled from "styled-components";
import { colors, fontWeights } from "@constants";

export const AvatarRoot = styled.span`
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid
    ${({ theme }) => (theme.isDark ? "#475569" : colors.secondaryBorder)};
  border-radius: 50%;
  background: ${({ theme }) => (theme.isDark ? "#334155" : "#e8eef8")};
  color: ${({ theme }) => (theme.isDark ? "#e2e8f0" : "#315b91")};
  font-size: 0.875rem;
  font-weight: ${fontWeights.semibold};
  line-height: 1;
  text-transform: uppercase;
`;
