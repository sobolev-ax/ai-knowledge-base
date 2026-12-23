import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text } from "@atoms";
import { PageLayout } from "../../PageLayout";
import { PageLayoutBody } from "./PageLayoutBody";
import { PageLayoutColumn } from "../page-layout-column/PageLayoutColumn";

const meta = {
  title: "Layouts/PageLayoutBody",
  component: PageLayoutBody,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PageLayoutBody>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard: Story = {
  args: { children: null },
  render: () => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          Standard layout
        </Text>
        <Text as="p" size="body_2">
          Existing single-column content layout.
        </Text>
      </PageLayoutBody>
    </PageLayout>
  ),
};

export const ThreeColumns: Story = {
  args: { children: null },
  render: () => (
    <PageLayout>
      <PageLayoutBody design="three-columns">
        <PageLayoutColumn placement="aside" background="gray">
          <Text as="p" size="body_2">
            Contents
          </Text>
        </PageLayoutColumn>
        <PageLayoutColumn placement="center" background="white">
          <Text as="h1" size="heading_1">
            Main content
          </Text>
          <Text as="p" size="body_2">
            Wider central column.
          </Text>
        </PageLayoutColumn>
        <PageLayoutColumn placement="aside" background="gray">
          <Text as="p" size="body_2">
            Chat
          </Text>
        </PageLayoutColumn>
      </PageLayoutBody>
    </PageLayout>
  ),
};

export const WhiteBackground: Story = {
  args: { children: null },
  render: () => (
    <PageLayout>
      <PageLayoutBody background="white">
        <Text as="h1" size="heading_1">
          White background
        </Text>
      </PageLayoutBody>
    </PageLayout>
  ),
};
