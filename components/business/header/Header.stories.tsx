import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text } from "@atoms";
import { Header } from "@business";
import { PageLayout, PageLayoutBody } from "@layouts";
import { headerStoryContent } from "./_mocks_/Header.mocks";

const meta = {
  title: "Molecules/Header",
  component: Header,
  parameters: { layout: "fullscreen", hidePageHeader: true },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <PageLayout>
      <Header />
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          {headerStoryContent.title}
        </Text>
        <Text as="p" size="body_2">
          {headerStoryContent.description}
        </Text>
      </PageLayoutBody>
    </PageLayout>
  ),
};
