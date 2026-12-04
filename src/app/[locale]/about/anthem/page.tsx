import type { Metadata } from "next";
import { schoolAnthem } from "@/data/mock-school-data";
import SchoolSectionShell from "@/components/about/SchoolSectionShell";
import SectionStemBackdrop from "@/components/shared/SectionStemBackdrop";
import BlurRevealHeading from "@/components/shared/BlurRevealHeading";
import { SCHOOL_ROUTES } from "@/data/school-routes";
import { getLocaleDictionary } from "@/i18n/server";
import { buildPageMetadata } from "@/lib/site";

const ROMAN = ["I", "II", "III"] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  "use cache";
  const { locale, dict } = await getLocaleDictionary(params);
  return buildPageMetadata({
    title: dict.nav.aboutAnthems,
    description: dict.about.anthemsIntro,
    path: `/${locale}${SCHOOL_ROUTES.anthem}`,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await getLocaleDictionary(params);
  return (
    <SchoolSectionShell dict={dict} current="anthem">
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
    </SchoolSectionShell>
  );
}
