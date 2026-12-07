import { useMessages } from '../../i18n';
import { CompactNavLink } from '../CompactNavLink';
import type { NavItem } from '../types';
import { BottomNav } from './MobileWebNavigation.styles';

/** Bottom navigation fits at most this many items on a 360px screen. */
export const maxMobileNavItems = 5;

export interface MobileWebNavigationProps {
  /** Only the first 5 are shown; put further destinations behind a "More" item. */
  items: NavItem[];
  activeId?: string;
}

/** Mobile (<md) bottom navigation with icon + short label items. */
export function MobileWebNavigation({ items, activeId }: MobileWebNavigationProps) {
  const { t } = useMessages();
  return (
    <BottomNav aria-label={t.navigation.main}>
      {items.slice(0, maxMobileNavItems).map((item) => (
        <CompactNavLink key={item.id} item={item} active={item.id === activeId} />
      ))}
    </BottomNav>
  );
}
