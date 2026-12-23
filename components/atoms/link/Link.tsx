import { Text } from "@atoms";
import type { LinkProps } from "./types";
import { LinkRoot } from "./Link.styles";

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
