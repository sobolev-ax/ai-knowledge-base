import type { ButtonDesign } from "./types";

export const designs: ButtonDesign[] = [
  {
    name: "01 — Основная",
    description: "Насыщенная заливка для главного действия.",
    variant: "primary",
  },
  {
    name: "02 — Контурная",
    description: "Спокойный вариант для вторичных действий.",
    variant: "outline",
  },
  {
    name: "03 — Мягкая",
    description: "Нежный цветовой акцент без лишнего контраста.",
    variant: "soft",
  },
  {
    name: "04 — Тёмная",
    description: "Компактная графичная кнопка с чётким контрастом.",
    variant: "dark",
  },
  {
    name: "05 — Текстовая",
    description: "Лёгкое оформление для менее приоритетного действия.",
    variant: "text",
  },
  {
    name: "06 — Акцентная",
    description: "Тёплый заметный вариант для особого предложения.",
    variant: "accent",
  },
];
