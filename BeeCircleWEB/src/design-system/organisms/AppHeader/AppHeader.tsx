import { useId, useState, type ReactNode } from 'react';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { LanguageFlag, UserAvatar } from '../../atoms';
import { BeeMark } from '../../foundations/brand';
import { localeNames, useMessages } from '../../i18n';
import { ThemeModeToggle } from '../../theme';
import { NotificationCenter, type NotificationItem } from '../NotificationCenter';
import { VisuallyHidden } from '../VisuallyHidden.styles';
import {
  Actions,
  AvatarWithFlag,
  FlagBadge,
  HeaderRoot,
  ModuleIcon,
  SearchSlot,
  Title,
  UserPanel,
} from './AppHeader.styles';

export interface AppHeaderProps {
  /** Current page title. */
  title: string;
  /** Icon of the current module (e.g. calendar for events); falls back to the BeeCircle mark. */
  icon?: ReactNode;
  user: { name: string; avatarSrc?: string };
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onSignOut: () => void;
  /** Optional search field (e.g. SearchField); wraps to its own row below md. */
  search?: ReactNode;
}

/**
 * App top bar (banner): module icon (or mark), page title, search, notifications and user menu
 * with theme mode; the avatar carries a flag badge of the current UI language.
 */
export function AppHeader({
  title,
  icon,
  user,
  notifications,
  onMarkAllRead,
  onSignOut,
  search,
}: AppHeaderProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const panelId = useId();
  const nameId = useId();
  const { t, locale } = useMessages();

  return (
    <HeaderRoot>
      {icon ? (
        <ModuleIcon aria-hidden="true">{icon}</ModuleIcon>
      ) : (
        <BeeMark size={36} title={t.brand.name} />
      )}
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
          {/* Named by content (not aria-label) so the visible initials stay part of the name;
              the language is spelled out because the flag badge is decorative. */}
          <VisuallyHidden>{t.appHeader.userMenu(localeNames[locale])}</VisuallyHidden>
          <AvatarWithFlag>
            <UserAvatar name={user.name} src={user.avatarSrc} size={36} />
            <FlagBadge>
              <LanguageFlag locale={locale} size={12} />
            </FlagBadge>
          </AvatarWithFlag>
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
