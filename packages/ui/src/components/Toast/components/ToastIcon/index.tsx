import type { ToastVariant } from '../../types';

const icons: Record<ToastVariant, { className: string; path: string }> = {
  success: { className: 'text-success', path: 'm6.75 10.25 2.25 2.25 4.25-4.75' },
  error: { className: 'text-danger', path: 'm7.5 7.5 5 5m0-5-5 5' },
  warning: { className: 'text-warning', path: 'M10 6.25v4.5m0 2.75v.01' },
  info: { className: 'text-info', path: 'M10 9.25v4.5m0-7.25v.01' },
};

export function ToastIcon({ variant }: { variant: ToastVariant }) {
  const { className, path } = icons[variant];

  return (
    <svg viewBox="0 0 20 20" className={`size-5 shrink-0 ${className}`} fill="none" aria-hidden>
      <circle cx="10" cy="10" r="7.75" stroke="currentColor" strokeWidth="1.5" />
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
