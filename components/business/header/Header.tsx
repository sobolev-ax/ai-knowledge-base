"use client";

import { Avatar, Logo } from "@atoms";
import { SwitchTheme } from "../switch-theme/SwitchTheme";
import { HeaderActions, HeaderRoot } from "./Header.styles";

export function Header() {
  return (
    <HeaderRoot>
      <Logo />
      <HeaderActions>
        <SwitchTheme />
        <Avatar name="Иван Иванов" />
      </HeaderActions>
    </HeaderRoot>
  );
}
