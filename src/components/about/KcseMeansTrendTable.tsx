'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ABOUT_KCSE_MEAN_SCALE,
  aboutKcseMeans,
} from '@/data/mock-school-data';

const ROW_STAGGER_MS = 140;
const BAR_DURATION_MS = 1000;
const COUNT_DURATION_MS = 1000;

type Phase = 'static' | 'pending' | 'playing' | 'done';

type Labels = {
  caption: string;
  year: string;
  mean: string;
  note: string;
  result: string;
  target: string;
};

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

function rowProgress(index: number, elapsed: number): number {
  const t = (elapsed - index * ROW_STAGGER_MS) / COUNT_DURATION_MS;
  return easeOutCubic(Math.min(1, Math.max(0, t)));
}

function displayMean(
  row: (typeof aboutKcseMeans)[number],
  phase: Phase,
  elapsed: number,
  index: number,
): string {
  if (phase === 'static' || phase === 'done') return row.meanLabel;
  if (phase === 'pending') {
    return row.kind === 'target' ? '0.0' : '0.00';
  }
  const progress = rowProgress(index, elapsed);
  const value = row.barValue * progress;
  if (row.kind === 'target') {
    return progress >= 1 ? row.meanLabel : value.toFixed(1);
  }
  return value.toFixed(2);
}

export default function KcseMeansTrendTable({ labels }: { labels: Labels }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>('static');
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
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
      { threshold: 0.35, rootMargin: '0px 0px -8% 0px' },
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
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    const startedAt = performance.now();
    const total = (aboutKcseMeans.length - 1) * ROW_STAGGER_MS + COUNT_DURATION_MS;
    let frame = requestAnimationFrame(function tick(now) {
      const next = now - startedAt;
      setElapsed(next);
      if (next < total) {
        frame = requestAnimationFrame(tick);
      } else {
        setPhase('done');
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  return (
    <div
      ref={rootRef}
      data-kcse-means=""
      data-state={phase}
      className="max-w-3xl overflow-hidden border border-t-2 border-slate-200 border-t-primary bg-white"
    >
      <table className="w-full border-collapse text-left tabular-nums">
        <caption className="sr-only">{labels.caption}</caption>
        <thead>
          <tr className="bg-primary-dark text-xs font-semibold uppercase tracking-[0.08em] text-white">
            <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
              {labels.year}
            </th>
            <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-5">
              {labels.mean}
            </th>
            <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
              {labels.note}
            </th>
            <th
              scope="col"
              className="hidden px-4 py-3 font-semibold sm:table-cell sm:px-5"
            >
              <span className="sr-only">{labels.mean}</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 text-sm text-slate-800">
          {aboutKcseMeans.map((row, index) => {
            const width = `${Math.min(100, (row.barValue / ABOUT_KCSE_MEAN_SCALE) * 100)}%`;
            const isTarget = row.kind === 'target';
            const visibleMean = displayMean(row, phase, elapsed, index);

            return (
              <tr
                key={row.year}
                className={`kcse-mean-row ${isTarget ? 'bg-primary/[0.04]' : 'bg-white'}`}
                style={
                  {
                    '--row-delay': `${index * ROW_STAGGER_MS}ms`,
                    '--bar-delay': `${index * ROW_STAGGER_MS}ms`,
                    '--bar-duration': `${BAR_DURATION_MS}ms`,
                  } as CSSProperties
                }
              >
                <th
                  scope="row"
                  className="px-4 py-3.5 font-serif font-bold text-slate-900 sm:px-5"
                >
                  {row.year}
                </th>
                <td className="px-4 py-3.5 text-right font-semibold text-primary sm:px-5">
                  <span className="sr-only">{row.meanLabel}</span>
                  <span
                    aria-hidden="true"
                    className="relative inline-block min-w-[4.5ch] text-right tabular-nums"
                  >
                    <span className="invisible">{row.meanLabel}</span>
                    <span className="absolute inset-0 text-right">{visibleMean}</span>
                  </span>
                </td>
                <td className="px-4 py-3.5 sm:px-5">
                  {isTarget ? (
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                      {labels.target}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-600">{labels.result}</span>
                  )}
                </td>
                <td className="hidden w-[40%] py-3.5 pr-4 sm:table-cell sm:pr-5">
                  <div className="h-2 w-full bg-slate-100" aria-hidden="true">
                    <div
                      className={
                        isTarget
                          ? 'kcse-mean-bar h-2 origin-left bg-primary/45'
                          : 'kcse-mean-bar h-2 origin-left bg-primary'
                      }
                      style={{ width }}
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
