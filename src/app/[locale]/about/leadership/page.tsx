import type { Metadata } from "next";
import {
  bomChairpersons,
  governanceRoles,
  principals,
  schoolInfo,
} from "@/data/mock-school-data";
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
    title: dict.nav.aboutLeadership,
    description: dict.about.leadershipHeading,
    path: `/${locale}${SCHOOL_ROUTES.leadership}`,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await getLocaleDictionary(params);
  return (
    <SchoolSectionShell dict={dict} current="leadership">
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
                  {fill(dict.about.foundedPresent, {
                    year: schoolInfo.founded,
                  })}
                </span>
              </div>
              <ol className="bg-white/45 border-x border-b border-slate-200 divide-y divide-slate-200">
                {principals.map((principal) => (
                  <li
                    key={principal.id}
                    className={`px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 ${
                      principal.isCurrent ? "bg-primary/5" : ""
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
                  {fill(dict.about.foundedPresent, {
                    year: schoolInfo.founded,
                  })}
                </span>
              </div>
              <ol className="bg-white/45 border-x border-b border-slate-200 divide-y divide-slate-200">
                {bomChairpersons.map((chair) => (
                  <li
                    key={chair.id}
                    className={`px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 ${
                      chair.isCurrent ? "bg-primary/5" : ""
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
    </SchoolSectionShell>
  );
}
