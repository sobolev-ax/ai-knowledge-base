import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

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
  const classes = [
    styles.button,
    styles[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...props}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || ariaBusy}
    >
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      {children}
    </button>
  );
}
