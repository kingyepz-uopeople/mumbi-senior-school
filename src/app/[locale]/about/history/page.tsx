import type { Metadata } from "next";
import SchoolSectionShell from "@/components/about/SchoolSectionShell";
import {
  AboutHistorySection,
  AboutLegacySection,
  AboutStorySections,
} from "@/components/about/AboutStorySections";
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
  return (
    <SchoolSectionShell dict={dict} current="history">
      <AboutLegacySection dict={dict} />
      <AboutHistorySection dict={dict} />
      <AboutStorySections dict={dict} />
    </SchoolSectionShell>
  );
}
