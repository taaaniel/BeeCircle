import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { demoLogin, getDemoUsers, getSession, logout } from './authApi';

export const authKeys = {
  session: ['auth', 'session'] as const,
  demoUsers: ['auth', 'demo-users'] as const,
};

export const useSession = () =>
  useQuery({ queryKey: authKeys.session, queryFn: ({ signal }) => getSession(signal) });

export const useDemoUsers = () =>
  useQuery({ queryKey: authKeys.demoUsers, queryFn: ({ signal }) => getDemoUsers(signal) });

export function useDemoLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: demoLogin,
    onSuccess: (session) => {
      // Switching users must not show the previous user's cached data.
      queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== 'auth' });
      queryClient.setQueryData(authKeys.session, session);
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.clear();
      queryClient.setQueryData(authKeys.session, null);
    },
  });
}
