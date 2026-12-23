import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import { Icon, Text } from "@atoms";
import type { IconName, LinkProps } from "@atoms";
import { ButtonLink, ButtonRoot, Spinner } from "./Button.styles";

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

export function Button({
  as = "button",
  variant = "primary",
  size = "m",
  loading = false,
  disabled = false,
  className,
  children,
  href,
  target,
  rel,
  leftIcon,
  rightIcon,
  "aria-busy": ariaBusy,
  ...props
}: ButtonProps) {
  const content = (
    <>
      {loading && <Spinner aria-hidden="true" />}
      {!loading && leftIcon && <Icon name={leftIcon} />}
      <Text
        size={
          size === "s" ? "button_3" : size === "l" ? "button_1" : "button_2"
        }
        weight="medium"
      >
        {children}
      </Text>
      {!loading && rightIcon && <Icon name={rightIcon} />}
    </>
  );

  if (as === "link") {
    const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
      if (disabled || loading) {
        event.preventDefault();
        return;
      }

      props.onClick?.(event as unknown as MouseEvent<HTMLButtonElement>);
    };

    return (
      <ButtonLink
        href={href}
        target={target}
        rel={rel}
        design="unstyled"
        size={
          size === "s" ? "button_3" : size === "l" ? "button_1" : "button_2"
        }
        className={className}
        aria-disabled={disabled || loading || undefined}
        aria-busy={loading || ariaBusy}
        tabIndex={disabled || loading ? -1 : undefined}
        onClick={handleLinkClick}
        $variant={variant}
        $size={size}
      >
        {content}
      </ButtonLink>
    );
  }

  return (
    <ButtonRoot
      {...props}
      $variant={variant}
      $size={size}
      className={className}
      disabled={disabled || loading}
      aria-busy={loading || ariaBusy}
    >
      {content}
    </ButtonRoot>
  );
}
