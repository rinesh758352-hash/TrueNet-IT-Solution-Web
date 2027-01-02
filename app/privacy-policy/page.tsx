import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_CONFIG.name}`,
  description: `How ${SITE_CONFIG.name} collects, uses, and protects your inquiry information.`,
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#64748B]">
          Last updated: January 2027
        </p>

        <div className="mt-10 space-y-8 border-t border-[#E5E7EB] pt-10 text-sm leading-[1.75] text-[#475569]">
          <section>
            <h2 className="font-display text-lg font-semibold text-[#111827]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a project inquiry on {SITE_CONFIG.website}, we
              collect the details you choose to share, such as your name, phone
              number, email address, business name, selected service, and
              project brief.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#111827]">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use your contact information strictly to respond to your
              inquiry, prepare project proposals, coordinate requested services,
              and communicate regarding active engagements. We never sell or
              rent your personal data to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#111827]">
              3. Third-Party Platforms
            </h2>
            <p className="mt-2">
              Clicking WhatsApp or social media links directs you to external
              platforms governed by their respective privacy policies. We
              encourage you to review those terms when interacting outside our
              website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#111827]">
              4. Contact Us
            </h2>
            <p className="mt-2">
              For questions or data removal requests, email us at{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-[#2563EB] hover:underline"
              >
                {SITE_CONFIG.email}
              </a>{' '}
              or reach us at {SITE_CONFIG.whatsappFormatted}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
