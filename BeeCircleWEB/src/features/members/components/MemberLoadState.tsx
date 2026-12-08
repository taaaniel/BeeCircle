import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate } from 'react-router-dom';
import { EmptyState, ErrorState } from '../../../design-system/molecules';
import { isApiError } from '../../../shared/api';
import { useAppMessages } from '../../../shared/i18n';
import { memberPaths } from '../paths';
import { Loading } from './members.styles';

/** Loading / not found (404, also another association's member) / error view of one member. */
export function MemberLoadState({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  const { t } = useAppMessages();
  const navigate = useNavigate();
  if (!error) {
    return (
      <Loading>
        <CircularProgress aria-label={t.members.details.loading} />
      </Loading>
    );
  }
  if (isApiError(error) && error.status === 404) {
    return (
      <EmptyState
        title={t.members.details.notFoundTitle}
        description={t.members.details.notFoundDescription}
        action={{
          label: t.members.details.back,
          onClick: () => void navigate(memberPaths.list),
        }}
      />
    );
  }
  return <ErrorState onRetry={onRetry} />;
}
