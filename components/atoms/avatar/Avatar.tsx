import { AvatarRoot } from "./Avatar.styles";
import type { AvatarProps } from "./types";

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toLocaleUpperCase())
    .join("");
}

export function Avatar({ name, ...props }: AvatarProps) {
  const initials = getInitials(name);

  return (
    <AvatarRoot
      role="img"
      aria-label={`Аватар пользователя: ${name}`}
      {...props}
    >
      {initials}
    </AvatarRoot>
  );
}
