import type { Metadata } from 'next';
import RoutineSection from '@/components/student-life/RoutineSection';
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
    title: dict.nav.routine,
    description: dict.explore.routineIntro,
    path: `/${locale}${STUDENT_LIFE_ROUTES.routine}`,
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
      current="routine"
      subtitle={dict.explore.routineIntro}
    >
      <RoutineSection />
    </SectionPageShell>
  );
}
