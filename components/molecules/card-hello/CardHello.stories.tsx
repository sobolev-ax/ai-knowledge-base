import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CardHello } from "@molecules";

const meta = {
  title: "Molecules/CardHello",
  component: CardHello,
} satisfies Meta<typeof CardHello>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
