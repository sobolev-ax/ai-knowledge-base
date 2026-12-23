import { CardArticleHeaderRoot } from "./CardArticle.styles";
import type { CardArticleHeaderProps } from "./types";

export function CardArticleHeader({
  children,
  ...props
}: CardArticleHeaderProps) {
  return <CardArticleHeaderRoot {...props}>{children}</CardArticleHeaderRoot>;
}
