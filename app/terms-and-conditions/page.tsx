import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: `Terms & Conditions — ${SITE_CONFIG.name}`,
  description: `Terms governing the use of ${SITE_CONFIG.name} services and website.`,
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-[#111827] hover:text-[#2563EB]"
          >
            <Image
              src="/images/truenet-logo-badge.png"
              alt={`${SITE_CONFIG.name} logo`}
              width={36}
              height={36}
              className="h-9 w-9 rounded-xl"
              referrerPolicy="no-referrer"
            />
            <span>{SITE_CONFIG.name}</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        <p className="mt-8 font-mono text-xs tracking-[0.16em] text-[#64748B] uppercase">
          Legal Documentation
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#111827] sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-[#64748B]">
          Last updated: January 2027
        </p>

        <div className="mt-10 space-y-8 border-t border-[#E5E7EB] pt-10 text-sm leading-[1.75] text-[#475569]">
          <section>
            <h2 className="font-display text-lg font-semibold text-[#111827]">
              1. Use of Website
            </h2>
            <p className="mt-2">
              By accessing {SITE_CONFIG.website}, you agree to use its content
              and inquiry tools lawfully. All original agency copy, layouts, and
              design assets displayed on this website belong to{' '}
              {SITE_CONFIG.name} unless attributed to respective clients.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#111827]">
              2. Project Scopes &amp; Deliverables
            </h2>
            <p className="mt-2">
              Specific timelines, pricing, revision rounds, and deliverables for
              website, app, software, or marketing engagements are finalized in
              writing inside individual client proposals or agreements.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#111827]">
              3. Client Content &amp; External Links
            </h2>
            <p className="mt-2">
              Clients remain responsible for the accuracy and rights of brand
              assets, logos, and copy provided for their projects. Portfolio
              links may direct to external client websites managed independently.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#111827]">
              4. Contact Information
            </h2>
            <p className="mt-2">
              If you have any questions regarding these terms, please contact us
              at{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-[#2563EB] hover:underline"
              >
                {SITE_CONFIG.email}
              </a>{' '}
              or {SITE_CONFIG.whatsappFormatted}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
