import type { Metadata } from "next";
import LeadershipMessages from "@/components/about/LeadershipMessages";
import SchoolSectionShell from "@/components/about/SchoolSectionShell";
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
    title: dict.nav.aboutLeadershipMessages,
    description: dict.about.leadershipMessagesHeading,
    path: `/${locale}${SCHOOL_ROUTES.leadershipMessages}`,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict } = await getLocaleDictionary(params);
  return (
    <SchoolSectionShell dict={dict} current="leadershipMessages">
      <LeadershipMessages />
    </SchoolSectionShell>
  );
}
