'use client';

import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { useRef, useState } from 'react';
import { ArrowRight } from '@/components/icons';
import BlurRevealHeading from '@/components/shared/BlurRevealHeading';
import SectionStemBackdrop from '@/components/shared/SectionStemBackdrop';
import { cbcPathways } from '@/data/mock-school-data';
import type { Dictionary } from '@/i18n/dictionaries/en';
import LocaleLink from '@/i18n/LocaleLink';
import { useLocale } from '@/i18n/locale-context';

function pathwayTitle(id: string, dict: Dictionary) {
  if (id === 'stem') return dict.pathways.stem;
  if (id === 'social-sciences') return dict.pathways.socialSciences;
  return dict.pathways.artsSports;
}

interface PathwaysTabsProps {
  idPrefix?: string;
}

export function PathwaysTabs({ idPrefix = 'home-pathway' }: PathwaysTabsProps) {
  const { dict } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const total = cbcPathways.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % total;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + total) % total;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = total - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const activePathway = cbcPathways[activeIndex];
  const activeTabId = `${idPrefix}-tab-${activePathway.id}`;
  const activePanelId = `${idPrefix}-panel-${activePathway.id}`;

  return (
    <div>
      <div
        role="tablist"
        aria-label={dict.pathways.ariaLabel}
        className="flex flex-wrap items-end gap-x-8 gap-y-1 border-b border-slate-200"
      >
        {cbcPathways.map((pathway, index) => {
          const selected = index === activeIndex;
          const title = pathwayTitle(pathway.id, dict);
          return (
            <button
              key={pathway.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`${idPrefix}-tab-${pathway.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${idPrefix}-panel-${pathway.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`-mb-px min-h-11 border-b-2 pb-2 pt-2 font-serif text-lg font-semibold transition-colors sm:text-xl ${
                selected
                  ? 'border-primary text-primary'
                  : 'border-transparent text-slate-600 hover:text-primary'
              }`}
            >
              {title}
            </button>
          );
        })}
      </div>

      <div
        id={activePanelId}
        role="tabpanel"
        aria-labelledby={activeTabId}
        tabIndex={0}
        className="mt-8 animate-fadeIn"
      >
        <div className="grid grid-cols-1 divide-y divide-slate-200 border-x border-b border-slate-200 border-t-2 border-t-primary bg-white/45 md:grid-cols-3 md:divide-x md:divide-y-0">
          {activePathway.tracks.map((track) => (
            <article
              key={track.id}
              className="flex flex-col justify-between gap-6 p-6 sm:p-7"
            >
              <div>
                <h3 className="mb-2 font-serif text-xl font-bold text-slate-900">
                  {track.name}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-slate-600">
                  {track.description}
                </p>

                <div>
                  <h4 className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                    {dict.common.subjectsTaught}
                  </h4>
                  <ul className="space-y-1 text-sm text-slate-800">
                    {track.subjects.map((subject) => (
                      <li key={subject} className="flex items-baseline gap-2">
                        <span
                          className="select-none text-slate-400"
                          aria-hidden="true"
                        >
                          –
                        </span>
                        <span>{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <h4 className="mb-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600">
                  {dict.common.relatedFields}
                </h4>
                <p className="text-xs leading-relaxed text-slate-700">
                  {track.careers.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PathwaysPreview() {
  const { dict } = useLocale();

  return (
    <section
      aria-labelledby="cbc-pathways-heading"
      className="relative bg-slate-bg py-16 sm:py-24"
    >
      <SectionStemBackdrop variant="stem" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div
          data-reveal=""
          className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {dict.home.pathwaysKicker}
            </p>
            <BlurRevealHeading
              id="cbc-pathways-heading"
              seed="home-cbc-pathways"
              className="font-serif text-2xl font-bold leading-tight text-slate-900 sm:text-3xl lg:text-4xl"
            >
              {dict.home.pathwaysHeading}
            </BlurRevealHeading>
          </div>

          <LocaleLink
            href="/academics#departments"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 transition-colors hover:text-primary-dark hover:underline"
          >
            <span>{dict.home.viewDepartments}</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 stroke-[1.75]"
              aria-hidden="true"
            />
          </LocaleLink>
        </div>

        <div data-reveal="" data-reveal-delay="1">
          <PathwaysTabs idPrefix="home-pathway" />
        </div>
      </div>
    </section>
  );
}
