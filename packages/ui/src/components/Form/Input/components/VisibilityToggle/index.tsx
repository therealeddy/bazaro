type VisibilityToggleProps = {
  isVisible: boolean;
  label: string;
  onToggle: () => void;
};

export function VisibilityToggle({ isVisible, label, onToggle }: VisibilityToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={isVisible}
      className="absolute inset-y-0 right-0 grid w-11 cursor-pointer place-items-center rounded-r-lg text-muted hover:text-fg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
    >
      {isVisible ? <EyeOffIcon /> : <EyeIcon />}
    </button>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4.5" fill="none" aria-hidden>
      <path
        d="M1.75 10S4.75 4.25 10 4.25 18.25 10 18.25 10 15.25 15.75 10 15.75 1.75 10 1.75 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4.5" fill="none" aria-hidden>
      <path
        d="M8.2 4.45A8 8 0 0 1 10 4.25C15.25 4.25 18.25 10 18.25 10a14 14 0 0 1-2.1 2.86M5.36 5.86C3.07 7.36 1.75 10 1.75 10S4.75 15.75 10 15.75a7.9 7.9 0 0 0 4.1-1.14M8.23 8.23a2.5 2.5 0 0 0 3.54 3.54M2.75 2.75l14.5 14.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
