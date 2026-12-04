import type { Dictionary } from '@/i18n/dictionaries/en';
import type { NavItem } from '@/types';
import { SCHOOL_ROUTES } from '@/data/school-routes';
import { STUDENT_LIFE_ROUTES } from '@/data/student-life-routes';

export function navItemIsActive(pathname: string, item: NavItem): boolean {
  if (item.href && pathname === item.href) return true;
  return (
    item.children?.some((child) => {
      const path = (child.href ?? '').split('#')[0] || '/';
      return path !== '/' && pathname === path;
    }) ?? false
  );
}

export function getNavigation(dict: Dictionary): NavItem[] {
  return [
    { label: dict.nav.home, href: '/' },
    {
      label: dict.nav.about,
      href: '/about',
      children: [
        { label: dict.nav.aboutHistory, href: SCHOOL_ROUTES.history },
        {
          label: dict.nav.aboutLeadershipMessages,
          href: SCHOOL_ROUTES.leadershipMessages,
        },
        { label: dict.nav.aboutMission, href: SCHOOL_ROUTES.mission },
        { label: dict.nav.aboutAnthems, href: SCHOOL_ROUTES.anthem },
        { label: dict.nav.aboutLeadership, href: SCHOOL_ROUTES.leadership },
      ],
    },
    {
      label: dict.nav.academics,
      href: '/academics',
      children: [
        { label: dict.nav.academicsPathways, href: '/academics#pathways' },
        {
          label: dict.nav.academicsDepartments,
          href: '/academics#departments',
        },
        {
          label: dict.nav.academicsKcseTarget,
          href: '/academics#kcse-target',
        },
        {
          label: dict.nav.academicsKcseResults,
          href: '/academics#kcse-results',
        },
        {
          label: dict.nav.academicsWallOfFame,
          href: '/academics#wall-of-fame',
        },
      ],
    },
    { label: dict.nav.admissions, href: '/admissions' },
    {
      label: dict.nav.studentLife,
      href: '/student-life',
      children: [
        { label: dict.nav.clubs, href: STUDENT_LIFE_ROUTES.clubs },
        { label: dict.nav.sports, href: STUDENT_LIFE_ROUTES.sports },
        { label: dict.nav.routine, href: STUDENT_LIFE_ROUTES.routine },
        { label: dict.nav.faith, href: STUDENT_LIFE_ROUTES.faith },
        { label: dict.nav.boarding, href: STUDENT_LIFE_ROUTES.boarding },
      ],
    },
    {
      label: dict.nav.more,
      children: [
        { label: dict.nav.downloads, href: '/downloads' },
        { label: dict.nav.news, href: '/news' },
        { label: dict.nav.gallery, href: '/gallery' },
        { label: dict.nav.contact, href: '/contact' },
      ],
    },
  ];
}
