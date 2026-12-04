'use client';

import { WelcomeLetter } from '@/components/about/LeadershipMessages';
import { schoolInfo } from '@/data/mock-school-data';
import { getWelcomeParagraphs } from '@/i18n/content';
import { fill } from '@/i18n/fill';
import { useLocale } from '@/i18n/locale-context';

/** Dean of Studies' welcome message, shown at the top of Academic Departments. */
export default function DeanMessage() {
  const { locale, dict } = useLocale();
  const h = dict.home;

  return (
    <WelcomeLetter
      id="dean-welcome-heading"
      seed="academics-dean-welcome"
      kicker={h.deanKicker}
      title={h.deanTitle}
      paragraphs={getWelcomeParagraphs(locale, 'dean')}
      name="Mr. Kiruri"
      role={fill(h.deanRole, { name: schoolInfo.name })}
      photo={{
        src: '/images/school/dean-of-studies.jpg',
        alt: 'Mr. Kiruri, Dean of Studies, holding a trophy beside the school KCSE target banner',
        width: 900,
        height: 1600,
        className: 'object-[center_18%]',
      }}
      action={{ href: '/academics#kcse-target', label: h.deanAction }}
    />
  );
}
