import CircularProgress from '@mui/material/CircularProgress';
import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ErrorState } from '../../design-system/molecules';
import { LOGIN_PATH, SELECT_ASSOCIATION_PATH, useAuth } from '../../features/authentication';
import { useAppMessages } from '../../shared/i18n';
import { usePermissions, type Permission } from '../../shared/permissions';
import { ForbiddenPage } from '../pages/ForbiddenPage';
import { CenteredStatus } from './guards.styles';

/** Signed-in routes only; otherwise login with the return path in `state.from`. */
export function RequireSession() {
  const { status, session, retry } = useAuth();
  const { t } = useAppMessages();
  const location = useLocation();
  if (status === 'loading') {
    return (
      <CenteredStatus>
        <CircularProgress aria-label={t.session.loading} />
      </CenteredStatus>
    );
  }
  if (status === 'error') {
    return (
      <CenteredStatus>
        <ErrorState onRetry={retry} />
      </CenteredStatus>
    );
  }
  if (!session) {
    return (
      <Navigate to={LOGIN_PATH} replace state={{ from: location.pathname + location.search }} />
    );
  }
  return <Outlet />;
}

/** Requires a selected association (permissions are scoped to it). */
export function RequireAssociation() {
  const { association } = useAuth();
  const location = useLocation();
  if (!association) {
    return (
      <Navigate
        to={SELECT_ASSOCIATION_PATH}
        replace
        state={{ from: location.pathname + location.search }}
      />
    );
  }
  return <Outlet />;
}

/** Renders the Forbidden page when `can(permission)` is false (UI only, not security). */
export function RequirePermission({
  permission,
  children,
}: {
  permission?: Permission;
  children: ReactNode;
}) {
  const { can } = usePermissions();
  return !permission || can(permission) ? children : <ForbiddenPage />;
}
