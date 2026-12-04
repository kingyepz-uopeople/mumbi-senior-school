"use client";

import { useEffect } from "react";
import { LEGACY_ABOUT_ANCHORS } from "@/data/school-routes";
import { useLocale } from "@/i18n/locale-context";

/** Sends old `/about#section` links for moved sections to their own School page. */
export default function LegacyAboutRedirect() {
  const { href } = useLocale();
  useEffect(() => {
    const anchor = window.location.hash.replace("#", "");
    const target = LEGACY_ABOUT_ANCHORS[anchor];
    if (target) window.location.replace(href(target));
  }, [href]);
  return null;
}
