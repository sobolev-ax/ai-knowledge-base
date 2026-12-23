import styled from "styled-components";
import { colors } from "@constants";
import type { TextColor } from "@atoms";

export const IconRoot = styled.svg<{ $color: TextColor }>`
  display: inline-block;
  flex: none;
  width: 1em;
  height: 1em;
  color: ${({ $color }) => ($color === "inherit" ? "inherit" : colors[$color])};
  vertical-align: middle;
`;
