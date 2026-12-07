import type { ReactElement } from 'react';

/** Main navigation entry shared by Sidebar, NavigationRail and MobileWebNavigation. */
export interface NavItem {
  id: string;
  label: string;
  /** Shorter label for NavigationRail and MobileWebNavigation (e.g. "Home" for "Dashboard"). */
  shortLabel?: string;
  icon: ReactElement;
  href: string;
  badgeCount?: number;
}
