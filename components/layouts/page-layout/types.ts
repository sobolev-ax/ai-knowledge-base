import type { HTMLAttributes, ReactNode } from "react";

export type PageLayoutProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export type PageLayoutBodyProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
};
