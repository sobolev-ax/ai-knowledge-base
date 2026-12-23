import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Link, Text } from "@atoms";
import { PageLayout, PageLayoutBody } from "@layouts";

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
  args: { href: "#example", children: "Link" },
  render: () => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          Link
        </Text>
        <Link href="#primary">Primary link</Link>
        <Link href="#header" design="header">
          Header link
        </Link>
        <Link href="#footer" design="footer">
          Footer link
        </Link>
        <Link href="#unstyled" design="unstyled">
          Unstyled link
        </Link>
      </PageLayoutBody>
    </PageLayout>
  ),
};
