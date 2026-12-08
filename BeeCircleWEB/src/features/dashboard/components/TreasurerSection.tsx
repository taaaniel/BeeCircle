import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import ErrorOutlineOutlined from '@mui/icons-material/ErrorOutlineOutlined';
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined';
import Typography from '@mui/material/Typography';
import { useId } from 'react';
import { MemberListItem, StatisticCard } from '../../../design-system/molecules';
import { formatMoney } from '../../../design-system/utils';
import { useAppMessages } from '../../../shared/i18n';
import { memberPaths } from '../../members';
import type { TreasurerSummaryDto } from '../api';
import {
  BlockTitle,
  Column,
  Grid,
  PlainList,
  RowLink,
  Section,
  SectionTitle,
} from './dashboard.styles';

/** Treasurer: this year's fee statistics and members with an unpaid fee. */
export function TreasurerSection({ data }: { data: TreasurerSummaryDto }) {
  const { t, locale } = useAppMessages();
  const d = t.dashboard.treasurer;
  const titleId = useId();

  return (
    <Section aria-labelledby={titleId}>
      <SectionTitle id={titleId}>{d.title}</SectionTitle>
      <Grid>
        <StatisticCard
          icon={<CheckCircleOutlined />}
          label={d.paid(data.year)}
          value={data.paidCount}
        />
        <StatisticCard icon={<ErrorOutlineOutlined />} label={d.unpaid} value={data.unpaidCount} />
        <StatisticCard
          icon={<PaymentsOutlined />}
          label={d.amountDue}
          value={formatMoney(data.amountDueGrosz, locale)}
        />
        <Column>
          <BlockTitle>{d.unpaidMembers}</BlockTitle>
          {data.unpaidMembers.length ? (
            <PlainList>
              {data.unpaidMembers.map((member) => (
                <li key={member.memberId}>
                  <RowLink href={memberPaths.details(member.memberId)}>
                    <MemberListItem
                      name={member.name}
                      status="active"
                      description={`${t.members.number(member.membershipNumber)} · ${formatMoney(member.amountDueGrosz, locale)}`}
                    />
                  </RowLink>
                </li>
              ))}
            </PlainList>
          ) : (
            <Typography variant="body2">{d.allPaid}</Typography>
          )}
        </Column>
      </Grid>
    </Section>
  );
}
