'use client';

import React, { useMemo, useState } from 'react';
import { Check, Code2, Copy, Download, Mail, RotateCcw } from 'lucide-react';
import { useCardTara } from '@/components/providers/CardTaraProvider';

type SignatureTemplate = 'minimal' | 'accent-bar' | 'executive' | 'compact';

const ACCENT_SWATCHES = ['#4f46e5', '#0f172a', '#0284c7', '#059669', '#dc2626', '#9333ea'];

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function EmailSignatureTool() {
  const { copyText } = useCardTara();

  const [template, setTemplate] = useState<SignatureTemplate>('accent-bar');
  const [fullName, setFullName] = useState('Jordan Taylor');
  const [role, setRole] = useState('Senior Account Director');
  const [company, setCompany] = useState('Northstar Digital');
  const [email, setEmail] = useState('jordan@northstardigital.com');
  const [phone, setPhone] = useState('+1 (212) 555-0148');
  const [website, setWebsite] = useState('northstardigital.com');
  const [location, setLocation] = useState('New York · London · Toronto');
  const [linkedin, setLinkedin] = useState('linkedin.com/in/jordantaylor');
  const [accentColor, setAccentColor] = useState('#4f46e5');
  const [richCopied, setRichCopied] = useState(false);

  const { htmlString, plainText } = useMemo(() => {
    const n = escapeHtml(fullName.trim() || 'Your Name');
    const r = escapeHtml(role.trim());
    const c = escapeHtml(company.trim());
    const em = escapeHtml(email.trim());
    const ph = escapeHtml(phone.trim());
    const webRaw = website.trim();
    const webHref = normalizeUrl(webRaw);
    const loc = escapeHtml(location.trim());
    const liRaw = linkedin.trim();
    const liHref = normalizeUrl(liRaw);

    const roleCompany = [r, c].filter(Boolean).join(' · ');
    const borderStyle =
      template === 'accent-bar' ? `border-left: 3px solid ${accentColor}; padding-left: 14px;` : '';
    const wrapperBorder =
      template === 'executive' ? `border-top: 2px solid ${accentColor}; padding-top: 12px;` : '';

    const html = `<table cellpadding="0" cellspacing="0" border="0" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #18181b; line-height: 1.45; font-size: 13px; ${wrapperBorder}">
  <tr>
    <td style="${borderStyle}">
      <div style="font-size: 16px; font-weight: 700; color: #09090b; margin-bottom: 2px;">${n}</div>
      ${roleCompany ? `<div style="font-size: 13px; font-weight: 600; color: ${accentColor}; margin-bottom: 8px;">${roleCompany}</div>` : ''}
      <div style="font-size: 12.5px; color: #3f3f46;">
        ${ph ? `<span>${ph}</span>` : ''}
        ${ph && em ? `<span style="color: #a1a1aa;"> &nbsp;|&nbsp; </span>` : ''}
        ${em ? `<a href="mailto:${em}" style="color: #18181b; text-decoration: none;">${em}</a>` : ''}
      </div>
      ${
        webHref || liHref
          ? `<div style="font-size: 12.5px; margin-top: 4px;">
        ${webHref ? `<a href="${escapeHtml(webHref)}" style="color: ${accentColor}; text-decoration: none; font-weight: 600;">${escapeHtml(webRaw)}</a>` : ''}
        ${webHref && liHref ? `<span style="color: #a1a1aa;"> &nbsp;·&nbsp; </span>` : ''}
        ${liHref ? `<a href="${escapeHtml(liHref)}" style="color: #3f3f46; text-decoration: none;">LinkedIn</a>` : ''}
      </div>`
          : ''
      }
      ${loc && template !== 'compact' ? `<div style="font-size: 11.5px; color: #71717a; margin-top: 5px;">${loc}</div>` : ''}
    </td>
  </tr>
</table>`;

    const plain = [
      fullName.trim(),
      [role.trim(), company.trim()].filter(Boolean).join(' · '),
      [phone.trim(), email.trim()].filter(Boolean).join(' | '),
      [website.trim(), linkedin.trim()].filter(Boolean).join(' | '),
      location.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    return { htmlString: html, plainText: plain };
  }, [template, fullName, role, company, email, phone, website, location, linkedin, accentColor]);

  const handleCopyRichSignature = async () => {
    try {
      if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
        const htmlBlob = new Blob([htmlString], { type: 'text/html' });
        const textBlob = new Blob([plainText], { type: 'text/plain' });
        await navigator.clipboard.write([
          new ClipboardItem({ 'text/html': htmlBlob, 'text/plain': textBlob }),
        ]);
        setRichCopied(true);
        window.setTimeout(() => setRichCopied(false), 2200);
        return;
      }
    } catch {
      // Fallback below
    }
    await copyText(plainText, {
      id: 'email-sig-plain',
      label: 'Email Signature',
      category: 'Email Signature Maker',
      route: '/email-signature-generator',
    });
    setRichCopied(true);
    window.setTimeout(() => setRichCopied(false), 2200);
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([htmlString], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'email-signature.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Form */}
      <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 lg:col-span-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
            Signature Details (Zero Watermark)
          </h2>
          <button
            type="button"
            onClick={() => {
              setFullName('Jordan Taylor');
              setRole('Senior Account Director');
              setCompany('Northstar Digital');
              setEmail('jordan@northstardigital.com');
              setPhone('+1 (212) 555-0148');
              setWebsite('northstardigital.com');
              setLocation('New York · London · Toronto');
              setLinkedin('linkedin.com/in/jordantaylor');
            }}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>

        {/* Layout Selector */}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Signature layout">
          {(
            [
              { id: 'accent-bar', label: 'Accent Bar' },
              { id: 'minimal', label: 'Minimal Clean' },
              { id: 'executive', label: 'Executive Top Rule' },
              { id: 'compact', label: 'Compact Reply' },
            ] as const
          ).map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setTemplate(tpl.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                template === tpl.id
                  ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              {tpl.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="sig-name" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Full Name
            </label>
            <input
              id="sig-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
          </div>
          <div>
            <label htmlFor="sig-role" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Job Title / Role
            </label>
            <input
              id="sig-role"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
          </div>
          <div>
            <label htmlFor="sig-company" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Company / Studio
            </label>
            <input
              id="sig-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
          </div>
          <div>
            <label htmlFor="sig-phone" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Phone Number
            </label>
            <input
              id="sig-phone"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
          </div>
          <div>
            <label htmlFor="sig-email" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Email Address
            </label>
            <input
              id="sig-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
          </div>
          <div>
            <label htmlFor="sig-web" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Website
            </label>
            <input
              id="sig-web"
              type="text"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
          </div>
          <div>
            <label htmlFor="sig-li" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              LinkedIn / Portfolio URL
            </label>
            <input
              id="sig-li"
              type="text"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
          </div>
          <div>
            <label htmlFor="sig-loc" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              City / Timezone / Pronouns
            </label>
            <input
              id="sig-loc"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
          </div>
        </div>

        {/* Accent Color Swatches */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Accent Color:</span>
          {ACCENT_SWATCHES.map((hex) => (
            <button
              key={hex}
              type="button"
              onClick={() => setAccentColor(hex)}
              aria-label={`Select accent color ${hex}`}
              className={`h-7 w-7 rounded-full border-2 transition-transform ${
                accentColor === hex ? 'scale-110 border-zinc-950 dark:border-white' : 'border-transparent'
              }`}
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      </div>

      {/* Right Live Email Client Preview & Copy Actions */}
      <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 lg:col-span-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            <Mail className="h-4 w-4 text-indigo-500" aria-hidden="true" />
            Gmail / Outlook / Apple Mail Preview
          </span>
        </div>

        {/* Crisp white email paper simulation so Gmail/Outlook rendering matches accurately */}
        <div className="rounded-xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-xs">
          <div className="mb-4 border-b border-zinc-100 pb-3 text-xs text-zinc-400">
            <div>To: client@company.com</div>
            <div>Subject: Quick follow-up on next week&apos;s launch</div>
          </div>
          <p className="mb-5 text-sm text-zinc-600">
            Best regards,
          </p>

          {/* Safe visual preview mirroring generated inline-styled table */}
          <div
            className="text-[13px] leading-relaxed text-zinc-900"
            style={{
              borderLeft: template === 'accent-bar' ? `3px solid ${accentColor}` : undefined,
              paddingLeft: template === 'accent-bar' ? '14px' : undefined,
              borderTop: template === 'executive' ? `2px solid ${accentColor}` : undefined,
              paddingTop: template === 'executive' ? '12px' : undefined,
            }}
          >
            <div className="text-base font-bold text-zinc-950">{fullName || 'Your Name'}</div>
            {(role || company) && (
              <div className="mb-2 text-[13px] font-semibold" style={{ color: accentColor }}>
                {[role, company].filter(Boolean).join(' · ')}
              </div>
            )}
            <div className="text-xs text-zinc-700">
              {phone && <span>{phone}</span>}
              {phone && email && <span className="mx-1.5 text-zinc-400">|</span>}
              {email && <span className="underline decoration-zinc-300">{email}</span>}
            </div>
            {(website || linkedin) && (
              <div className="mt-1 text-xs">
                {website && (
                  <span className="font-semibold" style={{ color: accentColor }}>
                    {website}
                  </span>
                )}
                {website && linkedin && <span className="mx-1.5 text-zinc-400">·</span>}
                {linkedin && <span className="text-zinc-700">LinkedIn</span>}
              </div>
            )}
            {location && template !== 'compact' && (
              <div className="mt-1.5 text-[11px] text-zinc-500">{location}</div>
            )}
          </div>
        </div>

        {/* Copy / Export Controls */}
        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => void handleCopyRichSignature()}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-500 whitespace-nowrap"
          >
            {richCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {richCopied ? 'Copied for Gmail / Outlook!' : 'Copy Formatted Signature'}
          </button>

          <button
            type="button"
            onClick={() =>
              void copyText(htmlString, {
                id: 'email-sig-html',
                label: 'Email Signature HTML',
                category: 'Email Signature Maker',
                route: '/email-signature-generator',
              })
            }
            className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            Copy HTML
          </button>

          <button
            type="button"
            onClick={handleDownloadHtml}
            className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            .HTML
          </button>
        </div>

        <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          In Gmail: Open <strong>Settings → See all settings → Signature → Create new</strong> and press Ctrl+V / Cmd+V directly in the signature box.
        </p>
      </div>
    </div>
  );
}
