import { ToggleRoot, ToggleThumb } from "./Toggle.styles";

export type ToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  "aria-label": string;
  disabled?: boolean;
};

export function Toggle({
  checked,
  onChange,
  "aria-label": ariaLabel,
  disabled = false,
}: ToggleProps) {
  return (
    <ToggleRoot
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      $checked={checked}
      onClick={() => onChange(!checked)}
    >
      <ToggleThumb $checked={checked} />
    </ToggleRoot>
  );
}
