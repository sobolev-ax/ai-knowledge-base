import { CardArticleBodyRoot } from "./CardArticle.styles";
import type { CardArticleBodyProps } from "./types";

export function CardArticleBody({ children, ...props }: CardArticleBodyProps) {
  return <CardArticleBodyRoot {...props}>{children}</CardArticleBodyRoot>;
}
