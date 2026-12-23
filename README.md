# ai-knowledge-base

Next.js-проект с библиотекой интерфейсных компонентов.

## Запуск

```bash
npm ci
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Команды

| Команда                   | Назначение                                                                   |
| ------------------------- | ---------------------------------------------------------------------------- |
| `npm run check`           | ESLint, TypeScript, Prettier и тесты                                         |
| `npm run test`            | Запустить тесты один раз                                                     |
| `npm run test:watch`      | Запустить тесты в watch-режиме                                               |
| `npm run test:update`     | Запустить тесты и обновить снепшоты                                          |
| `npm run format`          | Применить форматирование                                                     |
| `npm run build`           | Собрать production-версию                                                    |
| `npm run build:stats`     | Собрать приложение и записать размеры `.next` в `.build-stats/history.jsonl` |
| `npm run storybook`       | Запустить Storybook на `http://localhost:6006`                               |
| `npm run build:storybook` | Собрать Storybook в `storybook-static/`                                      |

## Структура

- `app/` — страницы и общие стили приложения.
- `components/atoms/` — базовые компоненты.
- `components/business/` — компоненты из нескольких атомов.
- `components/layouts/` — общие макеты страниц.
- `components/pages/` — компоненты страниц.
- `components/_libs_/constants/` — общие цветовые и текстовые токены.
- `components/**/_tests_/` — тесты компонентов; снепшоты хранятся в `_snapshots_/`.
- `tests/` — общие тестовые утилиты.

Для обычного запуска используйте `npm run test`. Если изменения разметки или стилей ожидаемо поменяли снепшоты, обновите их командой `npm run test:update`, а затем проверьте результат в diff.

## Storybook

Storybook запускается отдельно от Next.js-приложения. Истории компонентов находятся рядом с атомами и бизнес-компонентами. Запустите `npm run storybook` и откройте [http://localhost:6006](http://localhost:6006); для production-сборки используйте `npm run build:storybook`.

## OpenCode

Проектный конфиг — `opencode.jsonc`. Модель по умолчанию: `openai/gpt-6-luna`; `anthropic/claude-sonnet-4-5` оставлена там как пример альтернативы.

Агент `project-analyst` доступен командами:

- `/project-analyst/hello` — краткая справка и список команд.
- `/project-analyst/build-trend [период]` — анализ размера билда, например `90d` или `1y`.

Агент работает только на чтение в `.build-stats/`.
