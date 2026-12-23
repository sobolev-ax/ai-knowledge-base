import type { SVGProps } from "react";
import { IconRoot } from "./Icon.styles";
import type { TextColor } from "@atoms";

export type IconName = "document" | "arrowLeft" | "arrowRight";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  name: IconName;
  color?: TextColor;
  title?: string;
};

const paths: Record<IconName, string> = {
  document:
    "M6 2h8l4 4v16H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.5V7h3.5M7 11h10M7 15h10M7 19h7",
  arrowLeft: "M19 12H5m7 7-7-7 7-7",
  arrowRight: "M5 12h14m-7-7 7 7-7 7",
};

export function Icon({ name, color = "inherit", title, ...props }: IconProps) {
  const accessibleName = title ?? props["aria-label"];
  return (
    <IconRoot
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      $color={color}
      aria-hidden={accessibleName ? undefined : true}
      role={accessibleName ? "img" : undefined}
      aria-label={accessibleName}
      {...props}
    >
      {title && <title>{title}</title>}
      <path d={paths[name]} />
    </IconRoot>
  );
}
