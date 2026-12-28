'use client';

import { useRef, useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  complexityOptions,
  contactSchema,
  preferredContactOptions,
  toFieldErrors,
  type ContactErrorKey,
  type ContactField,
  type ContactFieldErrors,
} from '@/lib/contact-schema';
import { cn } from '@/lib/utils';
import { Icon } from '@/components/ui/Icon';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const fieldOrder: ContactField[] = ['name', 'email', 'phone', 'preferredContact', 'services', 'complexity', 'message'];
const knownErrors = new Set<string>([
  'nameRequired',
  'emailInvalid',
  'phoneInvalid',
  'preferredRequired',
  'phoneRequiredForPhone',
  'servicesRequired',
  'complexityRequired',
  'messageRequired',
  'messageTooLong',
  'messageSensitive',
]);

const inputClass =
  'mt-2 block w-full rounded-sm border border-navy-900/25 bg-ivory-50 px-4 py-3 text-base text-navy-900 placeholder:text-muted/70 transition-colors hover:border-navy-900/50 focus:border-navy-900 aria-[invalid=true]:border-red-700';
const labelClass = 'block text-sm font-medium text-navy-900';
const errorClass = 'mt-2 flex items-start gap-2 text-sm text-red-800';

export function ContactForm({ services }: { services: { slug: string; title: string }[] }) {
  const t = useTranslations('contact');
  const locale = useLocale();
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const errorText = (key?: ContactErrorKey) => (key && knownErrors.has(key) ? t(`errors.${key}`) : undefined);

  function focusFirstError(errs: ContactFieldErrors) {
    const first = fieldOrder.find((f) => errs[f]);
    if (!first || !formRef.current) return;
    const el = formRef.current.querySelector<HTMLElement>(`[name="${first}"]`);
    el?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);
    const str = (k: string) => (typeof fd.get(k) === 'string' ? (fd.get(k) as string) : '');

    const data = {
      name: str('name'),
      email: str('email'),
      phone: str('phone'),
      preferredContact: str('preferredContact'),
      services: fd.getAll('services').filter((v): v is string => typeof v === 'string'),
      complexity: str('complexity'),
      message: str('message'),
      locale,
    };

    // Client-side validation (the server validates again).
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const errs = toFieldErrors(parsed.error);
      setErrors(errs);
      setStatus('idle');
      focusFirstError(errs);
      return;
    }

    setErrors({});
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...parsed.data, website: str('website') }),
      });
      if (res.ok) {
        form.reset();
        setStatus('success');
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      const body = (await res.json().catch(() => null)) as { fieldErrors?: ContactFieldErrors } | null;
      if (body?.fieldErrors && Object.keys(body.fieldErrors).length > 0) {
        setErrors(body.fieldErrors);
        setStatus('idle');
        focusFirstError(body.fieldErrors);
        return;
      }
      setStatus('error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="border border-bronze-500/50 bg-ivory-50 p-10">
        <Icon name="check" className="size-10 text-bronze-700" strokeWidth={1.5} />
        <h2 ref={successRef} tabIndex={-1} className="mt-6 text-3xl focus:outline-none">
          {t('form.successTitle')}
        </h2>
        <p className="mt-4 leading-relaxed text-muted">{t('form.successBody')}</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-8 text-sm font-medium text-navy-900 underline decoration-bronze-500/60 underline-offset-[6px] hover:decoration-navy-900"
        >
          {t('form.sendAnother')}
        </button>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;
  const describedBy = (field: ContactField, hintId?: string) =>
    [hintId, errors[field] ? `${field}-error` : undefined].filter(Boolean).join(' ') || undefined;

  const fieldError = (field: ContactField) =>
    errors[field] ? (
      <p id={`${field}-error`} className={errorClass}>
        <span aria-hidden="true">—</span>
        {errorText(errors[field])}
      </p>
    ) : null;

  const requiredMark = (
    <span className="text-bronze-700" aria-hidden="true">
      {' '}
      *
    </span>
  );

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} aria-describedby="sensitive-note" className="relative space-y-7">
      {hasErrors && (
        <div role="alert" className="border-l-2 border-red-700 bg-red-50 px-5 py-4 text-sm text-red-900">
          {t('form.errorSummary')}
        </div>
      )}

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            {t('form.name')}
            {requiredMark}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            className={inputClass}
          />
          {fieldError('name')}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            {t('form.email')}
            {requiredMark}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={200}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
            className={inputClass}
          />
          {fieldError('email')}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClass}>
            {t('form.phone')} <span className="font-normal text-muted">({t('form.optional')})</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={30}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy('phone')}
            className={inputClass}
          />
          {fieldError('phone')}
        </div>

        <fieldset aria-describedby={describedBy('preferredContact')}>
          <legend className={labelClass}>
            {t('form.preferredContact')}
            {requiredMark}
          </legend>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
            {preferredContactOptions.map((opt, i) => (
              <label key={opt} className="inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm text-navy-900">
                <input
                  type="radio"
                  name="preferredContact"
                  value={opt}
                  defaultChecked={i === 0}
                  className="size-4 accent-navy-900"
                />
                {t(`form.preferredOptions.${opt}`)}
              </label>
            ))}
          </div>
          {fieldError('preferredContact')}
        </fieldset>
      </div>

      <fieldset aria-describedby={describedBy('services', 'services-hint')}>
        <legend className={labelClass}>
          {t('form.services')}
          {requiredMark}
        </legend>
        <p id="services-hint" className="mt-1 text-sm text-muted">
          {t('form.servicesHint')}
        </p>
        <div className="mt-4 grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {services.map((s) => (
            <label key={s.slug} className="flex min-h-11 cursor-pointer items-start gap-3 py-1.5 text-sm leading-snug text-navy-900">
              <input
                type="checkbox"
                name="services"
                value={s.slug}
                aria-invalid={!!errors.services}
                className="mt-0.5 size-4 shrink-0 accent-navy-900"
              />
              {s.title}
            </label>
          ))}
        </div>
        {fieldError('services')}
      </fieldset>

      <div>
        <label htmlFor="complexity" className={labelClass}>
          {t('form.complexity')}
          {requiredMark}
        </label>
        <select
          id="complexity"
          name="complexity"
          required
          defaultValue=""
          aria-invalid={!!errors.complexity}
          aria-describedby={describedBy('complexity')}
          className={cn(inputClass, 'appearance-auto')}
        >
          <option value="" disabled>
            {t('form.complexityPlaceholder')}
          </option>
          {complexityOptions.map((opt) => (
            <option key={opt} value={opt}>
              {t(`form.complexityOptions.${opt}`)}
            </option>
          ))}
        </select>
        {fieldError('complexity')}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          {t('form.message')}
          {requiredMark}
        </label>
        <p id="message-hint" className="mt-1 text-sm text-muted">
          {t('form.messageHint')}
        </p>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          maxLength={2000}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy('message', 'message-hint')}
          className={inputClass}
        />
        {fieldError('message')}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="website">{t('form.honeypot')}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' && (
        <div role="alert" className="border-l-2 border-red-700 bg-red-50 px-5 py-4 text-sm text-red-900">
          <p className="font-medium">{t('form.errorTitle')}</p>
          <p className="mt-1">{t('form.errorBody')}</p>
        </div>
      )}

      <div className="flex flex-col gap-6 border-t border-navy-900/10 pt-7">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-sm bg-navy-900 px-8 py-3 text-sm font-medium tracking-wide text-ivory-50 transition-colors duration-300 hover:bg-navy-700 disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'submitting' ? t('form.submitting') : t('form.submit')}
        </button>
        {/* Required notice: we never collect sensitive financial data through the website. */}
        <p id="sensitive-note" className="flex gap-3 bg-ivory-200 p-5 text-sm leading-relaxed text-navy-900">
          <Icon name="lock" className="mt-0.5 size-5 text-bronze-700" />
          <span>{t('form.sensitiveNote')}</span>
        </p>
      </div>
    </form>
  );
}
