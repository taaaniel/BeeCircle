import { useId, useState, type ReactNode } from 'react';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { UserAvatar } from '../../atoms';
import { BeeMark } from '../../foundations/brand';
import { useMessages } from '../../i18n';

import { ThemeModeToggle } from '../../theme';
import { NotificationCenter, type NotificationItem } from '../NotificationCenter';
import { VisuallyHidden } from '../VisuallyHidden.styles';
import { Actions, HeaderRoot, SearchSlot, Title, UserPanel } from './AppHeader.styles';

export interface AppHeaderProps {
  /** Current page title. */
  title: string;
  user: { name: string; avatarSrc?: string };
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onSignOut: () => void;
  /** Optional search field (e.g. SearchField); wraps to its own row below md. */
  search?: ReactNode;
}

/** App top bar (banner): mark, page title, search, notifications and user menu with theme mode. */
export function AppHeader({
  title,
  user,
  notifications,
  onMarkAllRead,
  onSignOut,
  search,
}: AppHeaderProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const panelId = useId();
  const nameId = useId();
  const { t } = useMessages();

  return (
    <HeaderRoot>
      <BeeMark size={36} title={t.brand.name} />
      <Title>{title}</Title>
      {search && <SearchSlot>{search}</SearchSlot>}
      <Actions>
        <NotificationCenter notifications={notifications} onMarkAllRead={onMarkAllRead} />
        <IconButton
          aria-haspopup="dialog"
          aria-expanded={anchor ? true : undefined}
          aria-controls={anchor ? panelId : undefined}
          onClick={(event) => setAnchor(event.currentTarget)}
        >
          {/* Named by content (not aria-label) so the visible initials stay part of the name. */}
          <VisuallyHidden>{t.appHeader.userMenu}</VisuallyHidden>
          <UserAvatar name={user.name} src={user.avatarSrc} size={36} />
        </IconButton>
      </Actions>
      <UserPanel
        id={panelId}
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { role: 'dialog', 'aria-labelledby': nameId } }}
      >
        <Typography id={nameId} variant="subtitle1">
          {user.name}
        </Typography>
        <ThemeModeToggle />
        <Button variant="outlined" onClick={onSignOut}>
          {t.appHeader.signOut}
        </Button>
      </UserPanel>
    </HeaderRoot>
  );
}
