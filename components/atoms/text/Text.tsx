import type { TextProps } from "./types";
import { TextRoot } from "./Text.styles";

export function Text({
  as = "span",
  size = "body_2",
  color,
  theming = "base",
  weight = "regular",
  ...props
}: TextProps) {
  return (
    <TextRoot
      as={as}
      $size={size}
      $color={color}
      $theming={theming}
      $weight={weight}
      {...props}
    />
  );
}
