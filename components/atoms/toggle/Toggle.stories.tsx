import { fn } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text, Toggle } from "@atoms";
import { PageLayout, PageLayoutBody } from "@layouts";

const meta = {
  title: "Atoms/Toggle",
  component: Toggle,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: { "aria-label": "Toggle", checked: false, onChange: fn() },
  render: () => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          Toggle
        </Text>
        <Toggle aria-label="Toggle off" checked={false} onChange={fn()} />
        <Toggle aria-label="Toggle on" checked onChange={fn()} />
        <Toggle
          aria-label="Toggle disabled"
          checked={false}
          disabled
          onChange={fn()}
        />
      </PageLayoutBody>
    </PageLayout>
  ),
};
