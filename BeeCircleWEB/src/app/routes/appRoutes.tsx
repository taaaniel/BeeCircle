import AdminPanelSettingsOutlined from '@mui/icons-material/AdminPanelSettingsOutlined';
import EmojiEventsOutlined from '@mui/icons-material/EmojiEventsOutlined';
import EventOutlined from '@mui/icons-material/EventOutlined';
import FolderOutlined from '@mui/icons-material/FolderOutlined';
import GroupOutlined from '@mui/icons-material/GroupOutlined';
import HomeOutlined from '@mui/icons-material/HomeOutlined';
import MailOutlined from '@mui/icons-material/MailOutlined';
import MenuBookOutlined from '@mui/icons-material/MenuBookOutlined';
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined';
import SettingsOutlined from '@mui/icons-material/SettingsOutlined';
import SummarizeOutlined from '@mui/icons-material/SummarizeOutlined';
import type { ReactElement } from 'react';
import type { NavItem } from '../../design-system/organisms';
import {
  MemberCreatePage,
  MemberDetailsPage,
  MemberEditPage,
  MEMBERS_PATH,
  MembersListPage,
} from '../../features/members';
import type { AppMessages } from '../../shared/i18n';
import type { Permission } from '../../shared/permissions';
import { DashboardPage } from '../../features/dashboard';
import { SettingsPage } from '../pages/SettingsPage';

/** Route ids double as dictionary keys (`t.routes`), so labels are translated. */
export type RouteId = keyof AppMessages['routes'];

export interface AppRoute {
  id: RouteId;
  path: string;
  icon: ReactElement;
  /** Required permission; omitted = any signed-in user with a selected association. */
  permission?: Permission;
  /** Page of the module; omitted = placeholder. */
  element?: ReactElement;
  /** Nested pages (relative paths); guarded by the parent permission and their own. */
  children?: readonly NestedRoute[];
}

export interface NestedRoute {
  path: string;
  element: ReactElement;
  /** Extra permission on top of the parent's. */
  permission?: Permission;
}

/**
 * Single source for signed-in routes and the main navigation (order = nav order; the mobile
 * bottom bar shows the first 5 permitted items).
 */
export const appRoutes: readonly AppRoute[] = [
  { id: 'dashboard', path: '/', icon: <HomeOutlined />, element: <DashboardPage /> },
  {
    id: 'messages',
    path: '/messages',
    icon: <MailOutlined />,
    permission: 'messages.read',
  },
  {
    id: 'events',
    path: '/events',
    icon: <EventOutlined />,
    permission: 'events.read',
  },
  {
    id: 'members',
    path: MEMBERS_PATH,
    icon: <GroupOutlined />,
    permission: 'members.read',
    element: <MembersListPage />,
    children: [
      { path: 'new', permission: 'members.manage', element: <MemberCreatePage /> },
      { path: ':memberId', element: <MemberDetailsPage /> },
      { path: ':memberId/edit', permission: 'members.manage', element: <MemberEditPage /> },
    ],
  },
  {
    id: 'payments',
    path: '/payments',
    icon: <PaymentsOutlined />,
    permission: 'payments.readOwn',
  },
  {
    id: 'protocols',
    path: '/protocols',
    icon: <SummarizeOutlined />,
    permission: 'protocols.read',
  },
  {
    id: 'chronicle',
    path: '/chronicle',
    icon: <MenuBookOutlined />,
    permission: 'chronicle.read',
  },
  {
    id: 'documents',
    path: '/documents',
    icon: <FolderOutlined />,
    permission: 'documents.read',
  },
  {
    id: 'awards',
    path: '/awards',
    icon: <EmojiEventsOutlined />,
    permission: 'awards.read',
  },
  {
    id: 'roles',
    path: '/roles',
    icon: <AdminPanelSettingsOutlined />,
    permission: 'roles.manage',
  },
  {
    id: 'settings',
    path: '/settings',
    icon: <SettingsOutlined />,
    element: <SettingsPage />,
  },
];

/** Navigation items the user may open (D017: organisms stay permission-agnostic). */
export function buildNavItems(
  can: (permission: Permission) => boolean,
  t: Pick<AppMessages, 'routes' | 'routesShort'>,
): NavItem[] {
  const shortLabels: Partial<Record<RouteId, string>> = t.routesShort;
  return appRoutes
    .filter((route) => !route.permission || can(route.permission))
    .map(({ id, icon, path }) => ({
      id,
      label: t.routes[id],
      shortLabel: shortLabels[id],
      icon,
      href: path,
    }));
}

/** Route for the current pathname (exact or nested), dashboard only for `/`. */
export function findRoute(pathname: string): AppRoute | undefined {
  return appRoutes.find((route) =>
    route.path === '/'
      ? pathname === '/'
      : pathname === route.path || pathname.startsWith(`${route.path}/`),
  );
}
