import styled from "styled-components";
import { colors } from "@constants";

export const CardArticleRoot = styled.article`
  width: 100%;
  padding: 1.5rem;
  border: 1px solid
    ${({ theme }) => (theme.isDark ? "#334155" : colors.secondaryBorder)};
  border-radius: 1rem;
  background: ${({ theme }) => (theme.isDark ? "#1f2937" : colors.surface)};
  box-shadow: 0 1px 2px rgb(32 35 31 / 5%);

  @media (min-width: 640px) {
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
