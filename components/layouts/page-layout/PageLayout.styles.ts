import styled from "styled-components";
import { fontFamilies } from "@constants";

export const LayoutRoot = styled.div`
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  font-family: ${fontFamilies.sans};
`;
