import styled from "styled-components";
import { breakpoints, colors } from "@constants";

export const CardArticleRoot = styled.article`
  width: 100%;
  padding: 1.5rem;
  border: 1px solid
    ${({ theme }) => (theme.isDark ? colors.darkSurfaceElevated : colors.secondaryBorder)};
  border-radius: 1rem;
  background: ${({ theme }) => (theme.isDark ? colors.darkSurface : colors.surface)};
  box-shadow: 0 1px 2px ${colors.shadowCard};

  @media (min-width: ${breakpoints.sm}) {
    padding: 2rem;
  }
`;

export const CardArticleHeaderRoot = styled.header`
  margin-bottom: 1.5rem;

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: 0;
  }
`;

export const CardArticleBodyRoot = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;

  p {
    margin: 0;
  }
`;
