export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export type ToastData = {
  id: number;
  variant: ToastVariant;
  title: string;
  description?: string;
};
