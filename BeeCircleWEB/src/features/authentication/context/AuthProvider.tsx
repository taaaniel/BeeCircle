import { useState, type ReactNode } from 'react';
import { getEffectivePermissions, PermissionsContext } from '../../../shared/permissions';
import { useSession } from '../api';
import { AuthContext, type AuthContextValue } from './AuthContext';

/** Selected association id; sessionStorage (per tab) is enough for the demo. */
export const ASSOCIATION_STORAGE_KEY = 'beecircle.associationId';

/** Provides the session, the selected association and its effective permissions. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const sessionQuery = useSession();
  const [selectedId, setSelectedId] = useState(() =>
    sessionStorage.getItem(ASSOCIATION_STORAGE_KEY),
  );

  const session = sessionQuery.data ?? null;
  const associations = session?.associations ?? [];
  const association =
    associations.find((a) => a.id === selectedId) ??
    (associations.length === 1 ? associations[0] : null);

  const storeSelection = (id: string | null) => {
    if (id) sessionStorage.setItem(ASSOCIATION_STORAGE_KEY, id);
    else sessionStorage.removeItem(ASSOCIATION_STORAGE_KEY);
    setSelectedId(id);
  };

  const value: AuthContextValue = {
    status: sessionQuery.isPending ? 'loading' : sessionQuery.isError ? 'error' : 'ready',
    session,
    association,
    selectAssociation: storeSelection,
    clearAssociation: () => storeSelection(null),
    retry: () => void sessionQuery.refetch(),
  };

  // Permissions are scoped to the selected association only (no cross-association union).
  return (
    <AuthContext value={value}>
      <PermissionsContext value={getEffectivePermissions(association?.roles ?? [])}>
        {children}
      </PermissionsContext>
    </AuthContext>
  );
}
