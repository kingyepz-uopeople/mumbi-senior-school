'use client';

import { useRef, type CSSProperties } from 'react';
import KcseCountUp from '@/components/shared/KcseCountUp';
import {
  KCSE_BAR_DURATION_MS,
  KCSE_ROW_STAGGER_MS,
  useScrollRevealOnce,
} from '@/components/shared/useScrollRevealOnce';
import { formatCPlusShare, kcseReports, type KcseReport } from '@/data/kcse';
import { useLocale } from '@/i18n/locale-context';
import { kcseYearColor } from '@/lib/kcse-year-colors';

function sumGrades(report: KcseReport, targets: readonly string[]): number {
  return report.grades
    .filter((g) => targets.includes(g.grade))
    .reduce((sum, g) => sum + g.count, 0);
}

export default function KcseMultiYearTable({
  selectedYear,
  onSelectYear,
}: {
  selectedYear: number;
  onSelectYear?: (year: number) => void;
}) {
  const { dict } = useLocale();
  const rootRef = useRef<HTMLElement>(null);
  const { phase, progressFor } = useScrollRevealOnce(rootRef, {
    itemCount: kcseReports.length,
    threshold: 0.25,
  });

  return (
    <section
      ref={rootRef}
      id="kcse-multi-year"
      data-kcse-reveal=""
      data-state={phase}
      aria-labelledby="kcse-multi-year-heading"
      className="bg-surface border-t border-b border-slate-200 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-1.5">
            {dict.academics.fourYearTrend}
          </p>
          <h2
            id="kcse-multi-year-heading"
            className="font-serif text-2xl sm:text-3xl font-bold text-slate-900"
          >
            {dict.academics.multiYearSummary}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            {dict.academics.multiYearBody}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-sm shadow-xs overflow-x-auto">
          <table className="w-full min-w-[680px] text-left border-collapse tabular-nums">
            <thead>
              <tr className="bg-primary-dark text-white text-xs uppercase tracking-[0.08em]">
                <th scope="col" className="py-3.5 px-4 font-semibold sticky left-0 bg-primary-dark z-10">
                  {dict.academics.year}
                </th>
                <th scope="col" className="py-3.5 px-4 font-semibold text-right">
                  {dict.academics.entry}
                </th>
                <th scope="col" className="py-3.5 px-4 font-semibold text-center">
                  {dict.academics.meanGrade}
                </th>
                <th scope="col" className="py-3.5 px-4 font-semibold text-right">
                  {dict.academics.meanPoints}
                </th>
                <th scope="col" className="py-3.5 px-4 font-semibold text-right">
                  C+ &amp; Above
                </th>
                <th scope="col" className="py-3.5 px-4 font-semibold text-right">
                  A / A-
                </th>
                <th scope="col" className="py-3.5 px-4 font-semibold text-right">
                  B+ / B / B-
                </th>
                <th scope="col" className="py-3.5 px-4 font-semibold text-right">
                  C+
                </th>
                <th scope="col" className="py-3.5 px-4 font-semibold text-right">
                  C / C-
                </th>
                <th scope="col" className="py-3.5 px-4 font-semibold text-right">
                  D+ &amp; Below
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm text-slate-800">
              {kcseReports.map((report, index) => {
                const isSelected = report.year === selectedYear;
                const aCount = sumGrades(report, ['A', 'A-']);
                const bCount = sumGrades(report, ['B+', 'B', 'B-']);
                const cPlusCount = sumGrades(report, ['C+']);
                const cCount = sumGrades(report, ['C', 'C-']);
                const dAndBelowCount = sumGrades(report, ['D+', 'D', 'D-', 'E']);
                const color = kcseYearColor(report.year);
                const barWidth = `${Math.min(100, (report.meanPoints / 12) * 100)}%`;
                const delay = {
                  '--row-delay': `${index * KCSE_ROW_STAGGER_MS}ms`,
                  '--bar-delay': `${index * KCSE_ROW_STAGGER_MS}ms`,
                  '--bar-duration': `${KCSE_BAR_DURATION_MS}ms`,
                } as CSSProperties;
                const p = progressFor(index);

                return (
                  <tr
                    key={report.year}
                    className={`kcse-reveal-row ${
                      isSelected
                        ? 'bg-blue-50/70 font-medium'
                        : 'hover:bg-slate-50 transition-colors'
                    }`}
                    style={delay}
                  >
                    <th
                      scope="row"
                      className={`py-3.5 px-4 font-serif font-bold sticky left-0 z-10 ${
                        isSelected ? 'bg-blue-50 text-primary-dark' : 'bg-white text-slate-900'
                      }`}
                    >
                      {onSelectYear ? (
                        <button
                          type="button"
                          onClick={() => onSelectYear(report.year)}
                          className="inline-flex items-center gap-2 hover:text-primary hover:underline underline-offset-4 cursor-pointer"
                        >
                          <span
                            className="size-2 shrink-0 rounded-full"
                            style={{ backgroundColor: color.bar }}
                            aria-hidden="true"
                          />
                          <span>{report.year}</span>
                          {isSelected && (
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#C22F2F]"
                              aria-label={dict.academics.currentlySelected}
                            />
                          )}
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-2">
                          <span
                            className="size-2 shrink-0 rounded-full"
                            style={{ backgroundColor: color.bar }}
                            aria-hidden="true"
                          />
                          {report.year}
                        </span>
                      )}
                    </th>
                    <td className="py-3.5 px-4 text-right">
                      <KcseCountUp value={String(report.candidateCount)} progress={p} />
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center justify-center min-w-8 px-2 py-0.5 rounded-sm bg-blue-50 text-primary-dark font-bold text-xs border border-blue-200">
                        {report.meanGrade}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-semibold" style={{ color: color.ink }}>
                      <span className="inline-flex items-center justify-end gap-2">
                        <KcseCountUp value={report.meanPoints.toFixed(4)} progress={p} />
                        <span className="hidden sm:inline-block h-1.5 w-16 bg-slate-100" aria-hidden="true">
                          <span
                            className="kcse-bar block h-1.5 origin-left"
                            style={{ width: barWidth, backgroundColor: color.bar }}
                          />
                        </span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <KcseCountUp value={String(report.cPlusOrHigher)} progress={p} />{' '}
                      <span className="text-xs text-slate-500">({formatCPlusShare(report)})</span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <KcseCountUp value={String(aCount)} progress={p} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <KcseCountUp value={String(bCount)} progress={p} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <KcseCountUp value={String(cPlusCount)} progress={p} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <KcseCountUp value={String(cCount)} progress={p} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <KcseCountUp value={String(dAndBelowCount)} progress={p} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
