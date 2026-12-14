import { isAxiosError } from 'axios';

import type { ApiErrorResponse } from './types';

export type ApiError = {
  message?: string;
  fields: Record<string, string>;
};

export function getApiError(error: unknown): ApiError {
  const response = isAxiosError<ApiErrorResponse>(error) ? error.response?.data : undefined;

  return { message: response?.error, fields: response?.fields ?? {} };
}
