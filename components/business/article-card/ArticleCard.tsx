import { ArticleCardRoot } from "./ArticleCard.styles";
import type { ArticleCardProps } from "./types";

export function ArticleCard({
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: ArticleCardProps) {
  return (
    <ArticleCardRoot
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      {...props}
    >
      {children}
    </ArticleCardRoot>
  );
}
