import { useId, useState } from 'react';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ArrowForward from '@mui/icons-material/ArrowForward';
import NotificationsOutlined from '@mui/icons-material/NotificationsOutlined';
import { CountBadge } from '../../atoms';
import { useMessages } from '../../i18n';

import { EmptyState } from '../../molecules';
import {
  ItemLink,
  Items,
  ItemText,
  Panel,
  PanelHeader,
  TriggerBadge,
  TriggerIcon,
  UnreadDot,
} from './NotificationCenter.styles';
import { VisuallyHidden } from '../VisuallyHidden.styles';

export interface NotificationItem {
  id: string;
  title: string;
  /** Secondary line, e.g. "Today, 10:24 · Messages". */
  meta: string;
  href: string;
  unread: boolean;
}

export interface NotificationCenterProps {
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
}

/** Bell button with unread count opening a notification list. */
export function NotificationCenter({ notifications, onMarkAllRead }: NotificationCenterProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const panelId = useId();
  const titleId = useId();
  const { t } = useMessages();
  const unread = notifications.filter((n) => n.unread).length;
  const close = () => setAnchor(null);

  return (
    <>
      <IconButton
        aria-label={t.notificationCenter.trigger(unread)}
        aria-haspopup="dialog"
        aria-expanded={anchor ? true : undefined}
        aria-controls={anchor ? panelId : undefined}
        onClick={(event) => setAnchor(event.currentTarget)}
      >
        <TriggerIcon>
          <NotificationsOutlined />
          {unread > 0 && (
            <TriggerBadge aria-hidden>
              <CountBadge count={unread} label={t.notificationCenter.unreadBadge} />
            </TriggerBadge>
          )}
        </TriggerIcon>
      </IconButton>
      <Panel
        id={panelId}
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { role: 'dialog', 'aria-labelledby': titleId } }}
      >
        <PanelHeader>
          <div>
            <Typography id={titleId} variant="h3" component="h2">
              {t.notificationCenter.title}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {t.notificationCenter.unreadCount(unread)}
            </Typography>
          </div>
          {unread > 0 && (
            <Button onClick={onMarkAllRead}>{t.notificationCenter.markAllRead}</Button>
          )}
        </PanelHeader>
        {notifications.length === 0 ? (
          <EmptyState
            title={t.notificationCenter.emptyTitle}
            description={t.notificationCenter.emptyDescription}
          />
        ) : (
          <Items>
            {notifications.map((n) => (
              <li key={n.id}>
                <ItemLink href={n.href} onClick={close}>
                  {n.unread && <UnreadDot aria-hidden />}
                  <ItemText>
                    <Typography variant="subtitle2" component="span">
                      {n.unread && (
                        <VisuallyHidden>{t.notificationCenter.unreadItem} </VisuallyHidden>
                      )}
                      {n.title}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" component="span">
                      {n.meta}
                    </Typography>
                  </ItemText>
                  <ArrowForward />
                </ItemLink>
              </li>
            ))}
          </Items>
        )}
      </Panel>
    </>
  );
}
