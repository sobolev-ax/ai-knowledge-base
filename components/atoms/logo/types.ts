import type { HTMLAttributes } from "react";

export type LogoVariant = "default" | "none";

export type LogoProps = HTMLAttributes<HTMLSpanElement> & {
  logo?: LogoVariant;
};
