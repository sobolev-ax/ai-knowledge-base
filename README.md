# ai-knowledge-base

Next.js-проект с библиотекой интерфейсных компонентов.

## Запуск

```bash
npm ci
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Команды

| Команда               | Назначение                                                                   |
| --------------------- | ---------------------------------------------------------------------------- |
| `npm run check`       | ESLint, TypeScript, Prettier и тесты                                         |
| `npm run format`      | Применить форматирование                                                     |
| `npm run build`       | Собрать production-версию                                                    |
| `npm run build:stats` | Собрать приложение и записать размеры `.next` в `.build-stats/history.jsonl` |

## Структура

- `app/` — страницы и общие стили приложения.
- `components/atoms/` — базовые компоненты.
- `components/molecules/` — компоненты из нескольких атомов.
- `components/_libs_/constants/` — общие цветовые и текстовые токены.
- `components/**/_tests_/` — тесты компонентов; снепшоты хранятся в `_snapshots_/`.
- `tests/` — общие тестовые утилиты.

## OpenCode

Проектный конфиг — `opencode.jsonc`. Модель по умолчанию: `openai/gpt-6-luna`; `anthropic/claude-sonnet-4-5` оставлена там как пример альтернативы.

Агент `project-analyst` доступен командами:

- `/project-analyst/hello` — краткая справка и список команд.
- `/project-analyst/build-trend [период]` — анализ размера билда, например `90d` или `1y`.

Агент работает только на чтение в `.build-stats/`.
