'use client';

import { Toast } from 'radix-ui';
import { type ReactNode, useMemo, useState } from 'react';

import { ToastItem } from './components';
import { ToastContext } from './context';
import type { ToastData, ToastVariant } from './types';

export { useToast } from './context';

const REMOVE_DELAY_MS = 300;

export type ToastProviderProps = {
  label: string;
  listLabel: string;
  closeLabel: string;
  children: ReactNode;
};

export function ToastProvider({ label, listLabel, closeLabel, children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const toast = useMemo(() => {
    function createShowToast(variant: ToastVariant) {
      return (title: string, description?: string) =>
        setToasts((current) => {
          const id = (current.at(-1)?.id ?? 0) + 1;
          return [...current, { id, variant, title, description }];
        });
    }

    return {
      success: createShowToast('success'),
      error: createShowToast('error'),
      warning: createShowToast('warning'),
      info: createShowToast('info'),
    };
  }, []);

  function removeAfterExitAnimation(id: number) {
    setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id));
    }, REMOVE_DELAY_MS);
  }

  return (
    <ToastContext value={toast}>
      <Toast.Provider label={label}>
        {children}
        {toasts.map((item) => (
          <ToastItem
            key={item.id}
            toast={item}
            closeLabel={closeLabel}
            onClose={() => removeAfterExitAnimation(item.id)}
          />
        ))}
        <Toast.Viewport
          label={listLabel}
          className="fixed top-0 right-0 z-50 flex w-full max-w-sm flex-col gap-3 p-4 outline-none sm:p-6"
        />
      </Toast.Provider>
    </ToastContext>
  );
}
