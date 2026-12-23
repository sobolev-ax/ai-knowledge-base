import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text } from "@atoms";
import { PageLayout, PageLayoutBody } from "@layouts";
import {
  textStoryArgs,
  textStoryExamples,
  textStoryTitle,
} from "./_mocks_/Text.mocks";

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
  args: textStoryArgs,
  render: (args) => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          {textStoryTitle}
        </Text>
        <Text {...args} />
        {textStoryExamples.map((example) => (
          <Text key={example.children} {...example} />
        ))}
      </PageLayoutBody>
    </PageLayout>
  ),
};
