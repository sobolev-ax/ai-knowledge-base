import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text } from "@atoms";
import { PageLayout } from "./PageLayout";
import { PageLayoutBody } from "./components/page-layout-body/PageLayoutBody";

const meta = {
  title: "Layouts/PageLayout",
  component: PageLayout,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: null },
  render: () => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          PageLayout
        </Text>
      </PageLayoutBody>
    </PageLayout>
  ),
};
