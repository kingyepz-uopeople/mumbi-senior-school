/** School section pages. Paths are locale-less; `LocaleLink` adds the locale. */
export const SCHOOL_ROUTES = {
  history: "/about/history",
  leadershipMessages: "/about/leadership-messages",
  mission: "/about/mission",
  anthem: "/about/anthem",
  leadership: "/about/leadership",
} as const;

export type SchoolSection = keyof typeof SCHOOL_ROUTES;

/** Old `/about#anchor` links map to the new pages. */
export const LEGACY_ABOUT_ANCHORS: Record<string, string> = {
  history: SCHOOL_ROUTES.history,
  "leadership-messages": SCHOOL_ROUTES.leadershipMessages,
  mission: SCHOOL_ROUTES.mission,
  "core-values": `${SCHOOL_ROUTES.mission}#core-values`,
  anthems: SCHOOL_ROUTES.anthem,
  leadership: SCHOOL_ROUTES.leadership,
};
