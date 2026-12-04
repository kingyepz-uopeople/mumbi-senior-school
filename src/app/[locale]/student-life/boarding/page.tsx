import type { Metadata } from 'next';
import BoardingSection from '@/components/student-life/BoardingSection';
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
    title: dict.nav.boarding,
    description: dict.explore.boardingIntro,
    path: `/${locale}${STUDENT_LIFE_ROUTES.boarding}`,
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
      current="boarding"
      subtitle={dict.explore.boardingIntro}
    >
      <BoardingSection />
    </SectionPageShell>
  );
}
