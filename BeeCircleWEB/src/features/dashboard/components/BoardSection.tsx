import GroupOutlined from '@mui/icons-material/GroupOutlined';
import HourglassEmptyOutlined from '@mui/icons-material/HourglassEmptyOutlined';
import PersonAddOutlined from '@mui/icons-material/PersonAddOutlined';
import SendOutlined from '@mui/icons-material/SendOutlined';
import SummarizeOutlined from '@mui/icons-material/SummarizeOutlined';
import { useId } from 'react';
import { useNavigate } from 'react-router-dom';
import { QuickActionCard, StatisticCard } from '../../../design-system/molecules';
import { useAppMessages } from '../../../shared/i18n';
import { usePermissions } from '../../../shared/permissions';
import { memberPaths } from '../../members';
import type { BoardSummaryDto } from '../api';
import { Grid, Section, SectionTitle } from './dashboard.styles';

/** Board: member and protocol counts, add member / send message shortcuts. */
export function BoardSection({ data }: { data: BoardSummaryDto }) {
  const { t } = useAppMessages();
  const d = t.dashboard.board;
  const { can } = usePermissions();
  const navigate = useNavigate();
  const titleId = useId();

  return (
    <Section aria-labelledby={titleId}>
      <SectionTitle id={titleId}>{d.title}</SectionTitle>
      <Grid>
        {data.activeMembers !== null && (
          <StatisticCard
            icon={<GroupOutlined />}
            label={d.activeMembers}
            value={data.activeMembers}
          />
        )}
        {data.pendingMembers !== null && (
          <StatisticCard
            icon={<HourglassEmptyOutlined />}
            label={d.pendingMembers}
            value={data.pendingMembers}
          />
        )}
        {data.protocolsAwaitingApproval !== null && (
          <StatisticCard
            icon={<SummarizeOutlined />}
            label={d.protocolsAwaitingApproval}
            value={data.protocolsAwaitingApproval}
          />
        )}
        {can('members.manage') && (
          <QuickActionCard
            icon={<PersonAddOutlined />}
            label={t.members.list.add}
            onClick={() => void navigate(memberPaths.create)}
          />
        )}
        {can('messages.send') && (
          <QuickActionCard
            icon={<SendOutlined />}
            label={d.sendMessage}
            onClick={() => void navigate('/wiadomosci')}
          />
        )}
      </Grid>
    </Section>
  );
}
