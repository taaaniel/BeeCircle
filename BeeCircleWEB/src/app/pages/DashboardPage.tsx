import { EmptyState } from '../../design-system/molecules';
import { useAuth } from '../../features/authentication';
import { useAppMessages } from '../../shared/i18n';

/** Dashboard placeholder until role-specific dashboards are built. */
export function DashboardPage() {
  const { session, association } = useAuth();
  const { t } = useAppMessages();
  return (
    <EmptyState
      title={t.dashboard.welcome(session?.user.name ?? '')}
      description={association ? t.dashboard.selectedAssociation(association.name) : undefined}
    />
  );
}
