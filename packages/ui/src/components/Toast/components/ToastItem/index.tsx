import { Toast } from 'radix-ui';

import type { ToastData } from '../../types';
import { ToastIcon } from '../ToastIcon';

type ToastItemProps = {
  toast: ToastData;
  closeLabel: string;
  onClose: () => void;
};

export function ToastItem({ toast, closeLabel, onClose }: ToastItemProps) {
  return (
    <Toast.Root
      onOpenChange={(isOpen) => !isOpen && onClose()}
      className="flex items-start gap-3 rounded-lg border border-line bg-raised p-4 shadow-lg focus-visible:outline-2 focus-visible:outline-primary data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x) motion-safe:data-[state=closed]:animate-toast-out motion-safe:data-[state=open]:animate-toast-in"
    >
      <ToastIcon variant={toast.variant} />
      <div className="min-w-0 flex-1">
        <Toast.Title className="text-sm font-medium text-fg">{toast.title}</Toast.Title>
        {toast.description && (
          <Toast.Description className="mt-1 text-sm text-muted">
            {toast.description}
          </Toast.Description>
        )}
      </div>
      <Toast.Close
        aria-label={closeLabel}
        className="-m-1.5 grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-primary"
      >
        <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden>
          <path
            d="m5 5 10 10M15 5 5 15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </Toast.Close>
    </Toast.Root>
  );
}
