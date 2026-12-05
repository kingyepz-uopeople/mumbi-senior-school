'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { ArrowRight } from '@/components/icons';
import LocaleLink from '@/i18n/LocaleLink';
import ProspectusCardArt, {
  type ProspectusArtKey,
} from '@/components/shared/ProspectusCardArt';
import {
  type PatronGender,
  resolvePatronAvatar,
} from '@/lib/patron-avatar';

export function SectionIntro({
  id,
  kicker,
  title,
  description,
  note,
}: {
  id: string;
  kicker: string;
  title: string;
  description: string;
  note?: string;
}) {
  return (
    <div data-reveal="" className="mb-8 max-w-3xl">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
        {kicker}
      </p>
      <h2
        id={`${id}-heading`}
        className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl"
      >
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
        {description}
      </p>
      {note ? (
        <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
          {note}
        </p>
      ) : null}
    </div>
  );
}

export function CardShell({
  href,
  children,
}: {
  href?: string;
  children: ReactNode;
}) {
  if (href) {
    return (
      <LocaleLink
        href={href}
        data-card-cycle
        className="pathway-preview-card explore-card-link h-full no-underline"
      >
        {children}
      </LocaleLink>
    );
  }
  return (
    <div data-card-cycle className="pathway-preview-card h-full">
      {children}
    </div>
  );
}

export function LifePreviewCard({
  index,
  code,
  title,
  description,
  photo,
  artKind,
  logo,
  crestFill,
  chipsLabel,
  chips,
  footer,
  href,
  hrefLabel,
}: {
  index: number;
  code: string;
  title: string;
  description: string;
  photo?: { src: string; alt: string };
  artKind?: ProspectusArtKey;
  logo?: { src: string; alt: string; width: number; height: number };
  /** When set, the crest or line art fills the whole media header on a light panel, and the title sits below it. */
  crestFill?: boolean;
  chipsLabel?: string;
  chips?: string[];
  footer?: ReactNode;
  /** When set, the whole card is one link to this destination. */
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <CardShell href={href}>
      <div
        className={
          crestFill ? 'pathway-preview-photo club-crest-media' : 'pathway-preview-photo'
        }
      >
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
            className="pathway-preview-image object-cover"
          />
        ) : crestFill ? (
          <span className="club-crest-fill">
            {logo ? (
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                quality={95}
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                className="club-crest-image"
              />
            ) : artKind ? (
              <ProspectusCardArt
                kind={artKind}
                className="h-full w-full max-h-full max-w-full"
              />
            ) : null}
          </span>
        ) : (
          <span className="pathway-photo-placeholder" aria-hidden="true">
            <span className="pathway-placeholder-orbit" />
            <span className="pathway-placeholder-mark" />
            {logo ? (
              <span className="club-crest-frame">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  quality={95}
                  sizes="160px"
                  className="club-crest-image"
                />
              </span>
            ) : artKind ? (
              <ProspectusCardArt
                kind={artKind}
                className="absolute inset-0 m-auto h-24 w-32 opacity-90 brightness-0 invert"
              />
            ) : null}
          </span>
        )}
        {crestFill ? null : (
          <span
            className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-slate-900/15 to-transparent"
            aria-hidden="true"
          />
        )}
        <span className="absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2">
          <span className="pathway-preview-code">
            {String(index + 1).padStart(2, '0')} · {code}
          </span>
        </span>
        {crestFill ? null : (
          <span className="absolute inset-x-5 bottom-3.5">
            <span className="block font-serif text-xl font-bold leading-snug text-white drop-shadow-sm sm:text-[1.35rem]">
              {title}
            </span>
            <span className="pathway-preview-underline mt-1.5" aria-hidden="true" />
          </span>
        )}
      </div>

      <div className="pathway-preview-body">
        {crestFill ? (
          <div className="mb-3">
            <h3 className="font-serif text-xl font-bold leading-snug text-slate-900 sm:text-[1.35rem]">
              {title}
            </h3>
            <span
              className="pathway-preview-underline club-crest-underline mt-1.5"
              aria-hidden="true"
            />
          </div>
        ) : null}
        <p className="text-sm leading-relaxed text-slate-600">{description}</p>
        {footer}
        {chipsLabel && chips && chips.length > 0 ? (
          <div className="mt-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
              {chipsLabel}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {chips.map((chip) => (
                <span key={chip} className="subject-chip">
                  {chip}
                </span>
              ))}
            </div>
          </div>
        ) : null}
        {href && hrefLabel ? (
          <span className="explore-card-cta mt-5 text-sm font-semibold text-primary">
            {hrefLabel}
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </span>
        ) : null}
      </div>
    </CardShell>
  );
}

export function PatronAvatar({
  patron,
  image,
  gender,
  size = 'md',
}: {
  patron: string;
  image?: string | null;
  gender?: PatronGender | null;
  size?: 'sm' | 'md';
}) {
  const avatar = resolvePatronAvatar({ patron, image, gender });
  const dim = size === 'sm' ? 'size-7' : 'size-11';
  const px = size === 'sm' ? 28 : 44;

  if (avatar.kind === 'photo' || avatar.kind === 'icon') {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- local SVG or patron portrait in a fixed circle
      <img
        src={avatar.src}
        alt="Patron avatar"
        width={px}
        height={px}
        className={`${dim} shrink-0 rounded-full object-cover`}
      />
    );
  }

  return (
    <span
      className={`${dim} inline-flex shrink-0 items-center justify-center rounded-full bg-primary font-semibold tracking-wide text-white ${size === 'sm' ? 'text-[0.65rem]' : 'text-[0.8rem]'}`}
      aria-hidden="true"
    >
      {avatar.initials}
    </span>
  );
}

export function PatronMessageBlock({
  label,
  patron,
  role,
  message,
  image,
  gender,
  variant = 'compact',
}: {
  label: string;
  patron: string;
  role?: string;
  message?: string[] | null;
  image?: string | null;
  gender?: PatronGender | null;
  variant?: 'band' | 'compact';
}) {
  if (!message || message.length === 0) return null;

  const compact = variant === 'compact';

  return (
    <aside
      className={
        compact
          ? 'mt-4 rounded-xl border border-[rgb(219_228_239/95%)] bg-white px-3.5 py-3 shadow-[0_6px_24px_-8px_rgb(15_23_42/8%),0_1px_3px_rgb(15_23_42/4%)]'
          : 'rounded-[1.25rem] border border-[rgb(219_228_239/95%)] bg-white px-6 py-6 shadow-[0_6px_24px_-8px_rgb(15_23_42/8%),0_1px_3px_rgb(15_23_42/4%)] sm:px-8 sm:py-7'
      }
    >
      <div className={compact ? 'flex items-center gap-2.5' : 'flex items-center gap-3.5'}>
        <PatronAvatar
          patron={patron}
          image={image}
          gender={gender}
          size={compact ? 'sm' : 'md'}
        />
        <p
          className={
            compact
              ? 'text-[10px] font-bold uppercase tracking-[0.12em] text-primary'
              : 'text-[11px] font-bold uppercase tracking-[0.12em] text-primary'
          }
        >
          {label}
        </p>
      </div>
      <div
        className={
          compact
            ? 'mt-2.5 space-y-2 font-serif text-sm leading-relaxed text-slate-700'
            : 'mt-4 space-y-3 font-serif text-lg leading-snug text-slate-800 sm:text-xl'
        }
      >
        {message.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>
      <div
        className={
          compact
            ? 'mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 border-t border-slate-200 pt-2.5 text-xs'
            : 'mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-slate-200 pt-4 text-sm'
        }
      >
        <span className="font-semibold text-slate-900">{patron}</span>
        {role ? <span className="text-slate-500">{role}</span> : null}
      </div>
    </aside>
  );
}
