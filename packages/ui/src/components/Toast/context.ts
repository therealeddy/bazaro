'use client';

import { createContext, useContext } from 'react';

import type { ToastVariant } from './types';

type ShowToast = (title: string, description?: string) => void;

export const ToastContext = createContext<Record<ToastVariant, ShowToast> | null>(null);

export function useToast() {
  const toast = useContext(ToastContext);

  if (!toast) throw new Error('useToast must be used inside a ToastProvider');

  return toast;
}
