import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { IconName, LinkProps } from "@atoms";

export type ButtonVariant = "primary" | "secondary" | "danger";
export type ButtonSize = "s" | "m" | "l";

export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "aria-busy" | "children"
> & {
  as?: "button" | "link";
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  "aria-busy"?: boolean | "true" | "false";
  href?: LinkProps["href"];
  target?: LinkProps["target"];
  rel?: LinkProps["rel"];
  leftIcon?: IconName;
  rightIcon?: IconName;
  children: ReactNode;
};
