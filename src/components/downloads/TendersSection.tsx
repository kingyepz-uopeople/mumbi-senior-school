'use client';

import { Download } from '@/components/icons';
import { tenders } from '@/data/mock-school-data';
import { useLocale } from '@/i18n/locale-context';

export default function TendersSection() {
  const { dict } = useLocale();
  const d = dict.downloads;

  return (
    <section
      id="tenders"
      aria-labelledby="downloads-tenders-heading"
      className="scroll-mt-28 border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-reveal="" className="max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            {d.tendersKicker}
          </p>
          <h2
            id="downloads-tenders-heading"
            className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl"
          >
            {d.tendersTitle}
          </h2>
          <div className="mt-4 mb-6 h-0.5 w-10 bg-accent" aria-hidden="true" />
        </div>

        {tenders.length === 0 ? (
          <p data-reveal="" className="max-w-2xl text-base leading-relaxed text-slate-700">
            {d.tendersEmpty}
          </p>
        ) : (
          <ol className="divide-y divide-slate-200 border-y border-slate-200" aria-label={d.tendersAria}>
            {tenders.map((tender) => (
              <li key={tender.id} className="py-5 sm:py-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="min-w-0 max-w-2xl">
                    <p className="font-serif text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
                      {tender.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {d.tendersReference} {tender.reference}
                      {' · '}
                      {d.tendersClosing} {tender.closingDate}
                      {tender.fileSize ? ` · ${tender.fileSize}` : ''}
                    </p>
                  </div>
                  {tender.fileUrl && tender.fileUrl !== '#' ? (
                    <a
                      href={tender.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-dark hover:underline hover:underline-offset-4"
                    >
                      <Download
                        className="h-4 w-4 shrink-0 stroke-[1.75]"
                        aria-hidden="true"
                      />
                      <span>{d.tendersDownload}</span>
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
