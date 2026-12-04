import type { Metadata } from "next";
import Image from "next/image";
import { schoolInfo } from "@/data/mock-school-data";
import { fill } from "@/i18n/fill";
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
    title: dict.nav.aboutHistory,
    description: dict.about.historyPublic,
    path: `/${locale}${SCHOOL_ROUTES.history}`,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await getLocaleDictionary(params);
  const a = dict.about;
  return (
    <SchoolSectionShell dict={dict} current="history">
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
    </SchoolSectionShell>
  );
}
