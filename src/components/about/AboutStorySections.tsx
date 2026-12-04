import Image from "next/image";
import BlurRevealHeading from "@/components/shared/BlurRevealHeading";
import SectionStemBackdrop from "@/components/shared/SectionStemBackdrop";
import {
  ABOUT_KCSE_MEAN_SCALE,
  aboutKcseMeans,
  aboutProfile,
  schoolInfo,
} from "@/data/mock-school-data";
import { fill } from "@/i18n/fill";
import LocaleLink from "@/i18n/LocaleLink";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Shared About story sections, used by /about and /about/history. */

export function AboutLegacySection({ dict }: { dict: Dictionary }) {
  const a = dict.about;
  const glanceItems = [
    { label: a.glanceEstablished, value: String(aboutProfile.established) },
    { label: a.glanceAcres, value: a.glanceAcresValue },
    { label: a.glanceEnrolment, value: aboutProfile.population, detail: a.glanceEnrolmentDetail },
    { label: a.glanceCategory, value: a.glanceCategoryValue, detail: a.glanceCategoryDetail },
    { label: a.glancePathways, value: a.glancePathwaysValue, detail: a.glancePathwaysDetail },
  ] as { label: string; value: string; detail?: string }[];
  return (
    <>
      {/* 1. Legacy lede and facts strip */}
      <section
        id="legacy"
        aria-labelledby="about-legacy-heading"
        className="relative scroll-mt-28 bg-white border-b border-slate-200"
      >
        <SectionStemBackdrop variant="history" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div data-reveal="" className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              {a.legacyKicker}
            </p>
            <BlurRevealHeading
              id="about-legacy-heading"
              seed="about-legacy"
              className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-4"
            >
              {a.legacyHeading}
            </BlurRevealHeading>
            <div className="w-10 h-0.5 bg-accent mb-6" aria-hidden="true" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              {fill(a.legacyLede, {
                year: schoolInfo.founded,
                motto: dict.school.motto,
              })}
            </p>
          </div>

          <div data-reveal="" data-reveal-delay="1" className="mt-12 sm:mt-14">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 mb-4">
              {a.glanceKicker}
            </p>
            <dl
              aria-label={a.glanceAria}
              className="grid grid-cols-2 lg:grid-cols-5 border-y border-slate-200"
            >
              {glanceItems.map((item, index) => (
                <div
                  key={item.label}
                  className={`py-6 sm:py-7 pr-4 ${
                    index % 2 === 1
                      ? "pl-5 sm:pl-6 border-l border-slate-200"
                      : "sm:pr-6"
                  } ${
                    index >= 2 ? "border-t border-slate-200 lg:border-t-0" : ""
                  } ${
                    index >= 2 ? "lg:pl-6 lg:border-l lg:border-slate-200" : ""
                  }`}
                >
                  <dd className="font-serif text-2xl sm:text-3xl font-bold text-primary tracking-tight tabular-nums leading-tight">
                    {item.value}
                  </dd>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-800 mt-1.5">
                    {item.label}
                  </dt>
                  {item.detail ? (
                    <p className="text-xs text-slate-600 mt-1 leading-snug">
                      {item.detail}
                    </p>
                  ) : null}
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

export function AboutHistorySection({ dict }: { dict: Dictionary }) {
  const a = dict.about;
  return (
    <>
      <section
        id="history"
        aria-labelledby="about-history-heading"
        className="relative scroll-mt-28 py-16 sm:py-20 bg-slate-bg border-b border-slate-200"
      >
        <SectionStemBackdrop variant="history" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div data-reveal="" className="lg:col-span-7 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              {a.historyKicker}
            </p>
            <BlurRevealHeading
              id="about-history-heading"
              seed="about-history"
              className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-4"
            >
              {a.historyHeading}
            </BlurRevealHeading>
            <div className="w-10 h-0.5 bg-accent mb-6" aria-hidden="true" />

            <div className="space-y-4 text-slate-700 text-base leading-relaxed">
              <p>
                {fill(a.historyOrigin, {
                  year: schoolInfo.founded,
                  date: a.historyOriginDate,
                  founder: schoolInfo.founder,
                })}
              </p>
              <p>{a.historyNamesake}</p>
              <p>{a.historyPublic}</p>
            </div>
          </div>

          <figure
            data-reveal=""
            data-reveal-delay="1"
            className="m-0 lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-12"
          >
            <div className="relative w-full aspect-4/3 overflow-hidden bg-slate-100 border border-slate-300">
              <Image
                src="/images/school/foundation-plaque.jpg"
                alt="Foundation stone plaque laid by Hon. Dr. J. G. Kiano on 9 November 1968"
                width={1024}
                height={768}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs text-slate-600">
              {a.foundationCaption}
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}

export function AboutStorySections({ dict }: { dict: Dictionary }) {
  const a = dict.about;
  const kcseMeanByYear: Record<number, string> = Object.fromEntries(
    aboutKcseMeans.map((row) => [row.year, row.meanLabel]),
  );
  const kcseTargetMean =
    aboutKcseMeans.find((row) => row.kind === "target")?.meanLabel ?? "";
  return (
    <>
      {/* 3. Campus */}
      <section
        id="campus"
        aria-labelledby="about-campus-heading"
        className="relative scroll-mt-28 py-16 sm:py-20 bg-white border-b border-slate-200"
      >
        <SectionStemBackdrop variant="laboratory" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div data-reveal="" className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              {a.campusKicker}
            </p>
            <BlurRevealHeading
              id="about-campus-heading"
              seed="about-campus"
              className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-4"
            >
              <a
                href={schoolInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                {a.campusHeading}
                <span className="sr-only"> {dict.common.opensNewTab}</span>
              </a>
            </BlurRevealHeading>
            <div className="w-10 h-0.5 bg-accent mb-6" aria-hidden="true" />
            <p className="text-slate-700 text-base leading-relaxed">
              {a.campusBody}
            </p>
            <p className="mt-5">
              <a
                href={schoolInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-primary hover:text-primary-dark underline-offset-4 hover:underline"
              >
                {a.campusMapsLink}
                <span className="sr-only"> {dict.common.opensNewTab}</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* 4. Status and pathways */}
      <section
        id="status"
        aria-labelledby="about-status-heading"
        className="relative scroll-mt-28 py-16 sm:py-20 bg-slate-bg border-b border-slate-200"
      >
        <SectionStemBackdrop variant="stem" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div data-reveal="" className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              {a.statusKicker}
            </p>
            <BlurRevealHeading
              id="about-status-heading"
              seed="about-status"
              className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-4"
            >
              {a.statusHeading}
            </BlurRevealHeading>
            <div className="w-10 h-0.5 bg-accent mb-6" aria-hidden="true" />
            <div className="space-y-4 text-slate-700 text-base leading-relaxed">
              <p>
                {fill(a.statusExtraCounty, {
                  year: aboutProfile.extraCountyYear,
                  peers: a.statusPeers,
                })}
              </p>
              <p>{a.statusPathways}</p>
              <p>
                {fill(a.statusPopulation, {
                  population: aboutProfile.population,
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Academic performance */}
      <section
        id="academic-performance"
        aria-labelledby="about-performance-heading"
        className="relative scroll-mt-28 py-16 sm:py-20 bg-white border-b border-slate-200"
      >
        <SectionStemBackdrop variant="honours" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div data-reveal="" className="max-w-3xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              {a.performanceKicker}
            </p>
            <BlurRevealHeading
              id="about-performance-heading"
              seed="about-performance"
              className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-4"
            >
              {a.performanceHeading}
            </BlurRevealHeading>
            <div className="w-10 h-0.5 bg-accent mb-6" aria-hidden="true" />
            <p className="text-slate-700 text-base leading-relaxed">
              {fill(a.performanceBody, {
                mean2023: kcseMeanByYear[2023] ?? "",
                mean2024: kcseMeanByYear[2024] ?? "",
                mean2025: kcseMeanByYear[2025] ?? "",
                target: kcseTargetMean,
              })}
            </p>
          </div>

          <div
            data-reveal=""
            className="max-w-3xl bg-white border border-slate-200 border-t-2 border-t-primary overflow-hidden"
          >
            <table className="w-full text-left border-collapse tabular-nums">
              <caption className="sr-only">{a.performanceCaption}</caption>
              <thead>
                <tr className="bg-primary-dark text-white text-xs uppercase tracking-[0.08em]">
                  <th scope="col" className="py-3 px-4 sm:px-5 font-semibold">
                    {a.performanceYear}
                  </th>
                  <th
                    scope="col"
                    className="py-3 px-4 sm:px-5 font-semibold text-right"
                  >
                    {a.performanceMean}
                  </th>
                  <th scope="col" className="py-3 px-4 sm:px-5 font-semibold">
                    {a.performanceNote}
                  </th>
                  <th
                    scope="col"
                    className="py-3 px-4 sm:px-5 font-semibold hidden sm:table-cell"
                  >
                    <span className="sr-only">{a.performanceMean}</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm text-slate-800">
                {aboutKcseMeans.map((row) => {
                  const width = `${Math.min(
                    100,
                    (row.barValue / ABOUT_KCSE_MEAN_SCALE) * 100,
                  )}%`;
                  const isTarget = row.kind === "target";

                  return (
                    <tr
                      key={row.year}
                      className={isTarget ? "bg-primary/[0.04]" : "bg-white"}
                    >
                      <th
                        scope="row"
                        className="py-3.5 px-4 sm:px-5 font-serif font-bold text-slate-900"
                      >
                        {row.year}
                      </th>
                      <td className="py-3.5 px-4 sm:px-5 text-right font-semibold text-primary">
                        {row.meanLabel}
                      </td>
                      <td className="py-3.5 px-4 sm:px-5">
                        {isTarget ? (
                          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                            {a.performanceTarget}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-600">
                            {a.performanceResult}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 pr-4 sm:pr-5 hidden sm:table-cell w-[40%]">
                        <div
                          className="h-2 w-full bg-slate-100"
                          aria-hidden="true"
                        >
                          <div
                            className={
                              isTarget ? "h-2 bg-primary/45" : "h-2 bg-primary"
                            }
                            style={{ width }}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="max-w-3xl mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            {a.performanceCaption}
          </p>
          <p className="mt-3">
            <LocaleLink
              href="/academics#kcse-results"
              className="text-sm font-semibold text-primary hover:text-primary-dark underline-offset-4 hover:underline"
            >
              {a.performanceViewResults}
            </LocaleLink>
          </p>
        </div>
      </section>

      {/* 6. Beyond the classroom */}
      <section
        id="beyond-classroom"
        aria-labelledby="about-life-heading"
        className="relative scroll-mt-28 py-16 sm:py-20 bg-slate-bg border-b border-slate-200"
      >
        <SectionStemBackdrop variant="student-life" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div data-reveal="" className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              {a.lifeKicker}
            </p>
            <BlurRevealHeading
              id="about-life-heading"
              seed="about-life"
              className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-4"
            >
              <LocaleLink
                href="/student-life"
                className="hover:text-primary transition-colors"
              >
                {a.lifeHeading}
              </LocaleLink>
            </BlurRevealHeading>
            <div className="w-10 h-0.5 bg-accent mb-6" aria-hidden="true" />
            <p className="text-slate-700 text-base leading-relaxed">
              {a.lifeBody}
            </p>
            <p className="mt-5">
              <LocaleLink
                href="/student-life"
                className="text-sm font-semibold text-primary hover:text-primary-dark underline-offset-4 hover:underline"
              >
                {a.lifeExploreLink}
              </LocaleLink>
            </p>
          </div>
        </div>
      </section>

      {/* 7. Alumni */}
      <section
        id="alumni"
        aria-labelledby="about-alumni-heading"
        className="relative scroll-mt-28 py-16 sm:py-20 bg-white border-b border-slate-200"
      >
        <SectionStemBackdrop variant="honours" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div data-reveal="" className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              {a.alumniKicker}
            </p>
            <BlurRevealHeading
              id="about-alumni-heading"
              seed="about-alumni"
              className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-4"
            >
              {a.alumniHeading}
            </BlurRevealHeading>
            <div className="w-10 h-0.5 bg-accent mb-6" aria-hidden="true" />
            <div className="space-y-4 text-slate-700 text-base leading-relaxed">
              <p>{a.alumniFields}</p>
              <blockquote className="border-l-2 border-primary pl-5 py-1 text-slate-800">
                <p>{a.alumniHighlight}</p>
              </blockquote>
              <p>{a.alumniPride}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. What drives our progress */}
      <section
        id="progress"
        aria-labelledby="about-progress-heading"
        className="relative scroll-mt-28 py-16 sm:py-20 bg-slate-bg border-b border-slate-200"
      >
        <SectionStemBackdrop variant="ethos" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div data-reveal="" className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              {a.progressKicker}
            </p>
            <BlurRevealHeading
              id="about-progress-heading"
              seed="about-progress"
              className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-4"
            >
              {a.progressHeading}
            </BlurRevealHeading>
            <div className="w-10 h-0.5 bg-accent mb-6" aria-hidden="true" />
            <p className="text-slate-700 text-base leading-relaxed">
              {a.progressBody}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
