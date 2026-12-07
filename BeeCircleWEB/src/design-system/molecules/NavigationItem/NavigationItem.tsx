import type { ElementType, ReactElement } from 'react';
import { CountBadge, type CountBadgeProps } from '../../atoms';
import { NavButton, NavLabel } from './NavigationItem.styles';

export interface NavigationItemProps {
  icon: ReactElement;
  label: string;
  /** Current page: highlighted and announced with aria-current="page". */
  active?: boolean;
  badge?: CountBadgeProps;
  /** Link component, e.g. React Router `Link` (used with `to`); defaults to `a` when `href` is set. */
  component?: ElementType;
  to?: string;
  href?: string;
  onClick?: () => void;
}

/** Sidebar/bottom navigation entry: icon, label, optional count. */
export function NavigationItem({
  icon,
  label,
  active = false,
  badge,
  ...link
}: NavigationItemProps) {
  return (
    <NavButton {...link} selected={active} aria-current={active ? 'page' : undefined}>
      {icon}
      <NavLabel>{label}</NavLabel>
      {badge && <CountBadge {...badge} />}
    </NavButton>
  );
}
