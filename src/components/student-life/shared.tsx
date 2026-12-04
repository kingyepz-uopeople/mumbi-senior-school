'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { ArrowRight } from '@/components/icons';
import LocaleLink from '@/i18n/LocaleLink';
import ProspectusCardArt, {
  type ProspectusArtKey,
} from '@/components/shared/ProspectusCardArt';

export function SectionIntro({
  id,
  kicker,
  title,
  description,
}: {
  id: string;
  kicker: string;
  title: string;
  description: string;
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
  logo?: { src: string; alt: string };
  chipsLabel?: string;
  chips?: string[];
  footer?: ReactNode;
  /** When set, the whole card is one link to this destination. */
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <CardShell href={href}>
      <div className="pathway-preview-photo">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
            className="pathway-preview-image object-cover"
          />
        ) : (
          <span className="pathway-photo-placeholder" aria-hidden="true">
            <span className="pathway-placeholder-orbit" />
            <span className="pathway-placeholder-mark" />
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logo.src}
                alt=""
                width={160}
                height={112}
                className="absolute inset-0 m-auto max-h-24 max-w-[78%] w-auto object-contain drop-shadow-md sm:max-h-28"
              />
            ) : artKind ? (
              <ProspectusCardArt
                kind={artKind}
                className="absolute inset-0 m-auto h-24 w-32 opacity-90 brightness-0 invert"
              />
            ) : null}
          </span>
        )}
        <span
          className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-slate-900/15 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="pathway-preview-code">
            {String(index + 1).padStart(2, '0')} · {code}
          </span>
        </span>
        <span className="absolute inset-x-5 bottom-3.5">
          <span className="block font-serif text-xl font-bold leading-snug text-white drop-shadow-sm sm:text-[1.35rem]">
            {title}
          </span>
          <span className="pathway-preview-underline mt-1.5" aria-hidden="true" />
        </span>
      </div>

      <div className="pathway-preview-body">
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

export function PatronMessageBlock({
  label,
  patron,
  message,
}: {
  label: string;
  patron: string;
  message?: string[] | null;
}) {
  if (!message || message.length === 0) return null;
  return (
    <aside className="mt-4 border border-slate-200 border-l-2 border-l-primary bg-slate-bg/70 px-3.5 py-3">
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
        {label}
      </p>
      <p className="mt-1 text-xs font-semibold text-slate-800">{patron}</p>
      <div className="mt-2 space-y-2 text-sm leading-relaxed text-slate-600">
        {message.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>
    </aside>
  );
}
