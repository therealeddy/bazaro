import type { FieldError, FieldPath, FieldValues, UseFormSetError } from 'react-hook-form';

import type { ApiError } from './errors';

const SERVER_ERROR = 'server';

export function setFormErrors<Fields extends FieldValues>(
  setError: UseFormSetError<Fields>,
  { message, fields }: ApiError,
  fallbackMessage: string,
) {
  const invalidFields = Object.entries(fields);

  if (invalidFields.length === 0) {
    setError('root', { message: message ?? fallbackMessage });
    return;
  }

  invalidFields.forEach(([field, fieldMessage], index) => {
    setError(
      field as FieldPath<Fields>,
      { type: SERVER_ERROR, message: fieldMessage },
      { shouldFocus: index === 0 },
    );
  });
}

export function getFieldError(error: FieldError | undefined, validationMessage: string) {
  if (!error) return undefined;

  return error.type === SERVER_ERROR ? error.message : validationMessage;
}
