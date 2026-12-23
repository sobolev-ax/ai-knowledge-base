import { LayoutBodyRoot } from "./PageLayoutBody.styles";
import type { PageLayoutBodyProps } from "../../types";

export function PageLayoutBody({
  children,
  design = "standard",
  background,
  ...props
}: PageLayoutBodyProps) {
  return (
    <LayoutBodyRoot $design={design} $background={background} {...props}>
      {children}
    </LayoutBodyRoot>
  );
}
