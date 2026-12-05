'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';

export type RevealPhase = 'static' | 'playing' | 'done';

export const KCSE_ROW_STAGGER_MS = 140;
export const KCSE_BAR_DURATION_MS = 1000;
export const KCSE_COUNT_DURATION_MS = 1000;

export function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

/**
 * Plays a scroll-into-view reveal once. Starts in `static` so SSR / no-JS /
 * crawlers receive final values. `prefers-reduced-motion` never leaves static.
 * Pass `replayKey` (e.g. a selected year) to replay counts after the first view.
 */
export function useScrollRevealOnce(
  ref: RefObject<HTMLElement | null>,
  options?: {
    durationMs?: number;
    staggerMs?: number;
    itemCount?: number;
    replayKey?: string | number;
    threshold?: number;
  },
) {
  const durationMs = options?.durationMs ?? KCSE_COUNT_DURATION_MS;
  const staggerMs = options?.staggerMs ?? KCSE_ROW_STAGGER_MS;
  const itemCount = options?.itemCount ?? 1;
  const threshold = options?.threshold ?? 0.35;
  const replayKey = options?.replayKey;

  const [phase, setPhase] = useState<RevealPhase>('static');
  const [elapsed, setElapsed] = useState(0);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!root || !('IntersectionObserver' in window)) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;

    let played = false;
    const start = () => {
      if (played) return;
      played = true;
      setElapsed(0);
      setPhase('playing');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.disconnect();
          start();
          break;
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    );

    observer.observe(root);

    const handleMotion = () => {
      if (!motion.matches) return;
      observer.disconnect();
      setPhase('static');
    };
    motion.addEventListener('change', handleMotion);

    return () => {
      observer.disconnect();
      motion.removeEventListener('change', handleMotion);
    };
  }, [ref, threshold]);

  const prevReplayKey = useRef(replayKey);
  useEffect(() => {
    if (!hasPlayed) {
      prevReplayKey.current = replayKey;
      return;
    }
    if (replayKey === undefined || replayKey === prevReplayKey.current) return;
    prevReplayKey.current = replayKey;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setElapsed(0);
    setPhase('playing');
  }, [replayKey, hasPlayed]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const startedAt = performance.now();
    const total = Math.max(0, itemCount - 1) * staggerMs + durationMs;
    let frame = requestAnimationFrame(function tick(now) {
      const next = now - startedAt;
      setElapsed(next);
      if (next < total) {
        frame = requestAnimationFrame(tick);
      } else {
        setHasPlayed(true);
        setPhase('done');
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [phase, durationMs, staggerMs, itemCount]);

  const progressFor = (index: number) => {
    if (phase === 'static' || phase === 'done') return 1;
    const t = (elapsed - index * staggerMs) / durationMs;
    return easeOutCubic(Math.min(1, Math.max(0, t)));
  };

  return { phase, elapsed, progressFor };
}
