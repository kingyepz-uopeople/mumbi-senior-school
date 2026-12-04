/** Student Life section pages. Paths are locale-less; `LocaleLink` adds the locale. */
export const STUDENT_LIFE_ROUTES = {
  clubs: '/student-life/clubs',
  sports: '/student-life/sports',
  routine: '/student-life/daily-routine',
  faith: '/student-life/chaplaincy',
  boarding: '/student-life/boarding',
} as const;

export type StudentLifeSection = keyof typeof STUDENT_LIFE_ROUTES;

/** Old `/explore#anchor` links map to the new pages. */
export const LEGACY_EXPLORE_ANCHORS: Record<string, string> = {
  clubs: STUDENT_LIFE_ROUTES.clubs,
  sports: STUDENT_LIFE_ROUTES.sports,
  routine: STUDENT_LIFE_ROUTES.routine,
  faith: STUDENT_LIFE_ROUTES.faith,
  boarding: STUDENT_LIFE_ROUTES.boarding,
  'boarding-dining': `${STUDENT_LIFE_ROUTES.boarding}#boarding-dining`,
  'boarding-welfare': `${STUDENT_LIFE_ROUTES.boarding}#boarding-welfare`,
};
