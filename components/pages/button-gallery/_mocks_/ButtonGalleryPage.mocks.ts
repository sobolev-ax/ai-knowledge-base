import type { ButtonDesign } from "../types";

export const buttonGalleryStoryContent = {
  backLink: "На главную",
  eyebrow: "Коллекция компонентов",
  title: "Дизайны кнопок",
  description:
    "Шесть визуальных направлений для одного и того же действия. Наведите курсор или перейдите к кнопке с клавиатуры, чтобы увидеть интерактивное состояние.",
  designsLabel: "Варианты дизайна кнопки",
  action: "Попробовать",
};

export const buttonGalleryDesigns: ButtonDesign[] = [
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
