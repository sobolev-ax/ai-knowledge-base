import type { HTMLAttributes, ReactNode } from "react";

export type ArticleCardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  "aria-label"?: string;
};

export type ArticleCardHeaderProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
};

export type ArticleCardBodyProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};
