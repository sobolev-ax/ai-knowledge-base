import type { AnchorHTMLAttributes, ReactNode } from "react";
import type { TextColor, TextSize } from "@atoms";

export type LinkDesign = "header" | "footer" | "primary" | "unstyled";

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  design?: LinkDesign;
  size?: TextSize;
  color?: TextColor;
  children: ReactNode;
};
