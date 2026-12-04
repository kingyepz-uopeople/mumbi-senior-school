'use client';

import { useMemo } from 'react';
import { useLocale } from '@/i18n/locale-context';
import SpotlightCardGroup from '@/components/shared/SpotlightCardGroup';
import { type ProspectusArtKey } from '@/components/shared/ProspectusCardArt';
import {
  LifePreviewCard,
  PatronMessageBlock,
  SectionIntro,
} from '@/components/student-life/shared';
import { getFaithGroups } from '@/i18n/content';

const FAITH_ART: Record<string, ProspectusArtKey> = {
  cu: 'christian-union',
  ca: 'catholic-association',
  muslim: 'muslim-association',
};

export default function FaithSection() {
  const { locale, dict } = useLocale();
  const e = dict.explore;
  const faithGroups = useMemo(() => getFaithGroups(locale), [locale]);

  return (
      <section
        id="faith"
        aria-labelledby="faith-heading"
        className="scroll-mt-28"
      >
        <SectionIntro
          id="faith"
          kicker={e.faithKicker}
          title={e.faithHeading}
          description={e.faithIntro}
        />

        <SpotlightCardGroup
          cardCount={faithGroups.length}
          role="list"
          aria-label={e.faithAria}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {faithGroups.map((group, index) => (
            <article
              key={group.id}
              role="listitem"
              data-reveal=""
              data-reveal-delay={index % 3 > 0 ? String(index % 3) : undefined}
              className="h-full"
            >
              <LifePreviewCard
                index={index}
                code={group.category}
                title={group.name}
                description={group.description}
                artKind={FAITH_ART[group.id]}
                chipsLabel={e.patron}
                chips={[group.patron, group.meetingDay]}
                footer={
                  <PatronMessageBlock
                    label={e.patronMessageLabel}
                    patron={group.patron}
                    message={group.patronMessage}
                  />
                }
              />
            </article>
          ))}
        </SpotlightCardGroup>
      </section>
  );
}
