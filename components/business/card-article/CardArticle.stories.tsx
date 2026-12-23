import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button, Text } from "@atoms";
import { CardArticle, CardArticleBody, CardArticleHeader } from "@business";

const meta = {
  title: "Molecules/CardArticle",
  component: CardArticle,
} satisfies Meta<typeof CardArticle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "" },
  render: () => (
    <CardArticle aria-labelledby="card-article-title">
      <CardArticleHeader>
        <Text as="h2" id="card-article-title" size="heading_2" weight="medium">
          Заголовок статьи
        </Text>
      </CardArticleHeader>
      <CardArticleBody>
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
      </CardArticleBody>
    </CardArticle>
  ),
};
