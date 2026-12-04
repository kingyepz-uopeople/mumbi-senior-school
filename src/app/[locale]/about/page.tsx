import type { Metadata } from 'next';
import Image from 'next/image';
import CoreValuesReveal from '@/components/about/CoreValuesReveal';
import LeadershipMessages from '@/components/about/LeadershipMessages';
import BlurRevealHeading from '@/components/shared/BlurRevealHeading';
import PageHero from '@/components/shared/PageHero';
import RegistryLogo from '@/components/shared/RegistryLogo';
import SectionStemBackdrop from '@/components/shared/SectionStemBackdrop';
import {
  ABOUT_KCSE_MEAN_SCALE,
  aboutKcseMeans,
  aboutProfile,
  bomChairpersons,
  governanceRoles,
  principals,
  schoolAnthem,
  schoolInfo,
} from '@/data/mock-school-data';
import { fill } from '@/i18n/fill';
import LocaleLink from '@/i18n/LocaleLink';
import { getLocaleDictionary } from '@/i18n/server';
import { buildPageMetadata } from '@/lib/site';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  'use cache';
  const { locale, dict } = await getLocaleDictionary(params);

  return buildPageMetadata({
    title: dict.about.title,
    description: `${schoolInfo.name} is a public C2 (Extra-County) girls' boarding school in Township Ward, Kiharu Constituency, near Murang'a Town, with a history dating back to ${schoolInfo.founded}.`,
    path: `/${locale}/about`,
  });
}

const ROMAN = ['I', 'II', 'III'] as const;

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await getLocaleDictionary(params);
  const a = dict.about;
  const kcseMeanByYear = Object.fromEntries(
    aboutKcseMeans.map((row) => [row.year, row.meanLabel]),
  );
  const kcseTargetMean =
    aboutKcseMeans.find((row) => row.kind === 'target')?.meanLabel ?? '';

  const glanceItems = [
    {
      label: a.glanceEstablished,
      value: String(aboutProfile.established),
    },
    {
      label: a.glanceAcres,
      value: a.glanceAcresValue,
    },
    {
      label: a.glanceEnrolment,
      value: aboutProfile.population,
      detail: a.glanceEnrolmentDetail,
    },
    {
      label: a.glanceCategory,
      value: a.glanceCategoryValue,
      detail: a.glanceCategoryDetail,
    },
    {
      label: a.glancePathways,
      value: a.glancePathwaysValue,
      detail: a.glancePathwaysDetail,
    },
  ];

  return (
    <div className="bg-slate-bg">
      <PageHero
        variant="about"
        kicker={a.kicker}
        title={schoolInfo.name}
        subtitle={a.subtitle}
        meta={[
          `${dict.school.foundedLabel} ${schoolInfo.founded}`,
          `${dict.footer.knecCode} ${schoolInfo.knecCode}`,
          `${dict.footer.moeReg} ${schoolInfo.moeReg}`,
          schoolInfo.postalAddress,
        ]}
      />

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

          <div
            data-reveal=""
            data-reveal-delay="1"
            className="mt-12 sm:mt-14"
          >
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
                    index % 2 === 1 ? 'pl-5 sm:pl-6 border-l border-slate-200' : 'sm:pr-6'
                  } ${
                    index >= 2 ? 'border-t border-slate-200 lg:border-t-0' : ''
                  } ${
                    index >= 2 ? 'lg:pl-6 lg:border-l lg:border-slate-200' : ''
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

      {/* 2. History & School Registry */}
      <section
        id="history"
        aria-labelledby="about-history-heading"
        className="relative scroll-mt-28 py-16 sm:py-20 bg-slate-bg border-b border-slate-200"
      >
        <SectionStemBackdrop variant="history" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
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

          {/* Registry Sidebar */}
          <aside
            data-reveal=""
            data-reveal-delay="1"
            aria-label={a.officialRegistration}
            className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-12"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 pb-3 border-b border-slate-300">
              {a.officialRegistration}
            </p>
            <dl className="divide-y divide-slate-200 text-sm">
              <div className="py-3.5">
                <dt className="text-xs text-slate-600">{a.officialName}</dt>
                <dd className="font-serif font-bold text-base text-slate-900 mt-0.5">
                  {schoolInfo.name}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs text-slate-600">{a.foundationStone}</dt>
                <dd className="font-medium text-slate-900 mt-0.5">
                  {schoolInfo.foundedOn}
                </dd>
                <dd className="text-slate-700 mt-1 text-xs leading-relaxed">
                  {a.laidBy} {schoolInfo.founder}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs text-slate-600">{a.category}</dt>
                <dd className="font-medium text-slate-900 mt-0.5">
                  {dict.school.category}
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4 tabular-nums">
                <div>
                  <dt className="text-xs text-slate-600">{dict.footer.knecCode}</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5">
                    {schoolInfo.knecCode}
                  </dd>
                </div>
                <RegistryLogo agency="knec" size="card" surface="light" />
              </div>
              <div className="py-3.5 flex flex-wrap items-center justify-between gap-4 tabular-nums">
                <div>
                  <dt className="text-xs text-slate-600">{dict.footer.moeReg}</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5">
                    {schoolInfo.moeReg}
                  </dd>
                </div>
                <RegistryLogo agency="moe" size="card" surface="light" />
              </div>
              <div className="py-3.5">
                <dt className="text-xs text-slate-600">{a.physicalLocation}</dt>
                <dd className="text-slate-800 mt-0.5">
                  {schoolInfo.physicalLocation}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs text-slate-600">{a.postalAddress}</dt>
                <dd className="text-slate-800 mt-0.5">
                  {schoolInfo.postalAddress}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs text-slate-600">{a.officeHours}</dt>
                <dd className="text-slate-800 mt-0.5">
                  {dict.officeHours.full}
                </dd>
              </div>
            </dl>
          </aside>

          <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            <figure data-reveal="" className="m-0">
              <div className="relative w-full aspect-3/4 overflow-hidden bg-slate-100 border border-slate-300">
                <Image
                  src="/images/school/foundation-plaque.jpg"
                  alt="Foundation stone plaque laid by Hon. Dr. J. G. Kiano on 9 November 1968"
                  width={960}
                  height={1280}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 600px"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs text-slate-600">
                {a.foundationCaption}
              </figcaption>
            </figure>

            <figure data-reveal="" data-reveal-delay="1" className="m-0">
              <div className="relative w-full aspect-3/4 overflow-hidden bg-slate-100 border border-slate-300">
                <Image
                  src="/images/school/about-prize-2.jpg"
                  alt="Student accepting a trophy during prize giving"
                  width={1200}
                  height={1600}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 600px"
                  className="w-full h-full object-cover"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      <LeadershipMessages />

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
                mean2023: kcseMeanByYear[2023] ?? '',
                mean2024: kcseMeanByYear[2024] ?? '',
                mean2025: kcseMeanByYear[2025] ?? '',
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
                  <th scope="col" className="py-3 px-4 sm:px-5 font-semibold text-right">
                    {a.performanceMean}
                  </th>
                  <th scope="col" className="py-3 px-4 sm:px-5 font-semibold">
                    {a.performanceNote}
                  </th>
                  <th scope="col" className="py-3 px-4 sm:px-5 font-semibold hidden sm:table-cell">
                    <span className="sr-only">{a.performanceMean}</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm text-slate-800">
                {aboutKcseMeans.map((row) => {
                  const width = `${Math.min(
                    100,
                    (row.barValue / ABOUT_KCSE_MEAN_SCALE) * 100
                  )}%`;
                  const isTarget = row.kind === 'target';

                  return (
                    <tr
                      key={row.year}
                      className={isTarget ? 'bg-primary/[0.04]' : 'bg-white'}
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
                              isTarget
                                ? 'h-2 bg-primary/45'
                                : 'h-2 bg-primary'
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

      {/* 9. Motto, Mission, Vision & Core Values */}
      <section
        id="mission"
        aria-labelledby="about-mission-heading"
        className="relative scroll-mt-28 py-16 sm:py-20 bg-slate-bg border-b border-slate-200"
      >
        <SectionStemBackdrop variant="about-ethos" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div data-reveal="" className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              {dict.about.ethosKicker}
            </p>
            <BlurRevealHeading
              id="about-mission-heading"
              seed="about-mission"
              className="font-serif text-2xl sm:text-3xl font-bold text-slate-900"
            >
              {dict.about.ethosHeading}
            </BlurRevealHeading>
          </div>

          <div
            data-reveal=""
            data-reveal-delay="1"
            className="bg-white/35 border-t-2 border-t-primary border-x border-b border-slate-200 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200"
          >
            <div className="p-6 sm:p-8">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-primary mb-3">
                {dict.home.schoolMotto}
              </h3>
              <p className="font-serif italic text-2xl font-bold text-slate-900 leading-snug">
                &ldquo;{dict.school.motto}&rdquo;
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-primary mb-3">
                {dict.home.mission}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {dict.school.mission}
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-primary mb-3">
                {dict.home.vision}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {dict.school.vision}
              </p>
            </div>
          </div>

          <CoreValuesReveal
            headingId="core-values-heading"
            heading={dict.home.coreValues}
            items={schoolInfo.coreValues.map((value) => {
              const localized =
                dict.school.coreValues[
                  value.id as keyof typeof dict.school.coreValues
                ];
              return {
                id: value.id,
                title: localized.title,
                description: localized.description,
              };
            })}
          />
        </div>
      </section>

      {/* 10. School Anthem */}
      <section
        id="anthems"
        aria-labelledby="about-anthems-heading"
        className="relative scroll-mt-28 py-16 sm:py-20 bg-white border-b border-slate-200"
      >
        <SectionStemBackdrop variant="anthems" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div data-reveal="" className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              {dict.about.anthemsKicker}
            </p>
            <BlurRevealHeading
              id="about-anthems-heading"
              seed="about-anthems"
              className="font-serif text-2xl sm:text-3xl font-bold text-slate-900"
            >
              {dict.about.anthemsHeading}
            </BlurRevealHeading>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              {dict.about.anthemsIntro}
            </p>
          </div>

          <article
            data-reveal=""
            className="max-w-3xl bg-slate-bg/45 border border-slate-200 border-t-2 border-t-primary p-6 sm:p-10"
          >
            <div className="flex items-baseline justify-between gap-4 pb-4 mb-6 border-b border-slate-200">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">
                {schoolAnthem.english.title}
              </h3>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                {dict.common.english}
              </span>
            </div>
            <ol className="space-y-6">
              {schoolAnthem.english.verses.map((verse, i) => (
                <li key={i} className="space-y-6">
                  <div className="grid grid-cols-12 gap-3">
                    <span
                      aria-hidden="true"
                      className="col-span-2 sm:col-span-1 font-serif text-xs font-bold text-slate-500 pt-1"
                    >
                      {ROMAN[i] ?? i + 1}.
                    </span>
                    <p className="col-span-10 sm:col-span-11 whitespace-pre-line font-serif italic text-base sm:text-[1.05rem] text-slate-800 leading-relaxed">
                      {verse}
                    </p>
                  </div>
                  {i === 0 && schoolAnthem.english.refrain ? (
                    <div className="grid grid-cols-12 gap-3 rounded-md bg-blue-50/70 py-3">
                      <span className="col-span-2 sm:col-span-1 pt-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-primary">
                        {dict.about.anthemRefrain}
                      </span>
                      <p className="col-span-10 sm:col-span-11 whitespace-pre-line font-serif italic text-base sm:text-[1.05rem] font-semibold text-slate-800 leading-relaxed">
                        {schoolAnthem.english.refrain}
                      </p>
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>
          </article>
        </div>
      </section>

      {/* 11. Leadership & Governance */}
      <section
        id="leadership"
        aria-labelledby="about-leadership-heading"
        className="relative scroll-mt-28 py-16 sm:py-20 bg-slate-bg"
      >
        <SectionStemBackdrop variant="leadership" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <div data-reveal="" className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              {dict.about.leadershipKicker}
            </p>
            <BlurRevealHeading
              id="about-leadership-heading"
              seed="about-leadership"
              className="font-serif text-2xl sm:text-3xl font-bold text-slate-900"
            >
              {dict.about.leadershipHeading}
            </BlurRevealHeading>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Roll of Principals */}
            <div data-reveal="">
              <div className="flex items-baseline justify-between gap-3 pb-3 border-b-2 border-primary">
                <h3 className="font-serif text-xl font-bold text-slate-900">
                  {dict.about.rollOfPrincipals}
                </h3>
                <span className="text-xs text-slate-600 tabular-nums">
                  {fill(dict.about.foundedPresent, { year: schoolInfo.founded })}
                </span>
              </div>
              <ol className="bg-white/45 border-x border-b border-slate-200 divide-y divide-slate-200">
                {principals.map((principal) => (
                  <li
                    key={principal.id}
                    className={`px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 ${
                      principal.isCurrent ? 'bg-primary/5' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-serif font-bold text-base text-slate-900">
                        {principal.name}
                      </span>
                      {principal.isCurrent && (
                        <span className="px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase tracking-wider bg-accent text-white">
                          {dict.common.current}
                        </span>
                      )}
                    </div>
                    <span className="text-xs sm:text-sm text-slate-600 tabular-nums shrink-0">
                      {principal.period}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* BOM Chairpersons */}
            <div data-reveal="" data-reveal-delay="1">
              <div className="flex items-baseline justify-between gap-3 pb-3 border-b-2 border-primary">
                <h3 className="font-serif text-xl font-bold text-slate-900">
                  {dict.about.bomChairs}
                </h3>
                <span className="text-xs text-slate-600 tabular-nums">
                  {fill(dict.about.foundedPresent, { year: schoolInfo.founded })}
                </span>
              </div>
              <ol className="bg-white/45 border-x border-b border-slate-200 divide-y divide-slate-200">
                {bomChairpersons.map((chair) => (
                  <li
                    key={chair.id}
                    className={`px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 ${
                      chair.isCurrent ? 'bg-primary/5' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-serif font-bold text-base text-slate-900">
                        {chair.name}
                      </span>
                      {chair.isCurrent && (
                        <span className="px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase tracking-wider bg-accent text-white">
                          {dict.common.incumbent}
                        </span>
                      )}
                    </div>
                    <span className="text-xs sm:text-sm text-slate-600 tabular-nums shrink-0">
                      {chair.period}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Administrative Deputies & Student Council (solid deep blue, ruled columns) */}
          <div
            data-dark-surface
            data-reveal=""
            className="bg-primary-dark text-white border border-primary-dark"
          >
            <div className="px-6 sm:px-8 py-5 border-b border-white/15">
              <h3 className="font-serif text-xl font-bold text-white">
                {dict.about.adminCouncil}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15">
              {governanceRoles.map((item) => (
                <article key={item.id} className="p-6 sm:p-8 flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-100 mb-1.5">
                    {item.role}
                  </span>
                  <h4 className="font-serif text-lg font-bold text-white mb-2.5">
                    {item.title}
                  </h4>
                  <p className="text-sm text-white/85 leading-relaxed mb-5">
                    {item.description}
                  </p>
                  <ul className="mt-auto pt-4 border-t border-white/15 space-y-2 text-xs text-white/90">
                    {item.responsibilities.map((resp) => (
                      <li key={resp} className="flex items-baseline gap-2">
                        <span
                          className="text-blue-200 select-none"
                          aria-hidden="true"
                        >
                          –
                        </span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
