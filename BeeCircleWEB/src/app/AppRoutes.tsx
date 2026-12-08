import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import {
  DemoLoginPage,
  LOGIN_PATH,
  SELECT_ASSOCIATION_PATH,
  SelectAssociationPage,
} from '../features/authentication';
import { AppShell } from './layout/AppShell';
import { ModulePlaceholderPage } from './pages/ModulePlaceholderPage';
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
                    <Outlet />
                  </RequirePermission>
                }
              >
                <Route
                  index
                  element={route.element ?? <ModulePlaceholderPage routeId={route.id} />}
                />
                {route.children?.map((child) => (
                  <Route
                    key={child.path}
                    path={child.path}
                    element={
                      <RequirePermission permission={child.permission}>
                        {child.element}
                      </RequirePermission>
                    }
                  />
                ))}
              </Route>
            ))}
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
