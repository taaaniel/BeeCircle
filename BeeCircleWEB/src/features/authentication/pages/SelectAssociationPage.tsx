import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AuthenticationLayout } from '../../../design-system/templates';
import { useAuth, useSignOut } from '../context';
import { useAppMessages } from '../../../shared/i18n';
import { formatRoles } from '../messages';
import { getReturnPath } from '../paths';
import { ChoiceButton, ChoiceList } from './AuthPages.styles';

/** Association choice for users who belong to more than one association. */
export function SelectAssociationPage() {
  const { session, selectAssociation } = useAuth();
  const { t } = useAppMessages();
  const signOut = useSignOut();
  const location = useLocation();
  const navigate = useNavigate();
  const returnPath = getReturnPath(location.state);
  const associations = session?.associations ?? [];

  if (associations.length === 1) return <Navigate to={returnPath} replace />;

  return (
    <AuthenticationLayout
      title={t.auth.association.title}
      description={t.auth.association.description(associations.length)}
    >
      {associations.length === 0 ? (
        <>
          <Typography>{t.auth.association.none}</Typography>
          <Button variant="outlined" onClick={signOut}>
            {t.auth.association.signOut}
          </Button>
        </>
      ) : (
        <ChoiceList aria-label={t.auth.association.title}>
          {associations.map((association) => (
            <li key={association.id}>
              <ChoiceButton
                variant="outlined"
                onClick={() => {
                  selectAssociation(association.id);
                  void navigate(returnPath, { replace: true });
                }}
              >
                <Typography variant="subtitle1" component="span">
                  {association.name}
                </Typography>
                <Typography variant="body2" component="span" color="textSecondary">
                  {formatRoles(association.roles, t.roles)}
                </Typography>
              </ChoiceButton>
            </li>
          ))}
        </ChoiceList>
      )}
    </AuthenticationLayout>
  );
}
