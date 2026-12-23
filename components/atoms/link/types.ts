import type { AnchorHTMLAttributes, ReactNode } from "react";
import type { TextColor, TextSize } from "@atoms";

export type LinkDesign = "header" | "footer" | "primary" | "unstyled";
export type LinkTheming = "none" | "base";

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  design?: LinkDesign;
  theming?: LinkTheming;
  size?: TextSize;
  color?: TextColor;
  children: ReactNode;
};
