import type { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';

import { AppError } from '../errors';
import { Prisma } from '../generated/prisma/client';
import { isValidationMessageKey, type Translator } from '../i18n';

const UNIQUE_CONSTRAINT_VIOLATION = 'P2002';

function getFieldErrors(error: ZodError, t: Translator) {
  const fields = error.issues.map((issue) => String(issue.path[0])).filter(isValidationMessageKey);

  return Object.fromEntries(fields.map((field) => [field, t(`validation.${field}`)]));
}

function isUniqueConstraintViolation(error: unknown) {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === UNIQUE_CONSTRAINT_VIOLATION
  );
}

export const handleKnownErrors: ErrorRequestHandler = (error, _req, res, next) => {
  const { t } = res.locals;

  if (error instanceof AppError) {
    res.status(error.statusCode).json({ error: t(`errors.${error.messageKey}`) });
    return;
  }

  if (error instanceof ZodError) {
    res.status(400).json({ error: t('errors.invalidFields'), fields: getFieldErrors(error, t) });
    return;
  }

  if (isUniqueConstraintViolation(error)) {
    res.status(409).json({ error: t('errors.alreadyInUse') });
    return;
  }

  next(error);
};

export const handleUnexpectedError: ErrorRequestHandler = (_error, _req, res, _next) => {
  res.status(500).json({ error: res.locals.t('errors.internal') });
};
