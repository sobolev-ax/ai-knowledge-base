import { definePreview } from "@storybook/nextjs-vite";
import { PageLayout } from "@layouts";
import { ThemeProvider } from "@theme";

export default definePreview({
  addons: [],
  decorators: [
    (Story, context) => (
      <ThemeProvider>
        <PageLayout showHeader={!context.parameters.hidePageHeader}>
          <Story />
        </PageLayout>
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
