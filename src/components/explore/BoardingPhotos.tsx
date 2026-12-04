'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { Camera, ChevronLeft, ChevronRight, X } from '@/components/icons';
import { fill } from '@/i18n/fill';
import { useLocale } from '@/i18n/locale-context';

/**
 * "View photos" button for the boarding area. The photos are only shown after
 * a click, in an accessible viewer: Esc closes it, arrow keys move between
 * photos, Tab stays inside the dialog, and focus returns to the button.
 */
export default function BoardingPhotos() {
  const { dict } = useLocale();
  const e = dict.explore;
  const c = dict.common;

  const photos = [
    {
      src: '/images/school/boarding-1.jpg',
      label: e.boardingPhoto1Label,
      caption: e.boardingPhoto1Caption,
      alt: e.boardingPhoto1Alt,
    },
    {
      src: '/images/school/boarding-2.jpg',
      label: e.boardingPhoto2Label,
      caption: e.boardingPhoto2Caption,
      alt: e.boardingPhoto2Alt,
    },
    {
      src: '/images/school/school-bus.jpg',
      label: e.boardingPhoto3Label,
      caption: e.boardingPhoto3Caption,
      alt: e.boardingPhoto3Alt,
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const isOpen = activeIndex !== null;
  const count = photos.length;

  const close = useCallback(() => setActiveIndex(null), []);
  const showNext = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i + 1) % count)),
    [count]
  );
  const showPrev = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i - 1 + count) % count)),
    [count]
  );

  useEffect(() => {
    if (!isOpen) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      trigger?.focus();
    };
  }, [isOpen, close, showNext, showPrev]);

  const active = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setActiveIndex(0)}
        aria-haspopup="dialog"
        className="pill-3d-primary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
      >
        <Camera className="size-4 shrink-0" aria-hidden="true" />
        <span>{e.viewPhotos}</span>
        <span className="tabular-nums opacity-80">({count})</span>
      </button>
      <p className="text-sm text-slate-600">{e.viewPhotosHint}</p>

      {active &&
        activeIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            data-dark-surface
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/92 p-3 sm:p-6"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="boarding-viewer-title"
              className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-slate-900"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/15 bg-slate-950 px-4 py-3 sm:px-5">
                <p
                  role="status"
                  aria-live="polite"
                  className="truncate text-xs tabular-nums text-slate-200 sm:text-sm"
                >
                  <strong className="text-white">
                    {fill(e.photoCounter, {
                      current: activeIndex + 1,
                      total: count,
                    })}
                  </strong>
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label={c.close}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative h-[52vh] w-full bg-slate-950 sm:h-[62vh]">
                <Image
                  key={active.src}
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/15 bg-slate-900 p-4 sm:flex-row sm:items-center sm:p-5">
                <h2
                  id="boarding-viewer-title"
                  className="font-serif text-base font-bold leading-snug text-white"
                >
                  <span className="sr-only">{e.photoViewerLabel}: </span>
                  {active.caption}
                </h2>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label={c.previous}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-white/30 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15 sm:flex-none"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{c.previous}</span>
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={c.next}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-blue-50 sm:flex-none"
                  >
                    <span>{c.next}</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
