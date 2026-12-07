import { useNavigate } from 'react-router-dom';
import { useLogout } from '../api';
import { LOGIN_PATH } from '../paths';
import { useAuth } from './useAuth';

/** Ends the (mock) session, forgets the selected association and opens the login page. */
export function useSignOut() {
  const logout = useLogout();
  const { clearAssociation } = useAuth();
  const navigate = useNavigate();
  return () =>
    logout.mutate(undefined, {
      onSuccess: () => {
        clearAssociation();
        void navigate(LOGIN_PATH, { replace: true });
      },
    });
}
