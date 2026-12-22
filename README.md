This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## OpenCode

This project includes a project-level OpenCode configuration in `opencode.jsonc`.
The configured default model is `openai/gpt-6-luna`; `anthropic/claude-sonnet-4-5`
is included there as a commented-out example alternative and can be removed or
enabled as needed. This records the project's OpenCode setup, not a verified
history of which models were used to create its code.

### Project agents

- **`project-analyst`** — a read-only, general project-metrics analyst. Its first
  function is build-size trend analysis; more metrics and instructions can be
  added over time. Use `/project-analyst/hello` for a brief introduction and
  list of available commands.
- **`/project-analyst/hello`** — briefly introduces the project analyst and
  lists its available commands.
- **`/project-analyst/build-trend [period]`** — reports build-size changes.
  Examples: `/project-analyst/build-trend 90d`,
  `/project-analyst/build-trend 1y`, or
  `/project-analyst/build-trend 2026-09-20..2026-12-19`. With no period, it uses
  the latest year available. The agent can only read `.build-stats/`.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
