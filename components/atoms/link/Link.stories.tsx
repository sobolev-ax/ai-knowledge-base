import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Link, Text } from "@atoms";
import { PageLayout, PageLayoutBody } from "@layouts";
import {
  linkStoryArgs,
  linkStoryExamples,
  linkStoryTitle,
} from "./_mocks_/Link.mocks";

const meta = {
  title: "Atoms/Link",
  component: Link,
  parameters: { layout: "fullscreen" },
  argTypes: {
    theming: {
      control: "select",
      options: ["none", "base"],
      labels: { none: "Отсутствует темизация", base: "Базовая тема" },
    },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: linkStoryArgs,
  render: (args) => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          {linkStoryTitle}
        </Text>
        <Link {...args} />
        {linkStoryExamples.map((example) => (
          <Link key={example.href} {...example} />
        ))}
      </PageLayoutBody>
    </PageLayout>
  ),
};
