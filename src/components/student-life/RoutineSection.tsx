'use client';

import { useMemo, useState } from 'react';
import { fill } from '@/i18n/fill';
import { useLocale } from '@/i18n/locale-context';
import { SectionIntro } from '@/components/student-life/shared';
import { getDailyRoutine } from '@/i18n/content';

type RoutineFilterId = 'all' | 'morning' | 'school-day' | 'evening';

const SCHEDULE_FILTER_RANGES: Record<RoutineFilterId, string> = {
  all: '05:00–22:00',
  morning: '05:00–07:00',
  'school-day': '07:30–16:00',
  evening: '17:30–22:00',
};

function minutesOfDay(time: string) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function getRoutinePeriod(time: string): Exclude<RoutineFilterId, 'all'> {
  const minutes = minutesOfDay(time);
  if (minutes < 7 * 60 + 30) return 'morning';
  if (minutes <= 16 * 60) return 'school-day';
  return 'evening';
}
export default function RoutineSection() {
  const { locale, dict } = useLocale();
  const e = dict.explore;
  const dailyRoutine = useMemo(() => getDailyRoutine(locale), [locale]);

  const scheduleFilters: {
    id: RoutineFilterId;
    label: string;
    range: string;
  }[] = [
    { id: 'all', label: e.fullSchedule, range: SCHEDULE_FILTER_RANGES.all },
    { id: 'morning', label: e.morning, range: SCHEDULE_FILTER_RANGES.morning },
    {
      id: 'school-day',
      label: e.schoolDay,
      range: SCHEDULE_FILTER_RANGES['school-day'],
    },
    { id: 'evening', label: e.evening, range: SCHEDULE_FILTER_RANGES.evening },
  ];

  const [routineFilter, setRoutineFilter] = useState<RoutineFilterId>('all');
  const filteredRoutine = useMemo(
    () =>
      dailyRoutine.filter(
        (item) =>
          routineFilter === 'all' || getRoutinePeriod(item.time) === routineFilter
      ),
    [dailyRoutine, routineFilter]
  );

  return (
      <section
        id="routine"
        aria-labelledby="routine-heading"
        className="scroll-mt-28"
      >
        <SectionIntro
          id="routine"
          kicker={e.routineKicker}
          title={e.routineHeading}
          description={e.routineIntro}
        />

        <div className="student-life-schedule-card">
          <div className="student-life-schedule-header">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                  {e.jumpRoutine}
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-slate-900">
                  05:00 <span className="text-primary">—</span> 22:00
                </h3>
              </div>
              <p
                className="text-xs font-medium tabular-nums text-slate-500"
                aria-live="polite"
              >
                {fill(e.showingActivities, {
                  shown: filteredRoutine.length,
                  total: dailyRoutine.length,
                })}
              </p>
            </div>

            <div
              className="student-life-time-range"
              aria-hidden="true"
              title={e.scheduleSpanTitle}
            >
              <span>05:00</span>
              <span className="student-life-time-range-line" />
              <span>22:00</span>
            </div>

            <div
              role="group"
              aria-label={e.routineFilterAria}
              className="student-life-schedule-filters"
            >
              {scheduleFilters.map((filter) => {
                const selected = routineFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    className={`student-life-filter-control ${selected ? 'pill-3d-primary' : 'pill-3d-secondary'}`}
                    aria-pressed={selected}
                    aria-label={`${filter.label}, ${filter.range}`}
                    aria-controls="daily-routine-list"
                    onClick={() => setRoutineFilter(filter.id)}
                  >
                    <span>{filter.label}</span>
                    <span className="student-life-filter-range">{filter.range}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <ol
            id="daily-routine-list"
            className="student-life-schedule-list"
            aria-label={e.routineListAria}
          >
            {filteredRoutine.map((item) => (
              <li key={item.time} className="student-life-schedule-row">
                <time className="student-life-schedule-time subject-chip" dateTime={item.time}>
                  {item.time} <span>{e.hrs}</span>
                </time>
                <span className="student-life-schedule-activity subject-chip">
                  {item.activity}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
  );
}
