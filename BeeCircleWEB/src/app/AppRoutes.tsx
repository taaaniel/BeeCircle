import { Navigate, Route, Routes } from 'react-router-dom';
import {
  DemoLoginPage,
  LOGIN_PATH,
  SELECT_ASSOCIATION_PATH,
  SelectAssociationPage,
} from '../features/authentication';
import { AppShell } from './layout/AppShell';
import { DashboardPage } from './pages/DashboardPage';
import { ModulePlaceholderPage } from './pages/ModulePlaceholderPage';
import { SettingsPage } from './pages/SettingsPage';
import { appRoutes } from './routes/appRoutes';
import { RequireAssociation, RequirePermission, RequireSession } from './routes/guards';

/** Route tree: login → association choice → shell with permission-guarded module routes. */
export function AppRoutes() {
  return (
    <Routes>
      <Route path={LOGIN_PATH} element={<DemoLoginPage />} />
      <Route element={<RequireSession />}>
        <Route path={SELECT_ASSOCIATION_PATH} element={<SelectAssociationPage />} />
        <Route element={<RequireAssociation />}>
          <Route element={<AppShell />}>
            {appRoutes.map((route) => (
              <Route
                key={route.id}
                path={route.path}
                element={
                  <RequirePermission permission={route.permission}>
                    {route.id === 'dashboard' ? (
                      <DashboardPage />
                    ) : route.id === 'settings' ? (
                      <SettingsPage />
                    ) : (
                      <ModulePlaceholderPage routeId={route.id} />
                    )}
                  </RequirePermission>
                }
              />
            ))}
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
