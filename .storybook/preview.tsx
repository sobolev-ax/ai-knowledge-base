import { definePreview } from "@storybook/nextjs-vite";
import { useGlobals } from "storybook/preview-api";
import { ThemeProvider } from "@theme";

export default definePreview({
  addons: [],
  globalTypes: {
    theme: {
      description: "Глобальная тема для историй",
      toolbar: {
        title: "Тема",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Светлая", icon: "sun" },
          { value: "dark", title: "Тёмная", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [
    (Story) => {
      const [globals, updateGlobals] = useGlobals();
      const mode = globals.theme === "dark";

      return (
        <ThemeProvider
          mode={mode}
          onModeChange={(isDark) =>
            updateGlobals({ theme: isDark ? "dark" : "light" })
          }
        >
          <Story />
        </ThemeProvider>
      );
    },
  ],
  parameters: {
    layout: "fullscreen",
    controls: {
      expanded: true,
    },
  },
});
