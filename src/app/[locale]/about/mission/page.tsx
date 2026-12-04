import type { Metadata } from "next";
import CoreValuesReveal from "@/components/about/CoreValuesReveal";
import { schoolInfo } from "@/data/mock-school-data";
import SchoolSectionShell from "@/components/about/SchoolSectionShell";
import SectionStemBackdrop from "@/components/shared/SectionStemBackdrop";
import BlurRevealHeading from "@/components/shared/BlurRevealHeading";
import { SCHOOL_ROUTES } from "@/data/school-routes";
import { getLocaleDictionary } from "@/i18n/server";
import { buildPageMetadata } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  "use cache";
  const { locale, dict } = await getLocaleDictionary(params);
  return buildPageMetadata({
    title: dict.nav.aboutMission,
    description: dict.school.mission,
    path: `/${locale}${SCHOOL_ROUTES.mission}`,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await getLocaleDictionary(params);
  return (
    <SchoolSectionShell dict={dict} current="mission">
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
    </SchoolSectionShell>
  );
}
