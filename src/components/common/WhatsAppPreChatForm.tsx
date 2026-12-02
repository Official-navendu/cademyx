'use client';

import React, { useState, useRef, useId } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, RotateCcw } from 'lucide-react';
import { programs } from '@/data/programs';
import { CONTACT_INFO } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface WhatsAppPreChatValues {
  fullName: string;
  email: string;
  phone: string;
  program: string;
  message: string;
}

type FieldKey = keyof WhatsAppPreChatValues;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Formats and URL-encodes the prefilled WhatsApp message using official wa.me format.
 */
export function buildWhatsAppChatUrl(values: WhatsAppPreChatValues): string {
  const digits = CONTACT_INFO.whatsappRaw.replace(/\D/g, '');
  const selectedProgram = values.program
    ? programs.find((p) => p.slug === values.program)?.title || values.program
    : 'General Academic Guidance';

  const messageLines = [
    'Hello CademyX Team,',
    '',
    `My name is ${values.fullName.trim()}.`,
    '',
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim() || 'Not provided'}`,
    `Program of Interest: ${selectedProgram}`,
    '',
    'My Query:',
    values.message.trim(),
    '',
    'I would like to know more about your academic guidance services.',
    '',
    'Thank you.',
  ];

  return `https://wa.me/${digits}?text=${encodeURIComponent(messageLines.join('\n'))}`;
}

function validatePreChatField(field: FieldKey, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === 'fullName') {
    if (!trimmed) return 'Please enter your full name.';
    if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
  }
  if (field === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!EMAIL_REGEX.test(trimmed)) return 'Enter an email address like you@example.com.';
  }
  if (field === 'phone' && trimmed) {
    const digitCount = trimmed.replace(/\D/g, '').length;
    if (digitCount < 7 || digitCount > 15) {
      return 'Enter a valid phone number or leave this field blank.';
    }
  }
  if (field === 'message') {
    if (!trimmed) return 'Please enter your question or query.';
    if (trimmed.length < 5) return 'Please provide a brief description of your query.';
  }
  return undefined;
}

export interface WhatsAppPreChatFormProps {
  headingId: string;
}

export const WhatsAppPreChatForm: React.FC<WhatsAppPreChatFormProps> = ({ headingId }) => {
  const formUid = useId();
  const [values, setValues] = useState<WhatsAppPreChatValues>({
    fullName: '',
    email: '',
    phone: '',
    program: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [launchedUrl, setLaunchedUrl] = useState<string | null>(null);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = (field: FieldKey, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      const nextErr = validatePreChatField(field, nextValue);
      setErrors((prev) => {
        const updated = { ...prev };
        if (nextErr) updated[field] = nextErr;
        else delete updated[field];
        return updated;
      });
    }
  };

  const handleBlur = (field: FieldKey) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validatePreChatField(field, values[field]);
    setErrors((prev) => {
      const updated = { ...prev };
      if (err) updated[field] = err;
      else delete updated[field];
      return updated;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: Partial<Record<FieldKey, string>> = {};
    (['fullName', 'email', 'phone', 'message'] as FieldKey[]).forEach((field) => {
      const err = validatePreChatField(field, values[field]);
      if (err) nextErrors[field] = err;
    });

    setTouched({ fullName: true, email: true, phone: true, message: true });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.fullName) fullNameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    const whatsappUrl = buildWhatsAppChatUrl(values);
    setLaunchedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  if (launchedUrl) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="space-y-3 py-1"
      >
        <div className="p-3.5 rounded-xl bg-[#F3F5FF] border border-[#DCE3FF] space-y-2">
          <div className="flex items-center gap-2 text-[#101F70]">
            <CheckCircle2 className="w-4 h-4 text-[#182A9A] shrink-0" aria-hidden="true" />
            <h4 className="text-xs font-extrabold">WhatsApp Chat Prepared</h4>
          </div>
          <p className="text-xs text-[#26345C] leading-relaxed">
            WhatsApp has been opened with your prefilled message to{' '}
            <strong className="text-[#101F70]">{CONTACT_INFO.whatsappDisplay}</strong>.
            Please review and tap <strong>Send</strong> inside WhatsApp to deliver your query.
          </p>
        </div>

        <a
          href={launchedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#182A9A] to-[#101F70] hover:brightness-110 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
        >
          <span>Open WhatsApp Chat</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setLaunchedUrl(null)}
          className="w-full min-h-[38px] px-3 py-2 rounded-xl bg-white hover:bg-[#F3F5FF] border border-[#DCE3FF] text-[#101F70] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Edit Pre-Chat Details</span>
        </button>
      </div>
    );
  }

  const inputBaseClass =
    'w-full rounded-lg border bg-white px-2.5 py-1.5 text-sm text-[#101F70] placeholder:text-[#6573A8]/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#182A9A]';

  return (
    <form onSubmit={handleSubmit} noValidate aria-labelledby={headingId} className="space-y-2.5">
      {/* Full Name (Required) */}
      <div>
        <label
          htmlFor={`${formUid}-fullName`}
          className="block text-[11px] font-bold text-[#101F70] mb-0.5"
        >
          Full Name <span className="text-[#182A9A]" aria-hidden="true">*</span>
        </label>
        <input
          ref={fullNameRef}
          id={`${formUid}-fullName`}
          name="fullName"
          type="text"
          required
          autoComplete="name"
          enterKeyHint="next"
          placeholder="Your full name"
          value={values.fullName}
          onChange={(e) => handleChange('fullName', e.target.value)}
          onBlur={() => handleBlur('fullName')}
          aria-invalid={touched.fullName && Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? `${formUid}-fullName-err` : undefined}
          className={cn(
            inputBaseClass,
            errors.fullName ? 'border-red-600 bg-red-50/40' : 'border-[#DCE3FF] focus:border-[#182A9A]'
          )}
        />
        {errors.fullName && (
          <p
            id={`${formUid}-fullName-err`}
            className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-red-700"
          >
            <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{errors.fullName}</span>
          </p>
        )}
      </div>

      {/* Email Address (Required) */}
      <div>
        <label
          htmlFor={`${formUid}-email`}
          className="block text-[11px] font-bold text-[#101F70] mb-0.5"
        >
          Email Address <span className="text-[#182A9A]" aria-hidden="true">*</span>
        </label>
        <input
          ref={emailRef}
          id={`${formUid}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="next"
          placeholder="you@example.com"
          value={values.email}
          onChange={(e) => handleChange('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          aria-invalid={touched.email && Boolean(errors.email)}
          aria-describedby={errors.email ? `${formUid}-email-err` : undefined}
          className={cn(
            inputBaseClass,
            errors.email ? 'border-red-600 bg-red-50/40' : 'border-[#DCE3FF] focus:border-[#182A9A]'
          )}
        />
        {errors.email && (
          <p
            id={`${formUid}-email-err`}
            className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-red-700"
          >
            <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      {/* Phone / WhatsApp Number (Optional) */}
      <div>
        <label
          htmlFor={`${formUid}-phone`}
          className="block text-[11px] font-bold text-[#101F70] mb-0.5"
        >
          Phone / WhatsApp Number{' '}
          <span className="font-normal text-[#6573A8]">(Optional)</span>
        </label>
        <input
          ref={phoneRef}
          id={`${formUid}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          enterKeyHint="next"
          placeholder="+91 98XXXXXXXX"
          value={values.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
          onBlur={() => handleBlur('phone')}
          aria-invalid={touched.phone && Boolean(errors.phone)}
          aria-describedby={errors.phone ? `${formUid}-phone-err` : undefined}
          className={cn(
            inputBaseClass,
            errors.phone ? 'border-red-600 bg-red-50/40' : 'border-[#DCE3FF] focus:border-[#182A9A]'
          )}
        />
        {errors.phone && (
          <p
            id={`${formUid}-phone-err`}
            className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-red-700"
          >
            <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{errors.phone}</span>
          </p>
        )}
      </div>

      {/* Program of Interest (Optional) */}
      <div>
        <label
          htmlFor={`${formUid}-program`}
          className="block text-[11px] font-bold text-[#101F70] mb-0.5"
        >
          Program of Interest{' '}
          <span className="font-normal text-[#6573A8]">(Optional)</span>
        </label>
        <select
          id={`${formUid}-program`}
          name="program"
          value={values.program}
          onChange={(e) => handleChange('program', e.target.value)}
          className={cn(inputBaseClass, 'border-[#DCE3FF] focus:border-[#182A9A]')}
        >
          <option value="">General Academic Guidance</option>
          {programs.map((program) => (
            <option key={program.slug} value={program.slug}>
              {program.title} ({program.category})
            </option>
          ))}
        </select>
      </div>

      {/* Message / Query (Required) */}
      <div>
        <label
          htmlFor={`${formUid}-message`}
          className="block text-[11px] font-bold text-[#101F70] mb-0.5"
        >
          Message / Query <span className="text-[#182A9A]" aria-hidden="true">*</span>
        </label>
        <textarea
          ref={messageRef}
          id={`${formUid}-message`}
          name="message"
          required
          rows={2}
          enterKeyHint="send"
          placeholder="Briefly share your academic question..."
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          aria-invalid={touched.message && Boolean(errors.message)}
          aria-describedby={errors.message ? `${formUid}-message-err` : undefined}
          className={cn(
            inputBaseClass,
            'resize-y min-h-[54px]',
            errors.message ? 'border-red-600 bg-red-50/40' : 'border-[#DCE3FF] focus:border-[#182A9A]'
          )}
        />
        {errors.message && (
          <p
            id={`${formUid}-message-err`}
            className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-red-700"
          >
            <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {/* Submit CTA */}
      <button
        type="submit"
        className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#182A9A] to-[#101F70] hover:brightness-110 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all active:scale-[0.98] cursor-pointer"
      >
        <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.031 0C5.396 0 0 5.397 0 12.034c0 2.12.553 4.188 1.606 6.012L.065 24l6.126-1.607a11.968 11.968 0 005.84 1.503h.005c6.635 0 12.032-5.397 12.032-12.034 0-3.214-1.252-6.236-3.525-8.51A11.956 11.956 0 0012.031 0zm0 22.025h-.004a9.98 9.98 0 01-5.093-1.392l-.365-.216-3.785.993 1.01-3.69-.238-.378a9.983 9.983 0 01-1.533-5.308c0-5.525 4.495-10.02 10.02-10.02 2.676 0 5.192 1.043 7.084 2.937a9.972 9.972 0 012.934 7.087c0 5.525-4.494 10.02-10.02 10.02z" />
        </svg>
        <span>Continue to WhatsApp</span>
      </button>

      <p className="text-[10px] text-[#6573A8] leading-snug text-center">
        Opens WhatsApp with your message prefilled. Tap Send in WhatsApp to deliver it.
      </p>
    </form>
  );
};
