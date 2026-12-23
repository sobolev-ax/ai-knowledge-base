import type { HTMLAttributes, ReactNode } from "react";

export type CardArticleProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  "aria-label"?: string;
};

export type CardArticleHeaderProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
};

export type CardArticleBodyProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};
