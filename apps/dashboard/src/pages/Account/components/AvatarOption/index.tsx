import type { ReactNode } from 'react';

type AvatarOptionProps = {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
  children: ReactNode;
};

export function AvatarOption({ label, isSelected, onSelect, children }: AvatarOptionProps) {
  return (
    <label title={label} className="cursor-pointer rounded-full">
      <input
        type="radio"
        name="avatar"
        checked={isSelected}
        onChange={onSelect}
        className="peer sr-only"
      />
      <span className="sr-only">{label}</span>
      <span className="block rounded-full ring-offset-2 ring-offset-bg peer-checked:ring-2 peer-checked:ring-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-primary hover:brightness-110">
        {children}
      </span>
    </label>
  );
}
