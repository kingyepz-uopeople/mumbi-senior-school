'use client';

import { useEffect } from 'react';
import { LEGACY_EXPLORE_ANCHORS } from '@/data/student-life-routes';
import { useLocale } from '@/i18n/locale-context';

/** Sends old `/explore#section` links to the matching Student Life page. */
export default function LegacyExploreRedirect() {
  const { href } = useLocale();
  useEffect(() => {
    const anchor = window.location.hash.replace('#', '');
    const target = LEGACY_EXPLORE_ANCHORS[anchor] ?? '/student-life';
    window.location.replace(href(target));
  }, [href]);
  return null;
}
