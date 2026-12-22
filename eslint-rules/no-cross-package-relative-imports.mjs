import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const packages = [
  { name: "atoms", root: path.join(projectRoot, "components/atoms") },
  { name: "molecules", root: path.join(projectRoot, "components/molecules") },
  {
    name: "constants",
    root: path.join(projectRoot, "components/_libs_/constants"),
  },
  { name: "theme", root: path.join(projectRoot, "components/_libs_/theme") },
  { name: "tests", root: path.join(projectRoot, "tests") },
];

function packageFor(filePath) {
  const resolvedPath = path.resolve(filePath);
  return packages.find(
    ({ root }) =>
      resolvedPath === root || resolvedPath.startsWith(`${root}${path.sep}`),
  );
}

function resolveRelativeImport(sourcePath, specifier) {
  const basePath = path.resolve(path.dirname(sourcePath), specifier);
  const candidates = [
    basePath,
    ...[".ts", ".tsx", ".mts", ".js", ".jsx", ".mjs"].map(
      (extension) => `${basePath}${extension}`,
    ),
    ...["index.ts", "index.tsx", "index.mts", "index.js", "index.jsx"].map(
      (fileName) => path.join(basePath, fileName),
    ),
  ];

  return candidates.find((candidate) => fs.existsSync(candidate));
}

export default {
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow relative imports that cross a public component package boundary",
    },
    schema: [],
    messages: {
      crossPackage:
        "Relative imports must stay within their package. Import another package through its public alias.",
    },
  },
  create(context) {
    const sourcePath = context.filename ?? context.getFilename();

    function checkImport(node, specifier) {
      if (!specifier.startsWith(".")) return;

      const targetPath = resolveRelativeImport(sourcePath, specifier);
      if (!targetPath) return;

      const sourcePackage = packageFor(sourcePath);
      const targetPackage = packageFor(targetPath);
      if (targetPackage && sourcePackage?.name !== targetPackage.name) {
        context.report({ node, messageId: "crossPackage" });
      }
    }

    return {
      ImportDeclaration(node) {
        checkImport(node, node.source.value);
      },
      ExportNamedDeclaration(node) {
        if (node.source) checkImport(node, node.source.value);
      },
      ExportAllDeclaration(node) {
        checkImport(node, node.source.value);
      },
    };
  },
};
