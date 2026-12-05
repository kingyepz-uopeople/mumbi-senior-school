'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import { fill } from '@/i18n/fill';
import { useLocale } from '@/i18n/locale-context';
import SpotlightCardGroup from '@/components/shared/SpotlightCardGroup';
import { type ProspectusArtKey } from '@/components/shared/ProspectusCardArt';
import {
  LifePreviewCard,
  PatronMessageBlock,
  SectionIntro,
} from '@/components/student-life/shared';
import SportActivityVideo from '@/components/explore/SportActivityVideo';
import { getHeadOfGames, getSports } from '@/i18n/content';

const SPORT_ART: Record<string, ProspectusArtKey> = {
  volleyball: 'volleyball',
  netball: 'netball',
  basketball: 'basketball',
  hockey: 'hockey',
  athletics: 'athletics',
  handball: 'handball',
  football: 'athletics',
  'table-tennis': 'badminton',
  badminton: 'badminton',
};

/** Campus / activity photos for pathway-style sport cards. */
const SPORT_PHOTOS: Record<string, { src: string; alt: string }> = {
  volleyball: {
    src: '/images/sports/volleyball-team-1.jpg',
    alt: 'Mumbi Girls volleyball team with their patron on the school grounds',
  },
  netball: {
    src: '/images/school/hero-assembly.jpg',
    alt: 'Students assembled on the school grounds',
  },
  basketball: {
    src: '/images/school/gallery-campus-parade.jpg',
    alt: 'Open campus grounds used for afternoon games',
  },
  hockey: {
    src: '/images/school/hero-assembly.jpg',
    alt: 'School grounds used for field sports and drills',
  },
  athletics: {
    src: '/images/school/gallery-campus-parade.jpg',
    alt: 'Parade and athletics ground at Mumbi Girls',
  },
  handball: {
    src: '/images/school/hero-assembly.jpg',
    alt: 'Campus assembly area near games facilities',
  },
  football: {
    src: '/images/sports/football.jpg',
    alt: 'Mumbi Girls football team with coaches on the school grounds',
  },
  'table-tennis': {
    src: '/images/sports/table-tennis.jpg',
    alt: 'Table tennis learners and coaches at Mumbi Girls',
  },
  badminton: {
    src: '/images/sports/badminton.jpg',
    alt: 'Badminton learners and coaches at Mumbi Girls',
  },
};

export default function SportsSection() {
  const { locale, dict } = useLocale();
  const e = dict.explore;
  const sports = useMemo(() => getSports(locale), [locale]);
  const headOfGames = useMemo(() => getHeadOfGames(locale), [locale]);

  return (
      <section
        id="sports"
        aria-labelledby="sports-heading"
        className="scroll-mt-28"
      >
        <SectionIntro
          id="sports"
          kicker={e.sportsKicker}
          title={e.sportsHeading}
          description={e.sportsIntro}
        />

        <aside
          data-reveal=""
          aria-label={`${headOfGames.role}, ${headOfGames.name}`}
          className="mb-8 border border-t-2 border-slate-200 border-t-primary bg-white/70 p-5 sm:p-7"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
            {fill(e.messageFrom, { role: headOfGames.role })}
          </p>
          <h3 className="mt-2 font-serif text-xl font-bold text-slate-900 sm:text-2xl">
            {headOfGames.name}
          </h3>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            {headOfGames.message.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </aside>

        <SpotlightCardGroup
          cardCount={sports.length}
          role="list"
          aria-label={e.sportsAria}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {sports.map((sport, index) => {
            const activityPhoto =
              sport.imageSrc != null
                ? {
                    src: sport.imageSrc,
                    alt: SPORT_PHOTOS[sport.id]?.alt ?? `${sport.name} activity`,
                  }
                : undefined;

            return (
              <article
                key={sport.id}
                role="listitem"
                data-reveal=""
                data-reveal-delay={index % 3 > 0 ? String(index % 3) : undefined}
                className="h-full"
              >
                <LifePreviewCard
                  index={index}
                  code={sport.category}
                  title={sport.name}
                  description={sport.description}
                  photo={SPORT_PHOTOS[sport.id] ?? activityPhoto}
                  artKind={SPORT_ART[sport.id] ?? 'athletics'}
                  chipsLabel={e.coachPatron}
                  chips={[sport.patron, sport.meetingDay]}
                  footer={
                    <>
                      <PatronMessageBlock
                        label={e.patronMessageLabel}
                        patron={sport.patron}
                        role={sport.name}
                        message={sport.patronMessage}
                        image={sport.patronImage}
                        gender={sport.patronGender}
                        variant="compact"
                      />

                      {sport.videoSrc && activityPhoto ? (
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-bg">
                            <Image
                              src={activityPhoto.src}
                              alt={activityPhoto.alt}
                              width={960}
                              height={540}
                              className="aspect-video h-full w-full object-cover"
                            />
                          </div>
                          <SportActivityVideo
                            src={sport.videoSrc}
                            label={`${sport.name} activity video`}
                            endSeconds={32}
                            className="h-full"
                          />
                        </div>
                      ) : sport.videoSrc ? (
                        <SportActivityVideo
                          src={sport.videoSrc}
                          label={`${sport.name} activity video`}
                          endSeconds={32}
                        />
                      ) : sport.mediaNote ? (
                        <div className="mt-4 overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-slate-bg/80">
                          <div className="flex aspect-video items-center justify-center px-4 text-center">
                            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
                              {sport.mediaNote || e.videoComingSoon}
                            </p>
                          </div>
                        </div>
                      ) : null}

                      {sport.gallerySrcs && sport.gallerySrcs.length > 0 ? (
                        <div className="mt-4 grid grid-cols-3 gap-2">
                          {sport.gallerySrcs.map((src, galleryIndex) => (
                            <div
                              key={src}
                              className="overflow-hidden rounded-xl border border-slate-200 bg-slate-bg"
                            >
                              <Image
                                src={src}
                                alt={`${sport.name} team photo ${galleryIndex + 1}`}
                                width={480}
                                height={360}
                                className="aspect-[4/3] w-full object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </>
                  }
                />
              </article>
            );
          })}
        </SpotlightCardGroup>
      </section>
  );
}
