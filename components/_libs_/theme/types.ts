export type ThemeFlag = boolean;

export type ThemeContextValue = {
  isDark: ThemeFlag;
  toggle: () => void;
};
