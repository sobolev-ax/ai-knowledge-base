import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ButtonRoot, Spinner } from "./Button.styles";

export type ButtonVariant = "primary" | "secondary" | "danger";

export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "aria-busy"
> & {
  variant?: ButtonVariant;
  loading?: boolean;
  "aria-busy"?: boolean | "true" | "false";
  children: ReactNode;
};

export function Button({
  variant = "primary",
  loading = false,
  disabled = false,
  className,
  children,
  "aria-busy": ariaBusy,
  ...props
}: ButtonProps) {
  return (
    <ButtonRoot
      {...props}
      $variant={variant}
      className={className}
      disabled={disabled || loading}
      aria-busy={loading || ariaBusy}
    >
      {loading && <Spinner aria-hidden="true" />}
      {children}
    </ButtonRoot>
  );
}
