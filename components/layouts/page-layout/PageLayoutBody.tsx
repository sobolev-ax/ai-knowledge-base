import { LayoutBodyRoot } from "./PageLayoutBody.styles";
import type { PageLayoutBodyProps } from "./types";

export function PageLayoutBody({ children, ...props }: PageLayoutBodyProps) {
  return <LayoutBodyRoot {...props}>{children}</LayoutBodyRoot>;
}
