import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button, Text } from "@atoms";
import { CardArticle, CardArticleBody, CardArticleHeader } from "@business";
import { PageLayout, PageLayoutBody } from "@layouts";
import {
  cardArticleStoryArgs,
  cardArticleStoryContent,
} from "./_mocks_/CardArticle.mocks";

const meta = {
  title: "Molecules/CardArticle",
  component: CardArticle,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof CardArticle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: cardArticleStoryArgs,
  render: () => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          {cardArticleStoryContent.storyTitle}
        </Text>
        <CardArticle aria-labelledby={cardArticleStoryContent.ariaLabelledBy}>
          <CardArticleHeader>
            <Text
              as="h2"
              id={cardArticleStoryContent.headingId}
              size="heading_2"
              weight="medium"
            >
              {cardArticleStoryContent.title}
            </Text>
          </CardArticleHeader>
          <CardArticleBody>
            <Text as="p" size="body_2">
              {cardArticleStoryContent.paragraphs[0]}
            </Text>
            <Text as="p" size="body_2">
              {cardArticleStoryContent.paragraphs[1]}
            </Text>
            <Button as="link" href={cardArticleStoryContent.link.href} size="m">
              {cardArticleStoryContent.link.children}
            </Button>
          </CardArticleBody>
        </CardArticle>
      </PageLayoutBody>
    </PageLayout>
  ),
};
