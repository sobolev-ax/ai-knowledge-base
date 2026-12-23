import styled from "styled-components";
import { colors, fontSizes, fontWeights, lineHeights } from "@constants";
import type { TextColor, TextSize } from "./types";

export const TextRoot = styled.span<{
  $size: TextSize;
  $color: TextColor;
  $weight: "regular" | "medium";
}>`
  color: ${({ $color }) => ($color === "inherit" ? "inherit" : colors[$color])};
  font-size: ${({ $size }) => fontSizes[$size]};
  font-weight: ${({ $weight }) =>
    $weight === "medium" ? fontWeights.medium : 400};
  line-height: ${({ $size }) => lineHeights[$size]};
`;
