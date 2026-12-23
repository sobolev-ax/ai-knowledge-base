import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text } from "@atoms";
import { CardHello } from "@business";
import { PageLayout, PageLayoutBody } from "@layouts";

const meta = {
  title: "Molecules/CardHello",
  component: CardHello,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof CardHello>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          CardHello
        </Text>
        <CardHello />
      </PageLayoutBody>
    </PageLayout>
  ),
};
