import { PageRoot } from "./Page.styles";
import type { PageProps } from "./types";

export function Page({ children, variant = "content" }: PageProps) {
  return <PageRoot $variant={variant}>{children}</PageRoot>;
}
