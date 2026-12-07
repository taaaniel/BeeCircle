import { createContext } from 'react';
import type { AssociationMembership, Session } from '../api';

export interface AuthContextValue {
  status: 'loading' | 'error' | 'ready';
  session: Session | null;
  /** Selected association (auto-selected when the user belongs to exactly one). */
  association: AssociationMembership | null;
  selectAssociation: (id: string) => void;
  clearAssociation: () => void;
  retry: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
