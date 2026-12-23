import type { TextProps } from "./types";
import { TextRoot } from "./Text.styles";

export function Text({
  as = "span",
  size = "body_2",
  color = "inherit",
  weight = "regular",
  ...props
}: TextProps) {
  return (
    <TextRoot as={as} $size={size} $color={color} $weight={weight} {...props} />
  );
}
