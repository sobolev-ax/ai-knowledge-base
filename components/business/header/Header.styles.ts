import styled from "styled-components";
import { breakpoints, colors } from "@constants";

export const HeaderRoot = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid
    ${({ theme }) => (theme.isDark ? colors.darkSurfaceElevated : colors.secondaryBorder)};
  background: ${({ theme }) => (theme.isDark ? colors.darkSurface : colors.surface)};

  @media (min-width: ${breakpoints.sm}) {
    padding-inline: 2.5rem;
  }
`;

export const HeaderActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 1rem;
`;
