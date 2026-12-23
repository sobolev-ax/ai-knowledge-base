import { colors } from "@constants";
import { LogoMark, LogoName, LogoRoot } from "./Logo.styles";
import type { LogoProps } from "./types";

export function Logo({ logo = "default", ...props }: LogoProps) {
  if (logo === "none") return null;

  return (
    <LogoRoot {...props}>
      <LogoMark viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="9" fill="currentColor" />
        <path
          d="M10 21.5 15.9 10l6.1 11.5M12.4 17h7.2M23 11.5v10"
          stroke={colors.onPrimary}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </LogoMark>
      <LogoName>AI-Docs</LogoName>
    </LogoRoot>
  );
}
