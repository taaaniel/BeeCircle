import EventOutlined from '@mui/icons-material/EventOutlined';
import FolderOutlined from '@mui/icons-material/FolderOutlined';
import MailOutlined from '@mui/icons-material/MailOutlined';
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined';
import Typography from '@mui/material/Typography';
import { useId, type ReactElement } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  EventCard,
  MessageCard,
  QuickActionCard,
  StatisticCard,
} from '../../../design-system/molecules';
import { MembershipCard } from '../../../design-system/organisms';
import { formatDate, formatMoney } from '../../../design-system/utils';
import { useAppMessages, type AppMessages } from '../../../shared/i18n';
import { usePermissions, type Permission } from '../../../shared/permissions';
import type { PersonalSummaryDto } from '../api';
import { BlockTitle, Column, Grid, PlainList, Section, SectionTitle } from './dashboard.styles';

interface ModuleLink {
  id: keyof AppMessages['routes'];
  path: string;
  permission: Permission;
  icon: ReactElement;
}

/** Modules offered as quick actions (shown only with their read permission). */
const MODULES: readonly ModuleLink[] = [
  { id: 'messages', path: '/wiadomosci', permission: 'messages.read', icon: <MailOutlined /> },
  { id: 'events', path: '/wydarzenia', permission: 'events.read', icon: <EventOutlined /> },
  {
    id: 'payments',
    path: '/skladki',
    permission: 'payments.readOwn',
    icon: <PaymentsOutlined />,
  },
  { id: 'documents', path: '/dokumenty', permission: 'documents.read', icon: <FolderOutlined /> },
];

interface PersonalSectionProps {
  data: PersonalSummaryDto;
  userName: string;
  associationName: string;
}

/** Every member: greeting, own card and fee, upcoming events, latest messages, quick actions. */
export function PersonalSection({ data, userName, associationName }: PersonalSectionProps) {
  const { t, locale } = useAppMessages();
  const d = t.dashboard.personal;
  const { can } = usePermissions();
  const navigate = useNavigate();
  const titleId = useId();
  const { membership, ownFee, upcomingEvents, latestMessages } = data;
  const modules = MODULES.filter((module) => can(module.permission));

  return (
    <Section aria-labelledby={titleId}>
      <div>
        <SectionTitle id={titleId}>{t.dashboard.welcome(userName)}</SectionTitle>
        <Typography variant="body2" color="textSecondary">
          {t.dashboard.selectedAssociation(associationName)}
        </Typography>
      </div>
      <Grid>
        {membership && (
          <MembershipCard
            memberName={userName}
            associationName={associationName}
            memberNumber={membership.membershipNumber}
            validUntil={membership.validUntil}
            status={membership.status}
          />
        )}
        {ownFee && (
          <StatisticCard
            icon={<PaymentsOutlined />}
            label={d.fee(ownFee.year)}
            value={formatMoney(ownFee.amountGrosz, locale)}
            trend={
              ownFee.paid
                ? d.feePaid
                : d.feeDue(formatDate(ownFee.dueOn, locale, { dateStyle: 'medium' }))
            }
          />
        )}
        {upcomingEvents && (
          <Column>
            <BlockTitle>{d.upcomingEvents}</BlockTitle>
            {upcomingEvents.length ? (
              <PlainList>
                {upcomingEvents.map((event) => (
                  <li key={event.id}>
                    <EventCard
                      title={event.title}
                      startsAt={event.startsAt}
                      place={event.location}
                    />
                  </li>
                ))}
              </PlainList>
            ) : (
              <Typography variant="body2">{d.noEvents}</Typography>
            )}
          </Column>
        )}
        {latestMessages && (
          <Column>
            <BlockTitle>{d.latestMessages}</BlockTitle>
            {latestMessages.length ? (
              <PlainList>
                {latestMessages.map((message) => (
                  <li key={message.id}>
                    <MessageCard
                      sender={message.sender}
                      subject={message.subject}
                      preview={message.preview}
                      sentAt={message.sentAt}
                      unread={message.unread}
                      href="/wiadomosci"
                    />
                  </li>
                ))}
              </PlainList>
            ) : (
              <Typography variant="body2">{d.noMessages}</Typography>
            )}
          </Column>
        )}
        {modules.length > 0 && (
          <Column>
            <BlockTitle>{d.quickActions}</BlockTitle>
            {modules.map((module) => (
              <QuickActionCard
                key={module.id}
                icon={module.icon}
                label={t.routes[module.id]}
                onClick={() => void navigate(module.path)}
              />
            ))}
          </Column>
        )}
      </Grid>
    </Section>
  );
}
