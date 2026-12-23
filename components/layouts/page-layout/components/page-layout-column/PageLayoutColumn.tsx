import { LayoutColumnRoot } from "./PageLayoutColumn.styles";
import type { PageLayoutColumnProps } from "../../types";

export function PageLayoutColumn({
  children,
  placement,
  background,
  ...props
}: PageLayoutColumnProps) {
  return (
    <LayoutColumnRoot
      $placement={placement}
      $background={background}
      {...props}
    >
      {children}
    </LayoutColumnRoot>
  );
}
