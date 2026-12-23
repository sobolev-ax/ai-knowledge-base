import type { ReactNode } from "react";

export type PageVariant = "home" | "content";

export type PageProps = {
  children: ReactNode;
  variant?: PageVariant;
};
