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
import { getClubs } from '@/i18n/content';

const CLUB_ART: Record<string, ProspectusArtKey> = {
  'scout-association': 'scout-association',
  'st-john': 'st-john',
  'red-cross': 'red-cross',
  journalism: 'journalism',
  drama: 'drama',
  wildlife: 'wildlife',
  integrity: 'integrity-club',
};

const CLUB_LOGOS: Record<string, { src: string; alt: string }> = {
  'scout-association': {
    src: '/images/clubs/scout-association.png',
    alt: 'Kenya Scouts Association emblem',
  },
  'st-john': {
    src: '/images/clubs/st-john-ambulance.png',
    alt: 'St John Ambulance logo',
  },
  'red-cross': {
    src: '/images/clubs/kenya-red-cross.png',
    alt: 'Kenya Red Cross logo',
  },
};

export default function ClubsSection() {
  const { locale, dict } = useLocale();
  const e = dict.explore;
  const clubs = useMemo(() => getClubs(locale), [locale]);

  return (
      <section
        id="clubs"
        aria-labelledby="clubs-heading"
        className="scroll-mt-28"
      >
        <SectionIntro
          id="clubs"
          kicker={e.clubsKicker}
          title={e.clubsHeading}
          description={e.clubsIntro}
        />

        <SpotlightCardGroup
          cardCount={clubs.length}
          role="list"
          aria-label={e.clubsAria}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {clubs.map((club, index) => (
            <article
              key={club.id}
              role="listitem"
              data-reveal=""
              data-reveal-delay={index % 3 > 0 ? String(index % 3) : undefined}
              className="h-full"
            >
              <LifePreviewCard
                index={index}
                code={club.category}
                title={club.name}
                description={club.description}
                artKind={CLUB_ART[club.id]}
                logo={CLUB_LOGOS[club.id]}
                chipsLabel={e.patron}
                chips={[club.patron, club.meetingDay]}
                footer={
                  <PatronMessageBlock
                    label={e.patronMessageLabel}
                    patron={club.patron}
                    role={club.name}
                    message={club.patronMessage}
                    image={club.patronImage}
                    gender={club.patronGender}
                    variant="compact"
                  />
                }
              />
            </article>
          ))}
        </SpotlightCardGroup>
      </section>
  );
}
