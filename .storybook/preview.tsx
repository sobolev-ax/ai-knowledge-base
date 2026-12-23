import { definePreview } from "@storybook/nextjs-vite";
import { ThemeProvider } from "@theme";

export default definePreview({
  addons: [],
  decorators: [
    (Story) => (
      <ThemeProvider>
        <Story />
      </ThemeProvider>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    controls: {
      expanded: true,
    },
  },
});
