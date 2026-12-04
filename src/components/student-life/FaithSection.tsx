'use client';

import { useMemo } from 'react';
import { useLocale } from '@/i18n/locale-context';
import SpotlightCardGroup from '@/components/shared/SpotlightCardGroup';
import { type ProspectusArtKey } from '@/components/shared/ProspectusCardArt';
import { LifePreviewCard, SectionIntro } from '@/components/student-life/shared';
import { getFaithGroups } from '@/i18n/content';

const FAITH_ART: Record<string, ProspectusArtKey> = {
  cu: 'christian-union',
  ca: 'catholic-association',
  muslim: 'muslim-association',
};

/** Editorial band of patron messages. Hidden when every group has no text.
 *  The Muslim association has no patron, so it is never included. */
function PatronBand({
  heading,
  groups,
}: {
  heading: string;
  groups: {
    id: string;
    name: string;
    patron: string;
    message?: string[] | null;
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
      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {withMessage.map((group) => {
          const [lead, ...rest] = group.message;
          return (
            <figure key={group.id} className="m-0">
              <p
                className="font-serif text-6xl leading-none text-primary/25"
                aria-hidden="true"
              >
                &ldquo;
              </p>
              <blockquote className="m-0 -mt-4 font-serif text-xl leading-snug text-slate-900 sm:text-2xl">
                {lead}
              </blockquote>
              {rest.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 30)}
                  className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
              <figcaption className="mt-5 flex items-center gap-3 text-sm">
                <span className="h-0.5 w-8 bg-primary" aria-hidden="true" />
                <span className="font-semibold text-slate-900">
                  {group.patron}
                </span>
                <span className="text-slate-500">{group.name}</span>
              </figcaption>
            </figure>
          );
        })}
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
              chipsLabel={e.patron}
              chips={[group.patron, group.meetingDay]}
            />
          </article>
        ))}
      </SpotlightCardGroup>

      <PatronBand
        heading={e.patronMessagesHeading}
        groups={faithGroups.map((group) => ({
          id: group.id,
          name: group.name,
          patron: group.patron,
          message: group.patronMessage,
        }))}
      />
    </section>
  );
}
