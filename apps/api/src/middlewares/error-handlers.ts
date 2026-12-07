import type { ErrorRequestHandler } from 'express';

import { AppError, ValidationError } from '../errors';
import { Prisma } from '../generated/prisma/client';
import { isMessageKey, type Translator } from '../i18n';

const UNIQUE_CONSTRAINT_VIOLATION = 'P2002';

function isUniqueConstraintViolation(error: unknown) {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === UNIQUE_CONSTRAINT_VIOLATION
  );
}

function translateInvalidFields(error: ValidationError, t: Translator) {
  const fields: Record<string, string> = {};

  for (const { field, messageKey } of error.invalidFields) {
    if (isMessageKey(t, messageKey)) {
      fields[field] = t(messageKey);
    }
  }

  return fields;
}

const handleAppError: ErrorRequestHandler = (error, _req, res, next) => {
  if (!(error instanceof AppError)) {
    next(error);
    return;
  }

  res.status(error.statusCode).json({ error: res.locals.t(error.messageKey) });
};

const handleValidationError: ErrorRequestHandler = (error, _req, res, next) => {
  if (!(error instanceof ValidationError)) {
    next(error);
    return;
  }

  const { t } = res.locals;

  res.status(400).json({
    error: t('errors.invalidFields'),
    fields: translateInvalidFields(error, t),
  });
};

const handleUniqueConstraintError: ErrorRequestHandler = (error, _req, res, next) => {
  if (!isUniqueConstraintViolation(error)) {
    next(error);
    return;
  }

  res.status(409).json({ error: res.locals.t('errors.alreadyInUse') });
};

export const handleKnownErrors = [
  handleAppError,
  handleValidationError,
  handleUniqueConstraintError,
];

export const handleUnexpectedError: ErrorRequestHandler = (_error, _req, res, _next) => {
  res.status(500).json({ error: res.locals.t('errors.internal') });
};
