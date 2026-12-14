import type { MessageKey } from '../i18n';

export class AppError extends Error {
  constructor(
    readonly statusCode: number,
    readonly messageKey: MessageKey,
    readonly field?: string,
  ) {
    super(messageKey);
    this.name = 'AppError';
  }
}
