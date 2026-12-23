export const textStoryArgs = {
  children: "Text example",
  size: "body_1" as const,
};

export const textStoryTitle = "Text";

export const textStoryExamples = [
  { as: "p" as const, size: "body_1" as const, children: "Body text example" },
  {
    as: "p" as const,
    size: "body_2" as const,
    children: "A smaller body text example",
  },
  {
    as: "span" as const,
    size: "button_1" as const,
    children: "Button text example",
  },
];
