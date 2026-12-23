import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text } from "@atoms";

const meta = {
  title: "Atoms/Text",
  component: Text,
  args: {
    children: "Reusable typography",
  },
  argTypes: {
    size: {
      control: "select",
      options: [
        "heading_1",
        "heading_2",
        "heading_3",
        "heading_4",
        "heading_5",
        "body_1",
        "body_2",
        "body_3",
        "body_4",
        "body_5",
        "button_1",
        "button_2",
        "button_3",
        "button_4",
        "button_5",
      ],
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Body: Story = {};
export const Heading: Story = {
  args: {
    as: "h1",
    size: "heading_1",
    children: "A page heading",
  },
};
