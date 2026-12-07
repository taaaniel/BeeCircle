import { Outlet, useLocation } from 'react-router-dom';
import { ApplicationLayout } from '../../design-system/templates';
import { DemoPanel, useAuth, useSignOut } from '../../features/authentication';
import { useAppMessages } from '../../shared/i18n';
import { usePermissions } from '../../shared/permissions';
import { buildNavItems, findRoute } from '../routes/appRoutes';

/** Signed-in shell: permission-filtered navigation, header with sign-out and the demo panel. */
export function AppShell() {
  const { session, association } = useAuth();
  const { can } = usePermissions();
  const signOut = useSignOut();
  const { t } = useAppMessages();
  const route = findRoute(useLocation().pathname);

  return (
    <ApplicationLayout
      navItems={buildNavItems(can, t)}
      activeId={route?.id}
      associationName={association?.name}
      header={{
        title: route ? t.routes[route.id] : 'BeeCircle',
        icon: route?.icon,
        user: { name: session?.user.name ?? '' },
        notifications: [],
        onMarkAllRead: () => {},
        onSignOut: signOut,
      }}
    >
      <DemoPanel />
      <Outlet />
    </ApplicationLayout>
  );
}
