export type DesignVariant =
  "primary" | "outline" | "soft" | "dark" | "text" | "accent";

export type ButtonDesign = {
  name: string;
  description: string;
  variant: DesignVariant;
};
