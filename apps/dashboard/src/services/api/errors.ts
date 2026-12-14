import { useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { useEffect, useEffectEvent } from 'react';
import type { FieldError, FieldPath, FieldValues, UseFormSetError } from 'react-hook-form';
import { useTranslations } from 'use-intl';

import { useToast } from '@bazaro/ui';

import type { ApiErrorResponse } from './types';

const SERVER_ERROR = 'server';

function getApiError(error: unknown): Partial<ApiErrorResponse> {
  const response = isAxiosError<ApiErrorResponse>(error) ? error.response?.data : undefined;

  return { error: response?.error, fields: response?.fields };
}

export function setFormErrors<Fields extends FieldValues>(
  setError: UseFormSetError<Fields>,
  error: unknown,
) {
  const { fields = {} } = getApiError(error);

  Object.entries(fields).forEach(([field, message], index) => {
    setError(
      field as FieldPath<Fields>,
      { type: SERVER_ERROR, message },
      { shouldFocus: index === 0 },
    );
  });
}

export function getFieldError(error: FieldError | undefined, validationMessage: string) {
  if (!error) return undefined;

  return error.type === SERVER_ERROR ? error.message : validationMessage;
}

export function useApiErrorToast() {
  const t = useTranslations('api');
  const toast = useToast();
  const queryClient = useQueryClient();

  const showError = useEffectEvent((error: unknown) => {
    toast.error(getApiError(error).error ?? t('unreachable'));
  });

  useEffect(
    () =>
      queryClient.getMutationCache().subscribe((event) => {
        if (event.type === 'updated' && event.action.type === 'error') {
          showError(event.action.error);
        }
      }),
    [queryClient],
  );
}
