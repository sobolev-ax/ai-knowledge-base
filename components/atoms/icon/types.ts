import type { SVGProps } from "react";
import type { TextColor } from "@atoms";

export type IconName = "document" | "arrowLeft" | "arrowRight";
export type IconTheming = "none" | "base";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  name: IconName;
  color?: TextColor;
  theming?: IconTheming;
  title?: string;
};
