import type { HTMLAttributes, ReactNode } from "react";

export type PageLayoutProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export type PageLayoutBodyDesign = "standard" | "three-columns";
export type PageLayoutBackground = "white" | "gray";
export type PageLayoutBodyBackground = PageLayoutBackground;
export type PageLayoutColumnBackground = PageLayoutBackground;

export type PageLayoutBodyProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  design?: PageLayoutBodyDesign;
  background?: PageLayoutBodyBackground;
};

export type PageLayoutColumnPlacement = "aside" | "center";

export type PageLayoutColumnProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  placement: PageLayoutColumnPlacement;
  background?: PageLayoutColumnBackground;
};
