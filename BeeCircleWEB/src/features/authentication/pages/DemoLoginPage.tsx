import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import { Navigate, useLocation } from 'react-router-dom';
import { ErrorState } from '../../../design-system/molecules';
import { AuthenticationLayout } from '../../../design-system/templates';
import { useDemoLogin, useDemoUsers } from '../api';
import { useAuth } from '../context';
import { useAppMessages } from '../../../shared/i18n';
import { getReturnPath } from '../paths';
import { ChoiceButton, ChoiceList, Loading } from './AuthPages.styles';

/** Demo sign-in: pick one of the fictional accounts (no passwords, clearly simulated). */
export function DemoLoginPage() {
  const { session } = useAuth();
  const { t } = useAppMessages();
  const location = useLocation();
  const users = useDemoUsers();
  const login = useDemoLogin();

  if (session) return <Navigate to={getReturnPath(location.state)} replace />;

  return (
    <AuthenticationLayout title={t.auth.login.title} description={t.auth.login.description}>
      <Alert severity="info">
        <strong>{t.auth.demoMode}.</strong> {t.auth.login.notice}
      </Alert>
      {login.isError && <Alert severity="error">{t.auth.login.failed}</Alert>}
      {users.isPending && (
        <Loading>
          <CircularProgress aria-label={t.auth.login.usersLabel} />
        </Loading>
      )}
      {users.isError && <ErrorState onRetry={() => void users.refetch()} />}
      {users.data && (
        <ChoiceList aria-label={t.auth.login.usersLabel}>
          {users.data.map((user) => (
            <li key={user.id}>
              <ChoiceButton
                variant="outlined"
                disabled={login.isPending}
                onClick={() => login.mutate(user.id)}
              >
                <Typography variant="subtitle1" component="span">
                  {user.name}
                </Typography>
                <Typography variant="body2" component="span" color="textSecondary">
                  {user.description}
                </Typography>
              </ChoiceButton>
            </li>
          ))}
        </ChoiceList>
      )}
    </AuthenticationLayout>
  );
}
