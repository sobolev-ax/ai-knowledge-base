import path from "node:path";
import { defineMain } from "@storybook/nextjs-vite/node";

export default defineMain({
  stories: ["../components/{atoms,business,layouts}/**/*.stories.@(ts|tsx)"],
  addons: [],
  framework: {
    name: "@storybook/nextjs-vite",
    options: {},
  },
  viteFinal: async (config) => {
    config.resolve ??= {};
    const existingAliases = config.resolve.alias;
    config.resolve.alias = [
      ...(Array.isArray(existingAliases)
        ? existingAliases
        : Object.entries(existingAliases ?? {}).map(([find, replacement]) => ({
            find,
            replacement,
          }))),
      { find: /^@\//, replacement: `${process.cwd()}${path.sep}` },
      {
        find: "@atoms",
        replacement: path.resolve(process.cwd(), "components/atoms/index.ts"),
      },
      {
        find: "@constants",
        replacement: path.resolve(
          process.cwd(),
          "components/_libs_/constants/index.ts",
        ),
      },
      {
        find: "@layouts",
        replacement: path.resolve(process.cwd(), "components/layouts/index.ts"),
      },
      {
        find: "@business",
        replacement: path.resolve(
          process.cwd(),
          "components/business/index.ts",
        ),
      },
      {
        find: "@pages",
        replacement: path.resolve(process.cwd(), "components/pages/index.ts"),
      },
      {
        find: "@theme",
        replacement: path.resolve(
          process.cwd(),
          "components/_libs_/theme/index.ts",
        ),
      },
      {
        find: "@tests",
        replacement: path.resolve(process.cwd(), "tests/index.ts"),
      },
    ];
    return config;
  },
});
