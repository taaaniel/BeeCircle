import { useNavigate } from 'react-router-dom';
import { EmptyState } from '../../design-system/molecules';
import { useAppMessages } from '../../shared/i18n';

/** Shown inside the app shell when the route's permission is missing in the selected association. */
export function ForbiddenPage() {
  const navigate = useNavigate();
  const { t } = useAppMessages();
  return (
    <EmptyState
      title={t.forbidden.title}
      description={t.forbidden.description}
      action={{ label: t.forbidden.back, onClick: () => void navigate('/') }}
    />
  );
}
