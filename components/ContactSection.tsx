'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  SERVICES,
  SITE_CONFIG,
} from '@/lib/site-data';
import type { ContactFormValues } from '@/components/AgencySiteClient';
import { useLanguage } from '@/components/LanguageProvider';

type ContactSectionProps = {
  values: ContactFormValues;
  resetSignal: number;
  onFieldChange: (field: keyof ContactFormValues, value: string) => void;
  onResetForm: () => void;
};

type SubmissionResult = {
  referenceId: string;
  message: string;
  whatsappUrl: string;
  forSignal: number;
  summary: {
    name: string;
    email: string;
    phone: string;
    businessName: string;
    service: string;
  };
};

export default function ContactSection({
  values,
  resetSignal,
  onFieldChange,
  onResetForm,
}: ContactSectionProps) {
  const { locale, t } = useLanguage();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState<SubmissionResult | null>(null);

  const submitted =
    submission && submission.forSignal === resetSignal ? submission : null;

  const directWhatsAppUrl = buildWhatsAppUrl({
    name: values.name || undefined,
    businessName: values.businessName || undefined,
    service: values.service || undefined,
    details: values.details || undefined,
  });

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    onFieldChange(field, value);
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (generalError) setGeneralError('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setGeneralError('');
    setFieldErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setGeneralError(
          data.error || 'Unable to submit your message right now. Please try again.'
        );
        return;
      }

      setSubmission({
        ...(data as Omit<SubmissionResult, 'forSignal'>),
        forSignal: resetSignal,
      });
      onResetForm();
    } catch {
      setGeneralError(
        'A network error occurred. Please check your connection or message us directly on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F5F7FA] py-24 lg:py-32"
    >
      {/* Subtle light blue architectural accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] bottom-[-12%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(219,234,254,0.8)_0%,rgba(219,234,254,0.2)_50%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Section Header */}
        <div className="mx-auto mb-14 max-w-2xl border-b border-[#E5E7EB] pb-10 text-center">
          <p className="mb-3 font-mono text-xs tabular-nums text-[#2563EB]">
            {t.contact.eyebrow}
          </p>
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.032em] text-[#111827]">
            {t.contact.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.7] text-[#475569]">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Contact & WhatsApp Direct Panel */}
          <div className="lg:col-span-5">
            <div className="space-y-5">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="group flex items-center gap-4 text-sm text-[#111827] transition-colors hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E5E7EB] bg-white text-[#2563EB] transition-colors group-hover:border-[#2563EB]/30 group-hover:bg-[#DBEAFE]/50">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-[#475569]">{t.contact.emailLabel}</p>
                  <p className="font-medium">{SITE_CONFIG.email}</p>
                </div>
              </a>

              <a
                href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                className="group flex items-center gap-4 text-sm text-[#111827] transition-colors hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E5E7EB] bg-white text-[#2563EB] transition-colors group-hover:border-[#2563EB]/30 group-hover:bg-[#DBEAFE]/50">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-[#475569]">{t.contact.phoneLabel}</p>
                  <p className="font-medium tabular-nums">
                    {SITE_CONFIG.whatsappFormatted}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-sm text-[#111827]">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E5E7EB] bg-white text-[#2563EB]">
                  <Globe className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-[#475569]">{t.contact.websiteLabel}</p>
                  <p className="font-medium">{SITE_CONFIG.website}</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Integration Card */}
            <div className="mt-9 rounded-3xl border border-[#E5E7EB] bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#DBEAFE] text-[#2563EB]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#111827]">
                    {t.contact.quickChatTitle}
                  </h3>
                  <p className="mt-1 text-sm leading-[1.6] text-[#64748B]">
                    {t.contact.quickChatDesc}
                  </p>
                </div>
              </div>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full liquid-glass-btn-secondary px-5 py-2.5 text-sm font-medium text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                {locale === 'hinglish'
                  ? t.contact.whatsappCta
                  : SITE_CONFIG.whatsappDisplay}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-[#E5E7EB] bg-white p-7 shadow-[0_24px_60px_-32px_rgba(17,24,39,0.12)] sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="py-4"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DBEAFE] text-[#2563EB]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>

                  <p className="mt-6 font-mono text-xs tabular-nums text-[#2563EB]">
                    {t.contact.refLabel} {submitted.referenceId}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
                    {t.contact.receivedTitle}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-[1.7] text-[#64748B] sm:text-[15px]">
                    {submitted.message}
                  </p>

                  <dl className="mt-7 grid gap-4 border-y border-[#E5E7EB] py-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#64748B]">{t.contact.dtName}</dt>
                      <dd className="mt-0.5 font-medium text-[#111827]">
                        {submitted.summary.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">{t.contact.dtEmail}</dt>
                      <dd className="mt-0.5 font-medium text-[#111827]">
                        {submitted.summary.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">{t.contact.dtBusiness}</dt>
                      <dd className="mt-0.5 font-medium text-[#111827]">
                        {submitted.summary.businessName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">{t.contact.dtFocus}</dt>
                      <dd className="mt-0.5 font-medium text-[#111827]">
                        {submitted.summary.service}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={submitted.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full liquid-glass-btn-primary px-6 py-3 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t.contact.sendBriefWhatsApp}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmission(null)}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full liquid-glass-btn-secondary px-6 py-3 text-sm font-medium text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      {t.contact.sendAnother}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#111827]"
                      >
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder={t.contact.namePlaceholder}
                        aria-invalid={Boolean(fieldErrors.name)}
                        className={`mt-2 block min-h-[46px] w-full rounded-xl border bg-[#F5F7FA]/60 px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#64748B] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                          fieldErrors.name
                            ? 'border-red-500'
                            : 'border-[#E5E7EB] focus:border-[#2563EB]'
                        }`}
                      />
                      {fieldErrors.name && (
                        <p className="mt-1.5 text-xs text-red-600">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-[#111827]"
                      >
                        {t.contact.phoneFieldLabel}
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder={t.contact.phonePlaceholder}
                        aria-invalid={Boolean(fieldErrors.phone)}
                        className={`mt-2 block min-h-[46px] w-full rounded-xl border bg-[#F5F7FA]/60 px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#64748B] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                          fieldErrors.phone
                            ? 'border-red-500'
                            : 'border-[#E5E7EB] focus:border-[#2563EB]'
                        }`}
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1.5 text-xs text-red-600">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#111827]"
                      >
                        {t.contact.emailFieldLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder={t.contact.emailPlaceholder}
                        aria-invalid={Boolean(fieldErrors.email)}
                        className={`mt-2 block min-h-[46px] w-full rounded-xl border bg-[#F5F7FA]/60 px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#64748B] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                          fieldErrors.email
                            ? 'border-red-500'
                            : 'border-[#E5E7EB] focus:border-[#2563EB]'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs text-red-600">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-business"
                        className="block text-xs font-medium text-[#111827]"
                      >
                        {t.contact.businessLabel}
                      </label>
                      <input
                        id="contact-business"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        value={values.businessName}
                        onChange={(e) =>
                          handleChange('businessName', e.target.value)
                        }
                        placeholder={t.contact.businessPlaceholder}
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#E5E7EB] bg-[#F5F7FA]/60 px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#64748B] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-[#111827]"
                    >
                      {t.contact.serviceLabel}
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={values.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#E5E7EB] bg-[#F5F7FA]/60 px-4 py-2.5 text-sm text-[#111827] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25"
                    >
                      <option value="">{t.contact.servicePlaceholder}</option>
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {t.services.items[service.id as keyof typeof t.services.items]?.title ?? service.title}
                        </option>
                      ))}
                      <option value="Multiple Services">
                        {t.contact.multipleServices}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-xs font-medium text-[#111827]"
                    >
                      {t.contact.detailsLabel}
                    </label>
                    <textarea
                      id="contact-details"
                      name="details"
                      rows={4}
                      required
                      value={values.details}
                      onChange={(e) => handleChange('details', e.target.value)}
                      placeholder={t.contact.detailsPlaceholder}
                      aria-invalid={Boolean(fieldErrors.details)}
                      className={`mt-2 block w-full resize-y rounded-xl border bg-[#F5F7FA]/60 px-4 py-3 text-sm leading-[1.6] text-[#111827] placeholder:text-[#64748B] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                        fieldErrors.details
                          ? 'border-red-500'
                          : 'border-[#E5E7EB] focus:border-[#2563EB]'
                      }`}
                    />
                    {fieldErrors.details && (
                      <p className="mt-1.5 text-xs text-red-600">
                        {fieldErrors.details}
                      </p>
                    )}
                  </div>

                  {generalError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
                    >
                      {generalError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full liquid-glass-btn-primary px-8 py-3 text-sm font-medium text-white whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                    >
                      <Send className="h-4 w-4" />
                      {submitting ? t.contact.submittingCta : t.contact.submitCta}
                    </button>

                    <p className="text-xs text-[#64748B]">
                      {t.contact.requiredNote}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
