'use client';

import { useRef, type CSSProperties } from 'react';
import KcseCountUp from '@/components/shared/KcseCountUp';
import {
  KCSE_BAR_DURATION_MS,
  KCSE_ROW_STAGGER_MS,
  useScrollRevealOnce,
} from '@/components/shared/useScrollRevealOnce';
import { KCSE_TARGET_ACCENT, kcseYearColor } from '@/lib/kcse-year-colors';
import {
  ABOUT_KCSE_MEAN_SCALE,
  aboutKcseMeans,
} from '@/data/mock-school-data';

type Labels = {
  caption: string;
  year: string;
  mean: string;
  note: string;
  result: string;
  target: string;
};

export default function KcseMeansTrendTable({ labels }: { labels: Labels }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { phase, progressFor } = useScrollRevealOnce(rootRef, {
    itemCount: aboutKcseMeans.length,
  });

  return (
    <div
      ref={rootRef}
      data-kcse-means=""
      data-kcse-reveal=""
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
            const color = kcseYearColor(row.year);

            return (
              <tr
                key={row.year}
                className={`kcse-mean-row kcse-reveal-row ${isTarget ? 'bg-primary/[0.04]' : 'bg-white'}`}
                style={
                  {
                    '--row-delay': `${index * KCSE_ROW_STAGGER_MS}ms`,
                    '--bar-delay': `${index * KCSE_ROW_STAGGER_MS}ms`,
                    '--bar-duration': `${KCSE_BAR_DURATION_MS}ms`,
                    '--kcse-year-bar': color.bar,
                  } as CSSProperties
                }
              >
                <th
                  scope="row"
                  className="px-4 py-3.5 font-serif font-bold text-slate-900 sm:px-5"
                >
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: color.bar }}
                      aria-hidden="true"
                    />
                    {row.year}
                  </span>
                </th>
                <td
                  className="px-4 py-3.5 text-right font-semibold sm:px-5"
                  style={{ color: color.ink }}
                >
                  <KcseCountUp value={row.meanLabel} progress={progressFor(index)} />
                </td>
                <td className="px-4 py-3.5 sm:px-5">
                  {isTarget ? (
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em]"
                      style={{ color: color.ink }}
                    >
                      <span
                        className="inline-block h-3 w-0.5 shrink-0"
                        style={{ backgroundColor: KCSE_TARGET_ACCENT }}
                        aria-hidden="true"
                      />
                      {labels.target}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-600">{labels.result}</span>
                  )}
                </td>
                <td className="hidden w-[40%] py-3.5 pr-4 sm:table-cell sm:pr-5">
                  <div className="relative h-2 w-full bg-slate-100" aria-hidden="true">
                    <div
                      className="kcse-bar kcse-mean-bar relative h-2 origin-left"
                      data-bar-kind={isTarget ? 'target' : 'result'}
                      style={{
                        width,
                        backgroundColor: color.bar,
                      }}
                    >
                      {isTarget ? (
                        <span
                          className="absolute top-1/2 right-0 h-3 w-0.5 -translate-y-1/2"
                          style={{ backgroundColor: KCSE_TARGET_ACCENT }}
                        />
                      ) : null}
                    </div>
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
