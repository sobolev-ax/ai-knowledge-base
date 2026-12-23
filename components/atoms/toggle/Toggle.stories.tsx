import { fn } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text, Toggle } from "@atoms";
import { PageLayout, PageLayoutBody } from "@layouts";
import {
  toggleStoryArgs,
  toggleStoryExamples,
  toggleStoryTitle,
} from "./_mocks_/Toggle.mocks";

const meta = {
  title: "Atoms/Toggle",
  component: Toggle,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: { ...toggleStoryArgs, onChange: fn() },
  render: (args) => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          {toggleStoryTitle}
        </Text>
        <Toggle {...args} />
        {toggleStoryExamples.map((example) => (
          <Toggle key={example["aria-label"]} {...example} onChange={fn()} />
        ))}
      </PageLayoutBody>
    </PageLayout>
  ),
};
