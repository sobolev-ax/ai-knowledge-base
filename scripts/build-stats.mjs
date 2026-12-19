import { appendFile, mkdir, readFile, readdir, stat } from "node:fs/promises";
import { execFileSync, spawnSync } from "node:child_process";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = join(projectRoot, ".next");
const statsDirectory = join(projectRoot, ".build-stats");
const historyFile = join(statsDirectory, "history.jsonl");
const componentNames = ["static", "server", "cache", "other"];

function gitOutput(args) {
  try {
    return execFileSync("git", args, {
      cwd: projectRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}

function gitPaths(args) {
  try {
    return execFileSync("git", args, {
      cwd: projectRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    })
      .split("\0")
      .filter(Boolean);
  } catch {
    return [];
  }
}

function getGitMetadata() {
  return {
    branch: gitOutput(["branch", "--show-current"]) || null,
    commit: gitOutput(["rev-parse", "--short", "HEAD"]),
    unstagedFiles: [
      ...new Set([
        ...gitPaths(["diff", "--name-only", "-z"]),
        ...gitPaths(["ls-files", "--others", "--exclude-standard", "-z"]),
      ]),
    ]
      .filter((path) => !path.startsWith(".build-stats/"))
      .sort(),
  };
}

async function getDirectorySize(directory) {
  let total = 0;
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      total += await getDirectorySize(entryPath);
    } else if (entry.isFile()) {
      total += (await stat(entryPath)).size;
    }
  }
  return total;
}

async function measureBuild() {
  const components = Object.fromEntries(componentNames.map((name) => [name, 0]));
  let totalBytes = 0;

  for (const entry of await readdir(outputDirectory, { withFileTypes: true })) {
    const entryPath = join(outputDirectory, entry.name);
    const component = componentNames.includes(entry.name) ? entry.name : "other";
    const size = entry.isDirectory()
      ? await getDirectorySize(entryPath)
      : entry.isFile()
        ? (await stat(entryPath)).size
        : 0;
    components[component] += size;
    totalBytes += size;
  }

  return { totalBytes, components };
}

function toKilobytes(bytes) {
  return Number((bytes / 1024).toFixed(2));
}

function formatKilobytes(kilobytes) {
  return `${kilobytes.toFixed(2)} KB`;
}

function formatDelta(currentKilobytes, previousKilobytes) {
  const delta = currentKilobytes - previousKilobytes;
  const sign = delta > 0 ? "+" : delta < 0 ? "−" : "";
  return `${sign}${formatKilobytes(Math.abs(delta))}`;
}

async function readPreviousRecord() {
  try {
    const contents = await readFile(historyFile, "utf8");
    const entries = contents.split(/\r?\n/).filter(Boolean);
    for (let index = entries.length - 1; index >= 0; index -= 1) {
      try {
        return JSON.parse(entries[index]);
      } catch {
        // Ignore an invalid line and continue to the most recent valid record.
      }
    }
    return null;
  } catch {
    return null;
  }
}

async function main() {
  const metadata = getGitMetadata();
  const nextCli = join(projectRoot, "node_modules", "next", "dist", "bin", "next");
  const build = spawnSync(process.execPath, [nextCli, "build"], {
    cwd: projectRoot,
    stdio: "inherit",
  });

  if (build.error) throw build.error;
  if (build.status !== 0) {
    process.exitCode = build.status ?? 1;
    return;
  }

  const { totalBytes, components } = await measureBuild();
  const totalKilobytes = toKilobytes(totalBytes);
  const componentsKilobytes = Object.fromEntries(
    Object.entries(components).map(([name, bytes]) => [
      name,
      toKilobytes(bytes),
    ]),
  );
  const previous = await readPreviousRecord();
  const record = {
    recordedAt: new Date().toISOString(),
    ...metadata,
    totalKilobytes,
    componentsKilobytes,
  };

  await mkdir(statsDirectory, { recursive: true });
  await appendFile(historyFile, `${JSON.stringify(record)}\n`, "utf8");

  console.log("\nBuild size");
  console.log(`  Total: ${formatKilobytes(totalKilobytes)}`);
  for (const [name, kilobytes] of Object.entries(componentsKilobytes)) {
    const delta = previous?.componentsKilobytes?.[name];
    const change = Number.isFinite(delta)
      ? ` | Δ ${formatDelta(kilobytes, delta)}`
      : "";
    console.log(`  ${name}: ${formatKilobytes(kilobytes)}${change}`);
  }
  if (Number.isFinite(previous?.totalKilobytes)) {
    console.log(
      `  Change: ${formatDelta(totalKilobytes, previous.totalKilobytes)}`,
    );
  } else {
    console.log("  Change: no previous build recorded");
  }
  console.log(`\nSaved history: ${relative(projectRoot, historyFile)}`);
}

main().catch((error) => {
  console.error("Could not record build statistics:", error);
  process.exitCode = 1;
});
