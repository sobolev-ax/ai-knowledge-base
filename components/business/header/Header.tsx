"use client";

import { SwitchTheme } from "../switch-theme/SwitchTheme";
import { HeaderRoot } from "./Header.styles";

export function Header() {
  return (
    <HeaderRoot>
      <SwitchTheme />
    </HeaderRoot>
  );
}
