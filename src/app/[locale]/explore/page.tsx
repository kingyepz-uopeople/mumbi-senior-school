import type { Metadata } from 'next';
import LegacyExploreRedirect from '@/components/student-life/LegacyExploreRedirect';
import LocaleLink from '@/i18n/LocaleLink';
import { STUDENT_LIFE_ROUTES } from '@/data/student-life-routes';
import { getLocaleDictionary } from '@/i18n/server';
import { buildPageMetadata } from '@/lib/site';

/**
 * Old combined Student Life page. Each section now has its own page; visitors
 * with an old `/explore#section` link are sent to the right one.
 */
export const metadata: Metadata = {
  ...buildPageMetadata({
    title: 'Student Life',
    description: 'Student life at Mumbi Girls Senior School.',
    path: '/student-life',
    noIndex: true,
  }),
};

export default async function ExplorePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await getLocaleDictionary(params);

  return (
    <div className="bg-slate-bg">
      <LegacyExploreRedirect />
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h1 className="font-serif text-3xl font-bold text-slate-900">
          {dict.studentLifePage.title}
        </h1>
        <p className="mt-3 text-slate-700">{dict.studentLifePage.indexHeading}</p>
        <ul className="mt-6 space-y-2">
          {(
            [
              ['clubs', dict.nav.clubs],
              ['sports', dict.nav.sports],
              ['routine', dict.nav.routine],
              ['faith', dict.nav.faith],
              ['boarding', dict.nav.boarding],
            ] as const
          ).map(([key, label]) => (
            <li key={key}>
              <LocaleLink
                href={STUDENT_LIFE_ROUTES[key]}
                className="font-semibold text-primary underline underline-offset-4"
              >
                {label}
              </LocaleLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
