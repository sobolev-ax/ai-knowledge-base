import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text } from "@atoms";
import { SwitchTheme } from "@business";
import { PageLayout, PageLayoutBody } from "@layouts";

const meta = {
  title: "Molecules/SwitchTheme",
  component: SwitchTheme,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof SwitchTheme>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          SwitchTheme
        </Text>
        <SwitchTheme />
      </PageLayoutBody>
    </PageLayout>
  ),
};
