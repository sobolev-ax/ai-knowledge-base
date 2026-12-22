import { basename, dirname, join } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: "jsdom",
    include: ["components/**/*.{test,spec}.{ts,tsx}"],
    resolveSnapshotPath: (testPath, snapshotExtension) =>
      join(
        dirname(testPath),
        "_snapshots_",
        `${basename(testPath)}${snapshotExtension}`,
      ),
  },
});
