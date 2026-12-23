import type { SVGProps } from "react";
import type { TextColor } from "@atoms";

export type IconName = "document" | "arrowLeft" | "arrowRight";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  name: IconName;
  color?: TextColor;
  title?: string;
};
