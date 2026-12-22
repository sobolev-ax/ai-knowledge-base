<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Project workflow

- This is a single-package Next.js app; the App Router entrypoints and shared styles live in `app/` (`app/page.tsx`, `app/layout.tsx`, `app/globals.css`).
- Use npm (the repository has `package-lock.json`). `npm run check` runs lint, TypeScript, Prettier validation, and tests; use `npm run format` to apply formatting. `npm run build` checks the production build.
- Before changing Next.js APIs or conventions, read the relevant installed guide under `node_modules/next/dist/docs/`; this project uses Next.js 16 with `cacheComponents` and `partialPrefetching` enabled in `next.config.ts`.
- After changes that may affect the production bundle, run `npm run build:stats`. It runs a production build, measures the total size of `.next` and its `static`, `server`, `cache`, and `other` parts, and compares them with the previous recorded build.
- Build statistics are stored in `.build-stats/history.jsonl` and should be committed to Git so build sizes can be compared across changes. Entries record the timestamp, commit, branch, unstaged tracked/untracked file paths captured before the build, and total/component sizes in KB only; they do not record the user's name.
- During routine coding, do not inspect or modify `opencode.jsonc`, `.opencode/`, or `.build-stats/history.jsonl` unless the task explicitly involves OpenCode configuration, agents/commands, or build metrics. Add real build measurements through `npm run build:stats`; do not manually invent or alter historical measurements unless explicitly asked.
