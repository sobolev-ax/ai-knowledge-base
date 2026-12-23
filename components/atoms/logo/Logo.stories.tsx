import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Logo, Text } from "@atoms";
import { PageLayout, PageLayoutBody } from "@layouts";
import { logoStoryContent } from "./_mocks_/Logo.mocks";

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
          {logoStoryContent.title}
        </Text>
        <Logo logo={logoStoryContent.variants[0]} />
        <Logo logo={logoStoryContent.variants[1]} />
      </PageLayoutBody>
    </PageLayout>
  ),
};
