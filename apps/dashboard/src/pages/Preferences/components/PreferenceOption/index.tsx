import { Check } from 'lucide-react';
import type { ReactNode } from 'react';

type PreferenceOptionProps = {
  name: string;
  label: string;
  icon: ReactNode;
  isSelected: boolean;
  onSelect: () => void;
};

export function PreferenceOption({
  name,
  label,
  icon,
  isSelected,
  onSelect,
}: PreferenceOptionProps) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-line bg-surface p-3 has-checked:border-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary hover:bg-raised">
      <input
        type="radio"
        name={name}
        checked={isSelected}
        onChange={onSelect}
        className="sr-only"
      />
      <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-lg bg-raised">
        {icon}
      </span>
      <span className="text-sm font-medium">{label}</span>
      {isSelected && <Check aria-hidden className="ml-auto size-4 shrink-0 text-primary" />}
    </label>
  );
}
