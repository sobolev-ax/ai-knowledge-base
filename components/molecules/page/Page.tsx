import type { ReactNode } from "react";
import { PageRoot } from "./Page.styles";

type PageProps = {
  children: ReactNode;
  variant?: "home" | "content";
};

export function Page({ children, variant = "content" }: PageProps) {
  return <PageRoot $variant={variant}>{children}</PageRoot>;
}
