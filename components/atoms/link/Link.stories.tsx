import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Link } from "@atoms";

const meta = {
  title: "Atoms/Link",
  component: Link,
  args: {
    href: "#example",
    children: "Example link",
  },
  argTypes: {
    design: {
      control: "select",
      options: ["header", "footer", "primary", "unstyled"],
    },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Header: Story = {
  args: {
    design: "header",
  },
};
export const Footer: Story = {
  args: {
    design: "footer",
  },
};
