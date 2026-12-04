import type { ReactNode } from 'react';
import PageHero from '@/components/shared/PageHero';
import SectionStemBackdrop from '@/components/shared/SectionStemBackdrop';
import LocaleLink from '@/i18n/LocaleLink';
import type { Dictionary } from '@/i18n/dictionaries/en';
import {
  STUDENT_LIFE_ROUTES,
  type StudentLifeSection,
} from '@/data/student-life-routes';

const NAV_LABEL: Record<StudentLifeSection, keyof Dictionary['nav']> = {
  clubs: 'clubs',
  sports: 'sports',
  routine: 'routine',
  faith: 'faith',
  boarding: 'boarding',
};

const ORDER: StudentLifeSection[] = [
  'clubs',
  'sports',
  'routine',
  'faith',
  'boarding',
];

/** Shared hero, content frame and "more from Student Life" links for each section page. */
export default function SectionPageShell({
  dict,
  current,
  subtitle,
  meta,
  children,
}: {
  dict: Dictionary;
  current: StudentLifeSection;
  subtitle: string;
  meta?: string[];
  children: ReactNode;
}) {
  const page = dict.studentLifePage;
  return (
    <div className="bg-slate-bg">
      <PageHero
        variant="student-life"
        kicker={page.title}
        title={dict.nav[NAV_LABEL[current]]}
        subtitle={subtitle}
        meta={meta}
      />

      <div className="relative">
        <SectionStemBackdrop variant="student-life" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          {children}

          <nav
            aria-label={page.moreKicker}
            className="mt-16 border-t border-slate-200 pt-8 sm:mt-20"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {page.moreKicker}
            </p>
            <div className="student-life-jump-nav">
              {ORDER.filter((key) => key !== current).map((key) => (
                <LocaleLink
                  key={key}
                  href={STUDENT_LIFE_ROUTES[key]}
                  className="pill-3d-secondary student-life-jump-link"
                >
                  <span>{dict.nav[NAV_LABEL[key]]}</span>
                </LocaleLink>
              ))}
              <LocaleLink
                href="/student-life"
                className="pill-3d-secondary student-life-jump-link"
              >
                <span>{page.overviewLink}</span>
              </LocaleLink>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
