import { ArticleCardBodyRoot } from "./ArticleCard.styles";
import type { ArticleCardBodyProps } from "./types";

export function ArticleCardBody({ children, ...props }: ArticleCardBodyProps) {
  return <ArticleCardBodyRoot {...props}>{children}</ArticleCardBodyRoot>;
}
