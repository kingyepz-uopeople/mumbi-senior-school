'use client';

import { useRef, type CSSProperties } from 'react';
import { ArrowDown } from '@/components/icons';
import KcseCountUp from '@/components/shared/KcseCountUp';
import {
  KCSE_BAR_DURATION_MS,
  useScrollRevealOnce,
} from '@/components/shared/useScrollRevealOnce';
import { formatCPlusShare, kcseReports, type KcseReport } from '@/data/kcse';
import { fill } from '@/i18n/fill';
import { useLocale } from '@/i18n/locale-context';
import { kcseYearBarMuted, kcseYearColor } from '@/lib/kcse-year-colors';

interface KcsePerformanceProps {
  report: KcseReport;
  onYearChange: (year: number) => void;
  onViewPerformers: () => void;
}

export default function KcsePerformance({
  report,
  onYearChange,
  onViewPerformers,
}: KcsePerformanceProps) {
  const { dict } = useLocale();
  const { year, meanPoints, meanGrade, candidateCount, cPlusOrHigher, grades, streams, topPerformers } =
    report;
  const cPlusShare = formatCPlusShare(report);
  const largestGradeCount = Math.max(...grades.map((grade) => grade.count));
  const leadingStream = streams[0];
  const topPerformer = topPerformers[0];
  const yearColor = kcseYearColor(year);
  const mutedBar = kcseYearBarMuted(year);

  const highlightsRef = useRef<HTMLDListElement>(null);
  const gradesRef = useRef<HTMLElement>(null);
  const streamsRef = useRef<HTMLElement>(null);

  const highlights = [
    {
      label: dict.academics.schoolMean,
      value: String(meanPoints),
      detail: `Overall grade ${meanGrade}`,
    },
    {
      label: dict.academics.candidates,
      value: String(candidateCount),
      detail: `Across ${streams.length} Form 4 streams`,
    },
    {
      label: dict.academics.cPlusOrHigher,
      value: String(cPlusOrHigher),
      detail: `${cPlusShare} of all candidates`,
    },
    {
      label: dict.academics.highestScore,
      value: String(topPerformer.points),
      detail: `Total points · Grade ${topPerformer.meanGrade}`,
    },
  ];

  const highlightsReveal = useScrollRevealOnce(highlightsRef, {
    itemCount: highlights.length,
    staggerMs: 100,
    replayKey: year,
    threshold: 0.3,
  });
  const gradesReveal = useScrollRevealOnce(gradesRef, {
    itemCount: grades.length,
    staggerMs: 70,
    replayKey: year,
    threshold: 0.25,
  });
  const streamsReveal = useScrollRevealOnce(streamsRef, {
    itemCount: streams.length,
    staggerMs: 90,
    replayKey: year,
    threshold: 0.25,
  });

  return (
    <section
      id="kcse-results"
      aria-labelledby="kcse-results-heading"
      className="scroll-mt-4 border-b border-slate-200 bg-slate-bg py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {fill(dict.academics.performanceKicker, { year })}
            </p>
            <h2 id="kcse-results-heading" className="font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
              {fill(dict.academics.performanceHeading, { year })}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              Mumbi Girls Senior School recorded a mean of {meanPoints} ({meanGrade}). {cPlusOrHigher} of the{' '}
              {candidateCount} candidates earned C+ or higher.
            </p>
          </div>
          <a
            href="#wall-of-fame"
            onClick={onViewPerformers}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-primary bg-white px-5 py-2.5 text-sm font-semibold text-primary hover:bg-blue-50 sm:self-auto"
          >
            {dict.academics.viewTop}
            <ArrowDown className="size-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-7">
          <p
            id="kcse-year-picker-label"
            className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-slate-600"
          >
            {dict.academics.examYear}
          </p>
          <div
            role="group"
            aria-labelledby="kcse-year-picker-label"
            className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3"
          >
            {kcseReports.map((option) => {
              const color = kcseYearColor(option.year);
              const selected = year === option.year;
              return (
                <button
                  key={option.year}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onYearChange(option.year)}
                  className={`rounded-lg border px-3 py-2.5 text-left transition-colors sm:px-4 ${
                    selected
                      ? 'bg-blue-50 text-slate-900 ring-1'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-primary'
                  }`}
                  style={
                    selected
                      ? { borderColor: color.bar, boxShadow: `0 0 0 1px ${color.bar}` }
                      : undefined
                  }
                >
                  <span className="flex items-center gap-2 text-sm font-bold">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: color.bar }}
                      aria-hidden="true"
                    />
                    {fill(dict.home.kcseYear, { year: option.year })}
                  </span>
                  <span className="block text-xs text-slate-600 tabular-nums">
                    {dict.academics.mean} {option.meanPoints} ({option.meanGrade})
                  </span>
                </button>
              );
            })}
          </div>
          <p role="status" className="sr-only">
            Showing {year} KCSE results for {candidateCount} candidates. School mean {meanPoints}, grade{' '}
            {meanGrade}.
          </p>
        </div>

        <dl
          ref={highlightsRef}
          data-kcse-reveal=""
          data-state={highlightsReveal.phase}
          className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {highlights.map(({ label, value, detail }, index) => (
            <div
              key={label}
              className={`kcse-reveal-row flex flex-col rounded-lg border p-4 sm:p-5 ${
                index === 0 ? 'text-white' : 'border-slate-200 bg-white text-slate-900'
              }`}
              style={
                {
                  '--row-delay': `${index * 100}ms`,
                  ...(index === 0
                    ? { backgroundColor: yearColor.ink, borderColor: yearColor.ink }
                    : undefined),
                } as CSSProperties
              }
            >
              <dt
                className={`text-xs font-semibold uppercase tracking-[0.1em] ${index === 0 ? 'text-blue-100' : 'text-slate-600'}`}
              >
                {label}
              </dt>
              <dd
                className="mt-2 font-serif text-3xl leading-none font-bold tabular-nums sm:text-4xl"
                style={index === 0 ? undefined : { color: yearColor.ink }}
              >
                <KcseCountUp value={value} progress={highlightsReveal.progressFor(index)} />
              </dd>
              <dd className={`mt-2 text-xs ${index === 0 ? 'text-blue-50' : 'text-slate-600'}`}>{detail}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 grid items-start gap-4 lg:grid-cols-2 lg:gap-6">
          <section
            ref={gradesRef}
            data-kcse-reveal=""
            data-state={gradesReveal.phase}
            aria-labelledby="kcse-grade-heading"
            className="rounded-lg border border-slate-200 bg-white p-4 sm:p-6"
          >
            <h3 id="kcse-grade-heading" className="font-serif text-xl font-bold text-slate-900">
              {dict.academics.gradeDistribution}
            </h3>
            <p className="mt-1 text-sm text-slate-600">Number of candidates in each grade awarded.</p>
            <ul role="list" className="mt-5 space-y-2.5">
              {grades.map(({ grade, gradePoints, count }, index) => (
                <li
                  key={grade}
                  className="kcse-reveal-row grid grid-cols-[2rem_1fr_2rem] items-center gap-2 text-sm tabular-nums sm:gap-3"
                  style={
                    {
                      '--row-delay': `${index * 70}ms`,
                      '--bar-delay': `${index * 70}ms`,
                      '--bar-duration': `${KCSE_BAR_DURATION_MS}ms`,
                    } as CSSProperties
                  }
                >
                  <span className="font-semibold text-slate-800">{grade}</span>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                    <div
                      className="kcse-bar h-full rounded-full origin-left"
                      style={{
                        width: `${(count / largestGradeCount) * 100}%`,
                        backgroundColor: gradePoints >= 7 ? yearColor.bar : mutedBar,
                      }}
                    />
                  </div>
                  <span className="text-right font-medium text-slate-700">
                    <KcseCountUp value={String(count)} progress={gradesReveal.progressFor(index)} />
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-600">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: yearColor.bar }}
                aria-hidden="true"
              />
              {dict.academics.cPlusLegend}
            </p>
          </section>

          <section
            ref={streamsRef}
            data-kcse-reveal=""
            data-state={streamsReveal.phase}
            aria-labelledby="kcse-stream-heading"
            className="rounded-lg border border-slate-200 bg-white p-4 sm:p-6"
          >
            <h3 id="kcse-stream-heading" className="font-serif text-xl font-bold text-slate-900">
              {dict.academics.resultsByStream}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {leadingStream.name} led the {streams.length} streams with a mean of {leadingStream.meanPoints} (
              {leadingStream.meanGrade}).
            </p>
            <table className="mt-4 w-full border-collapse text-left text-xs tabular-nums sm:text-sm">
              <caption className="sr-only">
                {year} KCSE entries, mean points and grades by Form 4 stream
              </caption>
              <thead className="border-y border-slate-200 bg-slate-bg text-slate-600">
                <tr>
                  <th scope="col" className="p-2">
                    {dict.academics.stream}
                  </th>
                  <th scope="col" className="p-2 text-right">
                    {dict.academics.entries}
                  </th>
                  <th scope="col" className="p-2 text-right">
                    {dict.academics.mean}
                  </th>
                  <th scope="col" className="p-2 text-right">
                    {dict.academics.grade}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {streams.map(({ name, entries, meanPoints, meanGrade }, index) => (
                  <tr
                    key={name}
                    className={`kcse-reveal-row ${name === leadingStream.name ? 'bg-blue-50' : ''}`}
                    style={{ '--row-delay': `${index * 90}ms` } as CSSProperties}
                  >
                    <th scope="row" className="p-2 font-semibold text-slate-900">
                      {name}
                    </th>
                    <td className="p-2 text-right text-slate-700">
                      <KcseCountUp value={String(entries)} progress={streamsReveal.progressFor(index)} />
                    </td>
                    <td className="p-2 text-right font-medium" style={{ color: yearColor.ink }}>
                      <KcseCountUp value={String(meanPoints)} progress={streamsReveal.progressFor(index)} />
                    </td>
                    <td className="p-2 text-right font-semibold text-primary-dark">{meanGrade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
        <p className="mt-4 text-xs text-slate-600">Source: School&apos;s {year} KCSE results summary.</p>
      </div>
    </section>
  );
}
