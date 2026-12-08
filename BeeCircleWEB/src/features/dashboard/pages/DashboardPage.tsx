import { ErrorState } from '../../../design-system/molecules';
import { useAppMessages } from '../../../shared/i18n';
import { usePermissions } from '../../../shared/permissions';
import { useAuth } from '../../authentication';
import { useDashboard } from '../api';
import { AdminSection } from '../components/AdminSection';
import { BoardSection } from '../components/BoardSection';
import { Grid, Page, TileSkeleton } from '../components/dashboard.styles';
import { PersonalSection } from '../components/PersonalSection';
import { TreasurerSection } from '../components/TreasurerSection';

/**
 * Role-based dashboard: sections combine by permission (personal → board → treasurer → admin).
 * The server omits sections without permission; `can()` keeps the UI consistent with it.
 */
export function DashboardPage() {
  const { session, association } = useAuth();
  const { t } = useAppMessages();
  const { can } = usePermissions();
  const { data, error, refetch } = useDashboard();

  if (error) return <ErrorState onRetry={() => void refetch()} />;
  if (!data) {
    return (
      <Grid aria-label={t.dashboard.loading} aria-busy>
        {Array.from({ length: 6 }, (_, index) => (
          <TileSkeleton key={index} variant="rounded" />
        ))}
      </Grid>
    );
  }

  const showBoard = can('members.manage') || can('protocols.approve') || can('messages.send');
  return (
    <Page>
      <PersonalSection
        data={data.personal}
        userName={session?.user.name ?? ''}
        associationName={association?.name ?? ''}
      />
      {showBoard && data.board && <BoardSection data={data.board} />}
      {can('payments.manage') && data.treasurer && <TreasurerSection data={data.treasurer} />}
      {(can('admin.access') || can('roles.manage')) && data.admin && (
        <AdminSection data={data.admin} />
      )}
    </Page>
  );
}
