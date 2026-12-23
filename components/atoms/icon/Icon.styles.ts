import styled from "styled-components";
import { colors } from "@constants";
import type { TextColor } from "@atoms";
import type { IconTheming } from "./types";

export const IconRoot = styled.svg<{
  $color?: TextColor;
  $theming: IconTheming;
}>`
  display: inline-block;
  flex: none;
  width: 1em;
  height: 1em;
  color: ${({ $color, $theming, theme }) => {
    if ($color) return $color === "inherit" ? "inherit" : colors[$color];
    if ($theming === "base")
      return theme.isDark ? colors.darkText : colors.text;
    return "inherit";
  }};
  vertical-align: middle;
`;
