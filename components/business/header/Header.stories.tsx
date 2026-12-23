import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text } from "@atoms";
import { Header } from "@business";
import { PageLayout, PageLayoutBody } from "@layouts";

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
          Хедер
        </Text>
        <Text as="p" size="body_2">
          Немного текста для объемности
        </Text>
      </PageLayoutBody>
    </PageLayout>
  ),
};
