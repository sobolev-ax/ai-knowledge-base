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
    ${({ theme }) => (theme.isDark ? colors.darkBorder : colors.secondaryBorder)};
  border-radius: 50%;
  background: ${({ theme }) => (theme.isDark ? colors.darkSurfaceElevated : colors.avatarSurface)};
  color: ${({ theme }) => (theme.isDark ? colors.darkTextStrong : colors.primaryHover)};
  font-size: 0.875rem;
  font-weight: ${fontWeights.semibold};
  line-height: 1;
  text-transform: uppercase;
`;
