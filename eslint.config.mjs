import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import noCrossPackageRelativeImports from "./eslint-rules/no-cross-package-relative-imports.mjs";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: [
      "app/**/*.{js,jsx,ts,tsx,mjs,mts}",
      "components/**/*.{js,jsx,ts,tsx,mjs,mts}",
      "tests/**/*.{js,jsx,ts,tsx,mjs,mts}",
      ".storybook/**/*.{js,jsx,ts,tsx,mjs,mts}",
    ],
    plugins: {
      boundaries: {
        rules: {
          "no-cross-package-relative-imports": noCrossPackageRelativeImports,
        },
      },
    },
    rules: {
      "boundaries/no-cross-package-relative-imports": "error",
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "^@(atoms|molecules|constants|theme|tests)/",
              message:
                "Import through the public package alias, without a deep path.",
            },
            {
              regex: "^@/components/(atoms|molecules|_libs_/constants)/",
              message:
                "Import components and constants through their public aliases.",
            },
          ],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
