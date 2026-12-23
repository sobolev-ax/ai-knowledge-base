export const buttonStoryArgs = { children: "Button" };
export const buttonStoryTitle = "Button";

export const buttonTestArgs = {
  children: "Continue",
  variant: "primary" as const,
};

export const buttonLoadingTestArgs = { children: "Saving" };

export const buttonLinkTestArgs = {
  href: "/next",
  rightIcon: "arrowRight" as const,
  children: "Continue",
};

export const buttonTestVariants = ["primary", "secondary", "danger"] as const;

export const buttonStoryExamples = [
  { variant: "secondary" as const, children: "Secondary" },
  { variant: "danger" as const, children: "Danger" },
  { loading: true, children: "Saving" },
  { disabled: true, children: "Disabled" },
  {
    as: "link" as const,
    href: "#example",
    rightIcon: "arrowRight" as const,
    children: "Link button",
  },
];
