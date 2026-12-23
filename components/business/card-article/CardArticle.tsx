import { CardArticleRoot } from "./CardArticle.styles";
import type { CardArticleProps } from "./types";

export function CardArticle({
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: CardArticleProps) {
  return (
    <CardArticleRoot
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      {...props}
    >
      {children}
    </CardArticleRoot>
  );
}
