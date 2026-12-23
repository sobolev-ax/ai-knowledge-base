import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text } from "@atoms";
import { PageLayout } from "../../PageLayout";
import { PageLayoutBody } from "./PageLayoutBody";
import { PageLayoutColumn } from "../page-layout-column/PageLayoutColumn";
import {
  pageLayoutBodyStoryArgs,
  pageLayoutBodyStoryContent,
  pageLayoutBodyStoryProps,
  pageLayoutBodyStoryTitles,
} from "./_mocks_/PageLayoutBody.mocks";

const meta = {
  title: "Layouts/PageLayoutBody",
  component: PageLayoutBody,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PageLayoutBody>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard: Story = {
  args: pageLayoutBodyStoryArgs,
  render: () => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          {pageLayoutBodyStoryTitles.standard}
        </Text>
        <Text as="p" size="body_2">
          {pageLayoutBodyStoryContent.standard.description}
        </Text>
      </PageLayoutBody>
    </PageLayout>
  ),
};

export const ThreeColumns: Story = {
  args: pageLayoutBodyStoryArgs,
  render: () => (
    <PageLayout>
      <PageLayoutBody design={pageLayoutBodyStoryProps.threeColumns.design}>
        <PageLayoutColumn {...pageLayoutBodyStoryProps.threeColumns.aside}>
          <Text as="p" size="body_2">
            {pageLayoutBodyStoryContent.threeColumns.aside}
          </Text>
        </PageLayoutColumn>
        <PageLayoutColumn {...pageLayoutBodyStoryProps.threeColumns.center}>
          <Text as="h1" size="heading_1">
            {pageLayoutBodyStoryTitles.threeColumns}
          </Text>
          <Text as="p" size="body_2">
            {pageLayoutBodyStoryContent.threeColumns.description}
          </Text>
        </PageLayoutColumn>
        <PageLayoutColumn {...pageLayoutBodyStoryProps.threeColumns.aside}>
          <Text as="p" size="body_2">
            {pageLayoutBodyStoryContent.threeColumns.chat}
          </Text>
        </PageLayoutColumn>
      </PageLayoutBody>
    </PageLayout>
  ),
};

export const WhiteBackground: Story = {
  args: pageLayoutBodyStoryArgs,
  render: () => (
    <PageLayout>
      <PageLayoutBody background={pageLayoutBodyStoryProps.whiteBackground}>
        <Text as="h1" size="heading_1">
          {pageLayoutBodyStoryTitles.whiteBackground}
        </Text>
      </PageLayoutBody>
    </PageLayout>
  ),
};
