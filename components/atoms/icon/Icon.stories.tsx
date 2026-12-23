import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Icon, Text } from "@atoms";
import { PageLayout, PageLayoutBody } from "@layouts";

const meta = {
  title: "Atoms/Icon",
  component: Icon,
  parameters: { layout: "fullscreen" },
  argTypes: {
    theming: {
      control: "select",
      options: ["none", "base"],
      labels: { none: "Отсутствует темизация", base: "Базовая тема" },
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: { name: "document" },
  render: () => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          Icon
        </Text>
        <Icon name="document" />
        <Icon name="arrowLeft" />
        <Icon name="arrowRight" />
      </PageLayoutBody>
    </PageLayout>
  ),
};
