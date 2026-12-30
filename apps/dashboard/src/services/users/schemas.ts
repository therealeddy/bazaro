import { z } from 'zod';

export const nameSchema = z.string().trim().min(2).max(100);

export const nicknameSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9_]{3,30}$/);

export const passwordRules = {
  length: /^.{8,128}$/s,
  uppercase: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /[0-9]/,
  special: /[^A-Za-z0-9\s]/,
};

export const passwordSchema = z
  .string()
  .regex(passwordRules.length)
  .regex(passwordRules.uppercase)
  .regex(passwordRules.lowercase)
  .regex(passwordRules.number)
  .regex(passwordRules.special);
