import { Text } from "@atoms";
import type { LinkProps } from "./types";
import { LinkRoot } from "./Link.styles";

export function Link({
  design = "primary",
  size = "body_2",
  color = "inherit",
  theming = "base",
  children,
  ...props
}: LinkProps) {
  return (
    <LinkRoot {...props} $design={design} $theming={theming}>
      <Text size={size} color={color} theming="none">
        {children}
      </Text>
    </LinkRoot>
  );
}
