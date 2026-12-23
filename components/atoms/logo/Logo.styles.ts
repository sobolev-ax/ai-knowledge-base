import styled from "styled-components";
import { colors, fontWeights } from "@constants";

export const LogoRoot = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => (theme.isDark ? colors.darkText : colors.text)};
  font-weight: ${fontWeights.semibold};
  white-space: nowrap;
`;

export const LogoMark = styled.svg`
  display: block;
  flex: none;
  width: 2rem;
  height: 2rem;
  color: ${({ theme }) => (theme.isDark ? colors.darkPrimary : colors.primary)};
`;

export const LogoName = styled.span`
  font-size: 1.125rem;
  line-height: 1;
  letter-spacing: -0.035em;
`;
