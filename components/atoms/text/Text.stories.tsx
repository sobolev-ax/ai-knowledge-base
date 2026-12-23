import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text } from "@atoms";
import { PageLayout, PageLayoutBody } from "@layouts";

const meta = {
  title: "Atoms/Text",
  component: Text,
  parameters: { layout: "fullscreen" },
  argTypes: {
    theming: {
      control: "select",
      options: ["none", "base"],
      labels: { none: "Отсутствует темизация", base: "Базовая тема" },
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: { children: "Text example", size: "body_1" },
  render: (args) => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          Text
        </Text>
        <Text {...args} />
        <Text as="p" size="body_1">
          Body text example
        </Text>
        <Text as="p" size="body_2">
          A smaller body text example
        </Text>
        <Text as="span" size="button_1">
          Button text example
        </Text>
      </PageLayoutBody>
    </PageLayout>
  ),
};
