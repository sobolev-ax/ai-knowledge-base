import { ArticleCardHeaderRoot } from "./ArticleCard.styles";
import type { ArticleCardHeaderProps } from "./types";

export function ArticleCardHeader({
  children,
  ...props
}: ArticleCardHeaderProps) {
  return <ArticleCardHeaderRoot {...props}>{children}</ArticleCardHeaderRoot>;
}
