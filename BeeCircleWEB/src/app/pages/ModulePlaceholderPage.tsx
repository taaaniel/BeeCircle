import { EmptyState } from '../../design-system/molecules';
import { useAppMessages } from '../../shared/i18n';
import type { RouteId } from '../routes/appRoutes';

/** Shared placeholder for modules that are not implemented yet. */
export function ModulePlaceholderPage({ routeId }: { routeId: RouteId }) {
  const { t } = useAppMessages();
  return (
    <EmptyState
      title={t.placeholder.title(t.routes[routeId])}
      description={t.placeholder.description}
    />
  );
}
