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

## Project

- Single-package Next.js 16 app. Routes and global styles are in `app/`; reusable UI is in `components/`.
- Use `@atoms`, `@molecules`, `@constants`, and `@tests` for cross-folder imports. Their `index.ts` files list public exports; use these root aliases rather than deep component paths. `@/*` is the root alias for other project files. Same-folder `./` imports are allowed for private files and barrel re-exports; parent-relative `../` imports are rejected by ESLint.
- Run `npm run check` for lint, typecheck, Prettier, and tests. Use `npm run format` to format files.
- Read the installed guide in `node_modules/next/dist/docs/` before changing Next.js APIs or conventions. `cacheComponents` and `partialPrefetching` are enabled.
- After production-bundle changes, run `npm run build:stats` and commit the updated `.build-stats/history.jsonl`.
- Do not inspect or change `opencode.jsonc`, `.opencode/`, or `.build-stats/history.jsonl` unless relevant to the task. Record real build measurements with `npm run build:stats`; do not invent history unless explicitly asked.
