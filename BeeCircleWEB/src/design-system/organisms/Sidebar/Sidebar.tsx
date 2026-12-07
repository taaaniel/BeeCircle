import Typography from '@mui/material/Typography';
import { Logo } from '../../foundations/brand';
import { NavigationItem } from '../../molecules';
import { useMessages } from '../../i18n';
import type { NavItem } from '../types';
import { Brand, Items, SidebarNav } from './Sidebar.styles';

export interface SidebarProps {
  items: NavItem[];
  activeId?: string;
  /** Shown under the logo, e.g. the association name. */
  subtitle?: string;
}

/** Desktop (≥lg) main navigation: logo and full-label items. */
export function Sidebar({ items, activeId, subtitle }: SidebarProps) {
  const { t } = useMessages();
  return (
    <SidebarNav aria-label={t.navigation.main}>
      <Brand>
        <Logo size={40} />
        {subtitle && <Typography variant="body2">{subtitle}</Typography>}
      </Brand>
      <Items>
        {items.map((item) => (
          <NavigationItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            href={item.href}
            active={item.id === activeId}
            badge={
              item.badgeCount ? { count: item.badgeCount, label: t.navigation.badge } : undefined
            }
          />
        ))}
      </Items>
    </SidebarNav>
  );
}
