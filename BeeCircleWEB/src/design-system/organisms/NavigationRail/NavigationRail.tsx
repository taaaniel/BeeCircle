import { BeeMark } from '../../foundations/brand';
import { useMessages } from '../../i18n';

import { CompactNavLink } from '../CompactNavLink';
import type { NavItem } from '../types';
import { Mark, RailNav } from './NavigationRail.styles';

export interface NavigationRailProps {
  items: NavItem[];
  activeId?: string;
}

/** Tablet (md–lg) main navigation: logo mark and icon + short label items. */
export function NavigationRail({ items, activeId }: NavigationRailProps) {
  const { t } = useMessages();
  return (
    <RailNav aria-label={t.navigation.main}>
      <Mark>
        <BeeMark size={40} title={t.brand.name} />
      </Mark>
      {items.map((item) => (
        <CompactNavLink key={item.id} item={item} active={item.id === activeId} />
      ))}
    </RailNav>
  );
}
