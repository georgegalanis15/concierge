import { z } from 'zod';
import { serviceSlugs } from '@/content/types';

/**
 * Shared validation for the consultation form — used in the browser and in /api/contact.
 * Error messages are translation keys under `contact.errors` in /messages/*.json.
 */

export const preferredContactOptions = ['email', 'phone', 'either'] as const;
export const complexityOptions = ['straightforward', 'moderate', 'complex', 'highlyComplex'] as const;

export type ContactErrorKey =
  | 'nameRequired'
  | 'emailInvalid'
  | 'phoneInvalid'
  | 'preferredRequired'
  | 'phoneRequiredForPhone'
  | 'servicesRequired'
  | 'complexityRequired'
  | 'messageRequired'
  | 'messageTooLong'
  | 'messageSensitive';

const err = (key: ContactErrorKey) => ({ error: key });

function isValidPhone(value: string): boolean {
  if (!/^[+()\d\s.-]{7,25}$/.test(value)) return false;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

/**
 * Best-effort guard against people pasting sensitive numbers into the message:
 * SSN-like patterns, card-like groups, or long unbroken digit runs (account numbers).
 */
export function containsSensitiveNumbers(text: string): boolean {
  const ssn = /\b\d{3}[-\s]\d{2}[-\s]\d{4}\b|\b\d{9}\b/;
  const card = /\b(?:\d{4}[-\s]){3}\d{1,7}\b/;
  const longRun = /\d{11,}/;
  return ssn.test(text) || card.test(text) || longRun.test(text);
}

export const contactSchema = z
  .object({
    name: z.string(err('nameRequired')).trim().min(2, err('nameRequired')).max(120, err('nameRequired')),
    email: z.string(err('emailInvalid')).trim().max(200, err('emailInvalid')).pipe(z.email(err('emailInvalid'))),
    phone: z
      .string(err('phoneInvalid'))
      .trim()
      .max(30, err('phoneInvalid'))
      .refine((v) => v === '' || isValidPhone(v), err('phoneInvalid')),
    preferredContact: z.enum(preferredContactOptions, err('preferredRequired')),
    services: z
      .array(z.enum(serviceSlugs, err('servicesRequired')), err('servicesRequired'))
      .min(1, err('servicesRequired'))
      .max(serviceSlugs.length, err('servicesRequired')),
    complexity: z.enum(complexityOptions, err('complexityRequired')),
    message: z
      .string(err('messageRequired'))
      .trim()
      .min(10, err('messageRequired'))
      .max(2000, err('messageTooLong'))
      .refine((v) => !containsSensitiveNumbers(v), err('messageSensitive')),
    locale: z.enum(['en', 'es']).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.preferredContact === 'phone' && data.phone === '') {
      ctx.addIssue({ code: 'custom', path: ['phone'], message: 'phoneRequiredForPhone' });
    }
  });

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = Exclude<keyof ContactInput, 'locale'>;
export type ContactFieldErrors = Partial<Record<ContactField, ContactErrorKey>>;

/** First error per field, as translation keys. */
export function toFieldErrors(error: z.ZodError): ContactFieldErrors {
  const out: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as ContactField | undefined;
    if (field && !out[field]) out[field] = issue.message as ContactErrorKey;
  }
  return out;
}
