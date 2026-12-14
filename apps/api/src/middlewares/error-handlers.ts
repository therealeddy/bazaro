import type { ErrorRequestHandler } from 'express';

import { AppError, ValidationError } from '../errors';
import { Prisma } from '../generated/prisma/client';
import { isMessageKey, type Translator } from '../i18n';

const UNIQUE_CONSTRAINT_VIOLATION = 'P2002';
const MALFORMED_JSON = 'entity.parse.failed';

function isMalformedJson(error: unknown) {
  return error instanceof SyntaxError && 'type' in error && error.type === MALFORMED_JSON;
}

function isInvalidBody(error: unknown) {
  return isMalformedJson(error) || (error instanceof ValidationError && error.isBodyInvalid);
}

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

const handleInvalidBodyError: ErrorRequestHandler = (error, _req, res, next) => {
  if (!isInvalidBody(error)) {
    next(error);
    return;
  }

  res.status(400).json({ error: res.locals.t('errors.invalidBody') });
};

const handleAppError: ErrorRequestHandler = (error, _req, res, next) => {
  if (!(error instanceof AppError)) {
    next(error);
    return;
  }

  const message = res.locals.t(error.messageKey);

  res.status(error.statusCode).json({
    error: message,
    ...(error.field && { fields: { [error.field]: message } }),
  });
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
  handleInvalidBodyError,
  handleAppError,
  handleValidationError,
  handleUniqueConstraintError,
];

export const handleUnexpectedError: ErrorRequestHandler = (_error, _req, res, _next) => {
  res.status(500).json({ error: res.locals.t('errors.internal') });
};
