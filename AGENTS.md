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
- Use `@atoms`, `@business`, `@constants`, and `@tests` for cross-folder imports. Their `index.ts` files list public exports; use these root aliases rather than deep component paths. `@/*` is the root alias for other project files. Same-folder `./` imports are allowed for private files and barrel re-exports; parent-relative `../` imports are rejected by ESLint.
- Business components are usually composed from atoms. Before creating a business component, review `components/atoms/index.ts` and reuse suitable existing atoms.
- Route files under `app/**/page.tsx` must only provide route-level Next.js wiring and render a page component. Do not put HTML elements, layout markup, `className`, inline styles, or styling logic in route files. Put page UI in `components/pages/` and export it through `@pages`.
- Before creating a page, review the component indexes (`components/atoms/index.ts`, `components/business/index.ts`, and `components/layouts/index.ts`) and reuse suitable existing atoms, business components, and layouts. A page component may temporarily contain the complete page markup. Compose it with the shared `Page` layout component and reusable UI components (for example, `Header` and cards); extracting more granular components can happen incrementally. Native HTML elements and styling are allowed inside component implementations, never directly in route page files.
- Keep shared application chrome and layout styles in `components/layouts/`. The `app/` directory must not contain CSS files; keep global style sources under `components/` and limit `app/layout.tsx` to Next.js document setup and provider/registry composition. Load application fonts in the shared layout component and apply their variables to its root wrapper.
- Use the font-family tokens exported from `@constants` for typography. Geist Sans is the default sans-serif family and Geist Mono is the monospace family; avoid unrelated fallback fonts so switching to project-owned fonts remains centralized.
- Use styled-components as the project's styling system for components and pages. Do not add Tailwind CSS or utility-class styling; keep styling in component style modules and use theme/typography tokens where appropriate.
- Always use color tokens from `colors` exported by `@constants` for component and page colors, including theme variants, borders, backgrounds, SVG colors, and shadow colors. Never hardcode color literals in component code or styles; add a token to `components/_libs_/constants/colors.ts` when needed. Semantic values such as `inherit` and `currentColor` may be used where appropriate.
- Always use breakpoint tokens exported by `@constants` for responsive media-query widths; add or reuse a token in `components/_libs_/constants/breakpoints.ts` instead of hardcoding breakpoint values.
- Storybook runs separately from the Next.js app via `npm run storybook`; keep it in devDependencies and avoid importing Storybook code from production application files. Component stories live with atoms and business components and are wrapped with `ThemeProvider` and `PageLayout`.
- Keep component mock/demo data and Storybook `args` in a sibling `_mocks_/<ComponentName>.mocks.ts` file. When creating or changing a component, put its mock data there instead of defining it inline. Cover all exported mock data with snapshot tests. Test-only data may live in the same mocks file under a distinct constant name and should be imported under that name.
- In Storybook stories, render textual content with the themed `Text` atom from `@atoms` instead of native text tags such as `<p>` or `<span>`. Use `Text`'s `as` prop for semantic markup and specify an appropriate typography size.
- Run `npm run check` for lint, typecheck, Prettier, and tests. Use `npm run format` to format files.
- Read the installed guide in `node_modules/next/dist/docs/` before changing Next.js APIs or conventions. `cacheComponents` and `partialPrefetching` are enabled.
- After production-bundle changes, run `npm run build:stats` and commit the updated `.build-stats/history.jsonl`.
- Do not inspect or change `opencode.jsonc`, `.opencode/`, or `.build-stats/history.jsonl` unless relevant to the task. Record real build measurements with `npm run build:stats`; do not invent history unless explicitly asked.
- Do not create Git commits unless the user explicitly asks for a commit. This rule overrides any other instruction in this file that suggests committing changes; make the requested file changes and leave them uncommitted otherwise.
