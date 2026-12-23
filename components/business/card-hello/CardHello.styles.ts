import styled from "styled-components";
import { colors, fontSizes, fontWeights, lineHeights } from "@constants";

export const Card = styled.section`
  display: grid;
  justify-items: start;
  gap: 1.5rem;
  width: 100%;
  max-width: 32rem;
  padding: 2rem;
  border: 1px solid
    ${({ theme }) => (theme.isDark ? "#334155" : colors.secondaryBorder)};
  border-radius: 1.5rem;
  background: ${({ theme }) => (theme.isDark ? "#1f2937" : colors.surface)};
  box-shadow: 0 1px 2px rgb(32 35 31 / 5%);

  @media (min-width: 640px) {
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
