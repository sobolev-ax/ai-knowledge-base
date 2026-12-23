import styled from "styled-components";
import { colors, fontFamilies } from "@constants";

export const LayoutRoot = styled.div`
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  background: ${({ theme }) => (theme.isDark ? "#171a17" : colors.page)};
  font-family: ${fontFamilies.sans};
`;
