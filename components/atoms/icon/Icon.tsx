import { IconRoot } from "./Icon.styles";
import { iconPaths } from "./constants";
import type { IconProps } from "./types";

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
      <path d={iconPaths[name]} />
    </IconRoot>
  );
}
