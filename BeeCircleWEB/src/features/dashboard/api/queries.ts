import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../authentication';
import { getDashboard } from './dashboardApi';

/** Keyed by association: switching association never reuses another one's summary. */
export const dashboardKeys = {
  summary: (aid: string) => ['dashboard', aid] as const,
};

export function useDashboard() {
  const { association } = useAuth();
  if (!association) throw new Error('Dashboard requires a selected association.');
  const aid = association.id;
  return useQuery({
    queryKey: dashboardKeys.summary(aid),
    queryFn: ({ signal }) => getDashboard(aid, signal),
  });
}
