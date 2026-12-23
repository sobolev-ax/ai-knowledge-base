import styled from "styled-components";
import { colors } from "@constants";

export const HeaderRoot = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid
    ${({ theme }) => (theme.isDark ? "#334155" : colors.secondaryBorder)};
  background: ${({ theme }) => (theme.isDark ? "#1f2937" : colors.surface)};

  @media (min-width: 640px) {
    padding-inline: 2.5rem;
  }
`;

export const HeaderActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 1rem;
`;
