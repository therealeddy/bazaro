import type { ErrorMessageKey } from '../i18n';

export class AppError extends Error {
  constructor(
    readonly statusCode: number,
    readonly messageKey: ErrorMessageKey,
  ) {
    super(messageKey);
    this.name = 'AppError';
  }
}
