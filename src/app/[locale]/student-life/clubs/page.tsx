import type { Metadata } from 'next';
import ClubsSection from '@/components/student-life/ClubsSection';
import SectionPageShell from '@/components/student-life/SectionPageShell';
import { STUDENT_LIFE_ROUTES } from '@/data/student-life-routes';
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
    title: dict.nav.clubs,
    description: dict.explore.clubsIntro,
    path: `/${locale}${STUDENT_LIFE_ROUTES.clubs}`,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await getLocaleDictionary(params);
  return (
    <SectionPageShell
      dict={dict}
      current="clubs"
      subtitle={dict.explore.clubsIntro}
    >
      <ClubsSection />
    </SectionPageShell>
  );
}
