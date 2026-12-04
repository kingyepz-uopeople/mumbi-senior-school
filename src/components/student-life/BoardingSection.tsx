'use client';

import { useMemo } from 'react';
import { fill } from '@/i18n/fill';
import { useLocale } from '@/i18n/locale-context';
import SpotlightCardGroup from '@/components/shared/SpotlightCardGroup';
import { type ProspectusArtKey } from '@/components/shared/ProspectusCardArt';
import {
  LifePreviewCard,
  SectionIntro,
} from '@/components/student-life/shared';
import { STUDENT_LIFE_ROUTES } from '@/data/student-life-routes';
import BoardingPhotos from '@/components/explore/BoardingPhotos';
import {
  getBoardingMatron,
  getBoardingSections,
  getDailyRoutine,
} from '@/i18n/content';

/** Where each boarding card leads. The uniform already has its own section on the admissions page. */
const BOARDING_HREF: Record<string, string> = {
  meals: `${STUDENT_LIFE_ROUTES.boarding}#boarding-dining`,
  uniform: '/admissions#uniform',
  welfare: `${STUDENT_LIFE_ROUTES.boarding}#boarding-welfare`,
};

/** Anchor ids of the detail sections on this page. */
const BOARDING_ANCHOR: Record<string, string> = {
  meals: 'boarding-dining',
  welfare: 'boarding-welfare',
};

/** Times from the published boarding timetable that belong with each detail section. */
const BOARDING_TIMES: Record<string, string[]> = {
  meals: ['06:30', '10:00', '12:40', '18:30'],
  welfare: ['21:30', '22:00'],
};

const BOARDING_ART: Record<string, ProspectusArtKey> = {
  meals: 'dining-hall',
  uniform: 'school-uniform',
  welfare: 'boarding-welfare',
};

export default function BoardingSection() {
  const { locale, dict } = useLocale();
  const e = dict.explore;
  const boardingSections = useMemo(
    () => getBoardingSections(locale),
    [locale]
  );
  const matron = useMemo(() => getBoardingMatron(locale), [locale]);
  const dailyRoutine = useMemo(() => getDailyRoutine(locale), [locale]);

  const boardingDetails = boardingSections
    .map((section, index) => ({
      section,
      number: String(index + 1).padStart(2, '0'),
      times: dailyRoutine.filter((item) =>
        (BOARDING_TIMES[section.id] ?? []).includes(item.time)
      ),
      timesLabel: section.id === 'meals' ? e.mealTimes : e.eveningTimes,
    }))
    .filter(({ section }) => BOARDING_ANCHOR[section.id]);

  return (
      <section
        id="boarding"
        aria-labelledby="boarding-heading"
        className="scroll-mt-28"
      >
        <SectionIntro
          id="boarding"
          kicker={e.boardingKicker}
          title={e.boardingHeading}
          description={e.boardingIntro}
        />

        <aside
          data-reveal=""
          aria-label={fill(e.messageFrom, { role: matron.role })}
          className="mb-10 border border-t-2 border-slate-200 border-t-primary bg-white/70 p-5 sm:p-7"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
            {fill(e.messageFrom, { role: matron.role })}
          </p>
          <h3 className="mt-2 font-serif text-xl font-bold text-slate-900 sm:text-2xl">
            {matron.heading}
          </h3>
          <div className="mt-4 max-w-3xl space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            {matron.message.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-4 text-sm font-semibold text-slate-900">
            <span className="mr-1.5 text-primary" aria-hidden="true">
              —
            </span>
            {matron.name === matron.role
              ? matron.role
              : `${matron.name}, ${matron.role}`}
          </p>
          <div className="mt-6 border-t border-slate-200 pt-5">
            <BoardingPhotos />
          </div>
        </aside>

        <SpotlightCardGroup
          cardCount={boardingSections.length}
          role="list"
          aria-label={e.boardingAria}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {boardingSections.map((section, index) => (
            <article
              key={section.id}
              role="listitem"
              data-reveal=""
              data-reveal-delay={index % 3 > 0 ? String(index % 3) : undefined}
              className="h-full"
            >
              <LifePreviewCard
                index={index}
                code={e.boardingWelfare}
                title={section.title}
                description={section.description}
                artKind={BOARDING_ART[section.id]}
                href={BOARDING_HREF[section.id]}
                hrefLabel={e.openSection}
                footer={
                  <ul className="mt-4 space-y-2 text-xs text-slate-700 sm:text-sm">
                    {section.highlights.map((point) => (
                      <li key={point} className="flex items-baseline gap-2">
                        <span
                          className="select-none font-bold text-primary"
                          aria-hidden="true"
                        >
                          –
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                }
              />
            </article>
          ))}
        </SpotlightCardGroup>

        <div className="mt-14 space-y-12 sm:mt-16 sm:space-y-14">
          {boardingDetails.map(({ section, number, times, timesLabel }) => (
            <article
              key={section.id}
              id={BOARDING_ANCHOR[section.id]}
              aria-labelledby={`${BOARDING_ANCHOR[section.id]}-heading`}
              className="scroll-mt-28 grid gap-6 border-t border-slate-200 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-12"
            >
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  {number} · {e.boardingWelfare}
                </p>
                <h3
                  id={`${BOARDING_ANCHOR[section.id]}-heading`}
                  className="font-serif text-xl font-bold text-slate-900 sm:text-2xl"
                >
                  {section.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
                  {section.description}
                </p>
                <ul className="mt-4 max-w-2xl space-y-2 text-sm text-slate-700 sm:text-base">
                  {section.highlights.map((point) => (
                    <li key={point} className="flex items-baseline gap-2">
                      <span
                        className="select-none font-bold text-primary"
                        aria-hidden="true"
                      >
                        –
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {times.length > 0 ? (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
                    {timesLabel}
                  </p>
                  <ol className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
                    {times.map((item) => (
                      <li
                        key={item.time}
                        className="flex items-baseline gap-4 py-2.5 text-sm"
                      >
                        <time
                          dateTime={item.time}
                          className="w-14 shrink-0 font-semibold tabular-nums text-primary-dark"
                        >
                          {item.time}
                        </time>
                        <span className="text-slate-700">{item.activity}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>
  );
}
