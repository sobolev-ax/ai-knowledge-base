import { Toggle } from "@atoms";
import { useThemeMode } from "@theme";
import { Label, SwitchThemeRoot } from "./SwitchTheme.styles";

export function SwitchTheme() {
  const { isDark, toggle } = useThemeMode();

  return (
    <SwitchThemeRoot>
      <Label>Тёмная тема</Label>
      <Toggle aria-label="Тёмная тема" checked={isDark} onChange={toggle} />
    </SwitchThemeRoot>
  );
}
