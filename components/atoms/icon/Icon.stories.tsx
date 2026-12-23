import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Icon } from "@atoms";

const meta = {
  title: "Atoms/Icon",
  component: Icon,
  args: {
    name: "document",
  },
  argTypes: {
    name: {
      control: "select",
      options: ["document", "arrowLeft", "arrowRight"],
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Document: Story = {};
export const ArrowLeft: Story = {
  args: {
    name: "arrowLeft",
  },
};
export const ArrowRight: Story = {
  args: {
    name: "arrowRight",
  },
};
