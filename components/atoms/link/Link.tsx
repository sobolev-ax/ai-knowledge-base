import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Text } from "@atoms";
import type { TextColor, TextSize } from "@atoms";
import { LinkRoot } from "./Link.styles";

export type LinkDesign = "header" | "footer" | "primary" | "unstyled";

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  design?: LinkDesign;
  size?: TextSize;
  color?: TextColor;
  children: ReactNode;
};

export function Link({
  design = "primary",
  size = "body_2",
  color = "inherit",
  children,
  ...props
}: LinkProps) {
  return (
    <LinkRoot {...props} $design={design}>
      <Text size={size} color={color}>
        {children}
      </Text>
    </LinkRoot>
  );
}
