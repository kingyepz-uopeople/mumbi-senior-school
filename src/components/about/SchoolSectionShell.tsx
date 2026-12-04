import type { ReactNode } from "react";
import PageHero from "@/components/shared/PageHero";
import { SCHOOL_ROUTES, type SchoolSection } from "@/data/school-routes";
import LocaleLink from "@/i18n/LocaleLink";
import type { Dictionary } from "@/i18n/dictionaries/en";

const NAV_LABEL: Record<SchoolSection, keyof Dictionary["nav"]> = {
  history: "aboutHistory",
  leadershipMessages: "aboutLeadershipMessages",
  mission: "aboutMission",
  anthem: "aboutAnthems",
  leadership: "aboutLeadership",
};

export const SCHOOL_ORDER: SchoolSection[] = [
  "history",
  "leadershipMessages",
  "mission",
  "anthem",
  "leadership",
];

/** Shared hero and "more from School" links for each School section page. */
export default function SchoolSectionShell({
  dict,
  current,
  children,
}: {
  dict: Dictionary;
  current: SchoolSection;
  children: ReactNode;
}) {
  return (
    <div className="bg-slate-bg">
      <PageHero
        variant="about"
        kicker={dict.nav.about}
        title={dict.nav[NAV_LABEL[current]]}
      />

      {children}

      <nav
        aria-label={dict.nav.about}
        className="border-t border-slate-200 bg-white py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            {dict.nav.about}
          </p>
          <div className="student-life-jump-nav">
            {SCHOOL_ORDER.filter((key) => key !== current).map((key) => (
              <LocaleLink
                key={key}
                href={SCHOOL_ROUTES[key]}
                className="pill-3d-secondary student-life-jump-link"
              >
                <span>{dict.nav[NAV_LABEL[key]]}</span>
              </LocaleLink>
            ))}
            <LocaleLink
              href="/about"
              className="pill-3d-secondary student-life-jump-link"
            >
              <span>{dict.footer.aboutSchool}</span>
            </LocaleLink>
          </div>
        </div>
      </nav>
    </div>
  );
}
