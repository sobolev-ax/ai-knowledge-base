import styled from "styled-components";
import {
  breakpoints,
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
} from "@constants";

export const Card = styled.section`
  display: grid;
  justify-items: start;
  gap: 1.5rem;
  width: 100%;
  max-width: 32rem;
  padding: 2rem;
  border: 1px solid
    ${({ theme }) => (theme.isDark ? colors.darkSurfaceElevated : colors.secondaryBorder)};
  border-radius: 1.5rem;
  background: ${({ theme }) => (theme.isDark ? colors.darkSurface : colors.surface)};
  box-shadow: 0 1px 2px ${colors.shadowCard};

  @media (min-width: ${breakpoints.sm}) {
    padding: 3rem;
  }
`;

export const Title = styled.h1`
  margin: 0;
  font-size: ${fontSizes.display};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.025em;
  line-height: ${lineHeights.compact};
`;
