import type { Metadata } from 'next';
import { ArrowRight } from '@/components/icons';
import BlurRevealHeading from '@/components/shared/BlurRevealHeading';
import PageHero from '@/components/shared/PageHero';
import SectionStemBackdrop from '@/components/shared/SectionStemBackdrop';
import LocaleLink from '@/i18n/LocaleLink';
import { getLocaleDictionary } from '@/i18n/server';
import { buildPageMetadata } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Student & Staff Portal',
  description:
    'Open Zeraki Analytics for student report forms and Zeraki Learning for student assignments at Mumbi Girls Senior School.',
  path: '/portal',
});

const PORTAL_LINKS = [
  {
    href: 'https://analytics.zeraki.co.ke/',
    titleKey: 'reportFormsTitle',
    bodyKey: 'reportFormsBody',
    buttonKey: 'reportFormsButton',
  },
  {
    href: 'https://learning.zeraki.app/',
    titleKey: 'assignmentsTitle',
    bodyKey: 'assignmentsBody',
    buttonKey: 'assignmentsButton',
  },
] as const;

export default async function PortalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await getLocaleDictionary(params);
  const p = dict.portal;

  return (
    <div className="bg-slate-bg">
      <PageHero
        variant="portal"
        kicker={p.kicker}
        title={p.title}
        subtitle={p.subtitle}
      />

      <div className="relative">
        <SectionStemBackdrop variant="portal" />
        <div className="relative mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
          <section aria-label={p.title}>
            <ol className="divide-y divide-slate-200 border-y border-slate-200 border-t-2 border-t-primary bg-white">
              {PORTAL_LINKS.map((item, idx) => (
                <li
                  key={item.href}
                  data-reveal=""
                  data-reveal-delay={idx > 0 ? String(idx) : undefined}
                  className="grid gap-5 px-5 py-8 sm:px-8 sm:py-10 md:grid-cols-12 md:items-center md:gap-8"
                >
                  <div className="md:col-span-8">
                    <p
                      className="mb-2 font-serif text-sm tabular-nums text-primary"
                      aria-hidden="true"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </p>
                    <BlurRevealHeading
                      seed={`portal-${idx}`}
                      className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl"
                    >
                      {p[item.titleKey]}
                    </BlurRevealHeading>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
                      {p[item.bodyKey]}
                    </p>
                  </div>
                  <div className="md:col-span-4 md:justify-self-end">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                    >
                      <span>{p[item.buttonKey]}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 -rotate-45 stroke-[1.75]"
                        aria-hidden="true"
                      />
                      <span className="sr-only">{dict.common.opensNewTab}</span>
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <p
            data-reveal=""
            className="border-l-2 border-primary pl-4 text-sm leading-relaxed text-slate-700"
          >
            {p.signInNote}{' '}
            <LocaleLink
              href="/contact"
              className="font-semibold text-primary underline underline-offset-4 hover:text-primary-dark"
            >
              {p.contactOffice}
            </LocaleLink>
          </p>

          <div data-reveal="">
            <LocaleLink
              href="/downloads"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              <span>{p.downloadsCirculars}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 stroke-[1.75]"
                aria-hidden="true"
              />
            </LocaleLink>
          </div>
        </div>
      </div>
    </div>
  );
}
