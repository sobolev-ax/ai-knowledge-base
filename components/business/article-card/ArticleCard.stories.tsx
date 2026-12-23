import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button, Text } from "@atoms";
import { ArticleCard, ArticleCardBody, ArticleCardHeader } from "@business";

const meta = {
  title: "Molecules/ArticleCard",
  component: ArticleCard,
} satisfies Meta<typeof ArticleCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "" },
  render: () => (
    <ArticleCard aria-labelledby="article-card-title">
      <ArticleCardHeader>
        <Text as="h2" id="article-card-title" size="heading_2" weight="medium">
          Заголовок статьи
        </Text>
      </ArticleCardHeader>
      <ArticleCardBody>
        <Text as="p" size="body_2">
          Это первый абзац статьи. В нём можно разместить краткое описание
          материала.
        </Text>
        <Text as="p" size="body_2">
          Это другой абзац с дополнительной информацией и подробностями.
        </Text>
        <Button as="link" href="#article-details" size="m">
          Читать статью
        </Button>
      </ArticleCardBody>
    </ArticleCard>
  ),
};
