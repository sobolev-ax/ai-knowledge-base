import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Logo, Text } from "@atoms";
import { PageLayout, PageLayoutBody } from "@layouts";

const meta = {
  title: "Atoms/Logo",
  component: Logo,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          Logo
        </Text>
        <Logo />
        <Logo logo="none" />
      </PageLayoutBody>
    </PageLayout>
  ),
};
