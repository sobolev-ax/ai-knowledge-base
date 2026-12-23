import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SwitchTheme } from "@business";

const meta = {
  title: "Molecules/SwitchTheme",
  component: SwitchTheme,
} satisfies Meta<typeof SwitchTheme>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
