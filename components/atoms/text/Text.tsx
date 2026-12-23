import type { ElementType, HTMLAttributes } from "react";
import { TextRoot } from "./Text.styles";

export type TextSize =
  | `heading_${1 | 2 | 3 | 4 | 5}`
  | `body_${1 | 2 | 3 | 4 | 5}`
  | `button_${1 | 2 | 3 | 4 | 5}`;

export type TextColor =
  | "inherit"
  | "primary"
  | "primaryHover"
  | "onPrimary"
  | "secondaryBorder"
  | "secondaryHover"
  | "surface"
  | "text"
  | "mutedText"
  | "page"
  | "eyebrow"
  | "focus"
  | "danger"
  | "dangerHover";

export type TextProps = Omit<HTMLAttributes<HTMLElement>, "color"> & {
  as?: ElementType;
  size?: TextSize;
  color?: TextColor;
  weight?: "regular" | "medium";
};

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
