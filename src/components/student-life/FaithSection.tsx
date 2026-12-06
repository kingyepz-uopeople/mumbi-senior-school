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

// School-designed circular seals, based on the official Mumbi Girls Senior
// School logo in public/images/mumbi-logo.png (same option A style as the
// Journalism Club crest). No official high-resolution national-body mark
// was used: the KSCF badge on kscf.org is official but only 188×173 and
// jagged (https://kscf.org/wp-content/uploads/2024/09/logokscf.png, Wayback
// capture 2024-12-20); Kenya Young Christian Students (KYCS, the real
// national Catholic student movement at kenyaycs.org, now offline) had no
// clean high-res emblem. Side icons are UXWing only:
//   https://uxwing.com/christian-cross-icon/
// Arabic on the Muslim seal should still be confirmed by a Muslim patron
// or teacher before that mark is treated as final.
const FAITH_LOGOS: Record<
  string,
  { src: string; alt: string; width: number; height: number }
> = {
  cu: {
    src: '/images/clubs/mumbi-christian-union.png',
    alt: 'Mumbi Girls Senior School Christian Union crest',
    width: 800,
    height: 800,
  },
  ca: {
    src: '/images/clubs/mumbi-catholic-association.png',
    alt: 'Mumbi Girls Senior School Catholic Association crest',
    width: 800,
    height: 800,
  },
  muslim: {
    src: '/images/clubs/mumbi-muslim-student-association.png',
    alt: 'Mumbi Girls Senior School Muslim Student Association crest',
    width: 800,
    height: 800,
  },
};

/** Editorial band of patron messages. Hidden when every group has no text.
 *  The Muslim association has no patron, so it is never included. */
function PatronBand({
  heading,
  label,
  groups,
}: {
  heading: string;
  label: string;
  groups: {
    id: string;
    name: string;
    patron: string;
    message?: string[] | null;
    patronImage?: string;
    patronGender?: 'female' | 'male';
  }[];
}) {
  const withMessage = groups.flatMap((group) => {
    if (group.id === 'muslim' || !group.message?.length) return [];
    return [{ ...group, message: group.message }];
  });
  if (withMessage.length === 0) return null;

  return (
    <section
      aria-label={heading}
      className="mt-12 border-y border-slate-200 bg-white px-5 py-10 sm:px-10 sm:py-14"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
        {heading}
      </p>
      <div className="mt-8 grid gap-5 lg:grid-cols-2 lg:gap-6">
        {withMessage.map((group) => (
          <PatronMessageBlock
            key={group.id}
            label={label}
            patron={group.patron}
            role={group.name}
            message={group.message}
            image={group.patronImage}
            gender={group.patronGender}
            variant="band"
          />
        ))}
      </div>
    </section>
  );
}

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
              logo={FAITH_LOGOS[group.id]}
              crestFill={Boolean(FAITH_LOGOS[group.id])}
              chipsLabel={e.patron}
              chips={[group.patron, group.meetingDay]}
            />
          </article>
        ))}
      </SpotlightCardGroup>

      <PatronBand
        heading={e.patronMessagesHeading}
        label={e.patronMessageLabel}
        groups={faithGroups.map((group) => ({
          id: group.id,
          name: group.name,
          patron: group.patron,
          message: group.patronMessage,
          patronImage: group.patronImage,
          patronGender: group.patronGender,
        }))}
      />
    </section>
  );
}
