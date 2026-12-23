import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Icon, Text } from "@atoms";
import { PageLayout, PageLayoutBody } from "@layouts";
import {
  iconStoryArgs,
  iconStoryExamples,
  iconStoryTitle,
} from "./_mocks_/Icon.mocks";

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
  args: iconStoryArgs,
  render: (args) => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          {iconStoryTitle}
        </Text>
        <Icon {...args} />
        {iconStoryExamples.map((name) => (
          <Icon key={name} name={name} />
        ))}
      </PageLayoutBody>
    </PageLayout>
  ),
};
