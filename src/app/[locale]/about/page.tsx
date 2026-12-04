import type { Metadata } from "next";
import LegacyAboutRedirect from "@/components/about/LegacyAboutRedirect";
import { SCHOOL_ORDER } from "@/components/about/SchoolSectionShell";
import PageHero from "@/components/shared/PageHero";
import {
  AboutLegacySection,
  AboutStorySections,
} from "@/components/about/AboutStorySections";
import { schoolInfo } from "@/data/mock-school-data";
import { SCHOOL_ROUTES } from "@/data/school-routes";
import LocaleLink from "@/i18n/LocaleLink";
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
    title: dict.about.title,
    description: `${schoolInfo.name} is a public C2 (Extra-County) girls' boarding school in Township Ward, Kiharu Constituency, near Murang'a Town, with a history dating back to ${schoolInfo.founded}.`,
    path: `/${locale}/about`,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await getLocaleDictionary(params);
  const schoolNavLabels = {
    history: dict.nav.aboutHistory,
    leadershipMessages: dict.nav.aboutLeadershipMessages,
    mission: dict.nav.aboutMission,
    anthem: dict.nav.aboutAnthems,
    leadership: dict.nav.aboutLeadership,
  } as const;
  return (
    <div className="bg-slate-bg">
      <LegacyAboutRedirect />
      <PageHero variant="about" textless title={schoolInfo.name} />

      <AboutLegacySection dict={dict} />


      {/* School section pages */}
      <section
        aria-label={dict.nav.about}
        className="relative bg-slate-bg border-b border-slate-200 py-10 sm:py-12"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-3">
            {dict.nav.about}
          </p>
          <div className="student-life-jump-nav">
            {SCHOOL_ORDER.map((key) => (
              <LocaleLink
                key={key}
                href={SCHOOL_ROUTES[key]}
                className="pill-3d-secondary student-life-jump-link"
              >
                <span>{schoolNavLabels[key]}</span>
              </LocaleLink>
            ))}
          </div>
        </div>
      </section>

      <AboutStorySections dict={dict} />
    </div>
  );
}
