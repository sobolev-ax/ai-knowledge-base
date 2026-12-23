import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Header } from "@business";

const meta = {
  title: "Molecules/Header",
  component: Header,
  parameters: {
    hidePageHeader: true,
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
