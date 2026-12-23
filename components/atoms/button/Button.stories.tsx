import { fn } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button, Text } from "@atoms";
import { PageLayout, PageLayoutBody } from "@layouts";
import {
  buttonStoryArgs,
  buttonStoryExamples,
  buttonStoryTitle,
} from "./_mocks_/Button.mocks";

const meta = {
  title: "Atoms/Button",
  component: Button,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: { ...buttonStoryArgs, onClick: fn() },
  render: (args) => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          {buttonStoryTitle}
        </Text>
        <Button {...args} />
        {buttonStoryExamples.map((example) => (
          <Button key={example.children} {...example} />
        ))}
      </PageLayoutBody>
    </PageLayout>
  ),
};
