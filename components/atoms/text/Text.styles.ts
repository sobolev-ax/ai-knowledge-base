import styled from "styled-components";
import { colors, fontSizes, fontWeights, lineHeights } from "@constants";
import type { TextColor, TextSize, TextTheming } from "./types";

export const TextRoot = styled.span<{
  $size: TextSize;
  $color?: TextColor;
  $theming: TextTheming;
  $weight: "regular" | "medium";
}>`
  color: ${({ $color, $theming, theme }) => {
    if ($color) return $color === "inherit" ? "inherit" : colors[$color];
    if ($theming === "base")
      return theme.isDark ? colors.darkText : colors.text;
    return "inherit";
  }};
  font-size: ${({ $size }) => fontSizes[$size]};
  font-weight: ${({ $weight }) =>
    $weight === "medium" ? fontWeights.medium : 400};
  line-height: ${({ $size }) => lineHeights[$size]};
`;
