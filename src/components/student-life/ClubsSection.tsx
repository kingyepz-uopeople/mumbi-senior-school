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
};

// Official organisation crests. Sources:
// Kenya Scouts Association — https://kenyascouts.org/media/ (official logo file
//   https://kenyascouts.org/wp-content/uploads/2025/04/Kenya_Scouts_Association.svg_.png)
// St John Ambulance Kenya — https://www.stjohnkenya.org/storage/brand/st-john-kenya-logo.png
// Kenya Red Cross Society — official vector from the IFRC logos collection
//   https://github.com/IFRCGo/logos/tree/master/national-societies/KEN_Kenya-Red-Cross-Society
//   (kenya-red-cross.svg is the official SVG; the PNG is a 1600px raster of that file)
const CLUB_LOGOS: Record<
  string,
  { src: string; alt: string; width: number; height: number }
> = {
  'scout-association': {
    src: '/images/clubs/scout-association.png',
    alt: 'Kenya Scouts Association emblem',
    width: 1200,
    height: 1385,
  },
  'st-john': {
    src: '/images/clubs/st-john-ambulance.png',
    alt: 'St John Ambulance Kenya logo',
    width: 500,
    height: 500,
  },
  'red-cross': {
    src: '/images/clubs/kenya-red-cross.png',
    alt: 'Kenya Red Cross Society logo',
    width: 1552,
    height: 864,
  },
  // Official Wildlife Clubs of Kenya emblem from the organisation's own
  // media library: https://wildlifeclubsofkenya.or.ke/wp-content/uploads/2026/05/logo-main-1.png
  wildlife: {
    src: '/images/clubs/wildlife-clubs-of-kenya.png',
    alt: 'Wildlife Clubs of Kenya emblem',
    width: 2428,
    height: 2383,
  },
  // School-designed Drama & Theatre seal, based on the official Mumbi Girls
  // Senior School logo in public/images/mumbi-logo.png (same option A style
  // as the Journalism Club crest). The previous file was the official KNDFF
  // YouTube avatar, which is a low-quality black square. No cleaner official
  // high-res KNDFF mark was found on the Ministry of Education pages or
  // official festival channels. Theatre-masks icon (UXWing "culture-cinema"):
  //   https://uxwing.com/culture-cinema-icon/
  drama: {
    src: '/images/clubs/mumbi-drama-theatre.png',
    alt: 'Mumbi Girls Senior School Drama & Theatre crest',
    width: 800,
    height: 800,
  },
  // School-designed Journalism Club seal, based on the official Mumbi Girls
  // Senior School logo in public/images/mumbi-logo.png (Ian approved option A,
  // circular seal). No official external school-journalism body mark was found.
  journalism: {
    src: '/images/clubs/mumbi-journalism-club.png',
    alt: 'Mumbi Girls Senior School Journalism Club crest',
    width: 800,
    height: 800,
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
          note={e.clubsScheduleNote}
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
                crestFill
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
