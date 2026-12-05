/** Distinct, on-brand bar/ink colours for each KCSE year.
 * Built from #115191, #0C3D6E, a mid sky blue and a teal-blue.
 * No gold, maroon or orange. The 2026 target uses a lighter striped
 * treatment of its sky tone, with #C22F2F only as a tiny accent.
 */
export const KCSE_TARGET_ACCENT = '#C22F2F';

export const KCSE_YEAR_COLORS = {
  2022: { bar: '#0E6470', ink: '#0E6470' },
  2023: { bar: '#0C3D6E', ink: '#0C3D6E' },
  2024: { bar: '#115191', ink: '#115191' },
  2025: { bar: '#3A8BC7', ink: '#1F6FA8' },
  2026: { bar: '#5A9EC6', ink: '#0C3D6E' },
} as const;

export type KcseYear = keyof typeof KCSE_YEAR_COLORS;

export function kcseYearColor(year: number): {
  bar: string;
  ink: string;
  isTarget: boolean;
} {
  const found = KCSE_YEAR_COLORS[year as KcseYear];
  if (found) {
    return { bar: found.bar, ink: found.ink, isTarget: year === 2026 };
  }
  return { bar: '#115191', ink: '#115191', isTarget: false };
}

/** Lighter fill for secondary bars (e.g. grades below C+) in the same year colour. */
export function kcseYearBarMuted(year: number): string {
  return `color-mix(in srgb, ${kcseYearColor(year).bar} 42%, #e2e8f0)`;
}
