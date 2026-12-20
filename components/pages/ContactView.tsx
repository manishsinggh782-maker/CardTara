'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Copy, CheckCircle2, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';
import { CONTACT_COPY } from '@/lib/i18n/pageCopy';
import { useCardTara } from '@/components/providers/CardTaraProvider';

const SUBJECT_CATEGORIES = [
  'Feedback',
  'Bug Report',
  'Feature Request',
  'Business Inquiry',
  'Privacy Inquiry',
] as const;

export function ContactView({ lang = 'en' }: { lang?: Language }) {
  const { copyText } = useCardTara();
  const t = UI_TRANSLATIONS[lang];
  const copy = CONTACT_COPY[lang] ?? CONTACT_COPY.en;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<string>('Feedback');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [validatedDraft, setValidatedDraft] = useState<string | null>(null);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!subject.trim() || subject.trim().length < 3) {
      next.subject = 'Please enter a brief subject.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const formatted = `Category: ${category}\nFrom: ${name.trim()} (${email.trim()})\nSubject: ${subject.trim()}\n\n${message.trim()}`;
    setValidatedDraft(formatted);
  };

  const mailtoUrl = validatedDraft
    ? `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
        `[${category}] ${subject.trim()}`
      )}&body=${encodeURIComponent(validatedDraft)}`
    : `mailto:${SITE_CONFIG.contactEmail}`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <header className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          {copy.h1}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
          {copy.subtitle}
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <label htmlFor="c-category" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                {copy.inquiryLabel}
              </label>
              <select
                id="c-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              >
                {SUBJECT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                  {copy.nameLabel}
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                />
                {errors.name && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="c-email" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                  {copy.emailLabel}
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                />
                {errors.email && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="c-subject" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                {copy.subjectLabel}
              </label>
              <input
                id="c-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              />
              {errors.subject && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="c-message" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                {copy.messageLabel}
              </label>
              <textarea
                id="c-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              />
              {errors.message && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              {copy.submitLabel}
            </button>

            {validatedDraft && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="h-4 w-4" />
                  Message formatted and validated locally
                </div>
                <p className="mt-1.5 leading-relaxed">
                  CardTara operates without a server-side mail relay. Send your prepared message using your default email app or copy it to your clipboard below.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={mailtoUrl}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-700 px-3 font-semibold text-white hover:bg-emerald-800"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      void copyText(validatedDraft, {
                        id: 'contact-draft',
                        label: 'Contact Message Draft',
                        category: 'Contact',
                        route: '/contact',
                      })
                    }
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 font-semibold text-emerald-900 dark:border-emerald-800 dark:bg-zinc-900 dark:text-emerald-200"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {t.common.copy}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
              {copy.directEmailTitle}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {SITE_CONFIG.domain}
            </p>
            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
              <span className="truncate font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
                {SITE_CONFIG.contactEmail}
              </span>
              <button
                type="button"
                onClick={() =>
                  void copyText(SITE_CONFIG.contactEmail, {
                    id: 'owner-email',
                    label: 'Contact Email',
                    category: 'Contact',
                    route: '/contact',
                  })
                }
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-zinc-950 px-2.5 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
              >
                <Copy className="h-3 w-3" />
                {t.common.copy}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
              {copy.topicsTitle}
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-zinc-600 dark:text-zinc-300">
              <li>• General feedback &amp; usability suggestions</li>
              <li>• Broken symbol rendering or browser bug reports</li>
              <li>• New Unicode collection, worksheet, &amp; tool requests</li>
              <li>• Business &amp; editorial inquiries</li>
              <li>
                • Privacy &amp; compliance:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.privacyEmail}`}
                  className="font-mono text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {SITE_CONFIG.privacyEmail}
                </a>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-3 border-t border-zinc-100 pt-3 text-xs font-semibold text-indigo-600 dark:border-zinc-800 dark:text-indigo-400">
              <Link href={getLocalizedHref(lang, 'faq', lang !== 'en')} className="hover:underline">
                {t.footer.faq}
              </Link>
              <Link href={getLocalizedHref(lang, 'privacy-policy', lang !== 'en')} className="hover:underline">
                {t.footer.privacy}
              </Link>
              <Link href={getLocalizedHref(lang, 'terms', lang !== 'en')} className="hover:underline">
                {t.footer.terms}
              </Link>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-xs leading-relaxed text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Frontend-only form: submitting validates fields locally and prepares a draft for your email client without sending data to a third-party backend.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
