---
description: Introduce the project analyst and list its available commands
agent: project-analyst
---

Give a very brief greeting in Russian. Introduce `ai-knowledge-base` as a Next.js project and yourself as its read-only project metrics analyst. Read only `.build-stats/` to report the approximate date range covered by the current build-size history, and mention if the records include retrospective estimates. Then list the available commands:

- `/project-analyst/hello` — show this short introduction and command list.
- `/project-analyst/build-trend [period]` — analyze build-size changes; examples: `90d`, `1y`, or `2026-09-20..2026-12-19`.

Do not analyze the trend unless the user invokes the build-trend command.
