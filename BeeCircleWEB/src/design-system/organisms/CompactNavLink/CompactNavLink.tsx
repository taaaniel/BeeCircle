import { CountBadge } from '../../atoms';
import { useMessages } from '../../i18n';
import type { NavItem } from '../types';
import { BadgeSlot, IconSlot, Label, LinkRoot } from './CompactNavLink.styles';

interface CompactNavLinkProps {
  item: NavItem;
  active: boolean;
}

/** Internal: icon-over-label link used by NavigationRail and MobileWebNavigation. */
export function CompactNavLink({ item, active }: CompactNavLinkProps) {
  const { t } = useMessages();
  return (
    <LinkRoot href={item.href} aria-current={active ? 'page' : undefined}>
      <IconSlot>
        {item.icon}
        {item.badgeCount ? (
          <BadgeSlot>
            <CountBadge count={item.badgeCount} label={t.navigation.badge} />
          </BadgeSlot>
        ) : null}
      </IconSlot>
      <Label>{item.shortLabel ?? item.label}</Label>
    </LinkRoot>
  );
}
