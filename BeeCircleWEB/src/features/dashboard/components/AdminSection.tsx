import AdminPanelSettingsOutlined from '@mui/icons-material/AdminPanelSettingsOutlined';
import ApartmentOutlined from '@mui/icons-material/ApartmentOutlined';
import ManageAccountsOutlined from '@mui/icons-material/ManageAccountsOutlined';
import MonitorHeartOutlined from '@mui/icons-material/MonitorHeartOutlined';
import { useQuery } from '@tanstack/react-query';
import { useId } from 'react';
import { useNavigate } from 'react-router-dom';
import { QuickActionCard, StatisticCard } from '../../../design-system/molecules';
import { getHealth } from '../../../shared/api';
import { useAppMessages } from '../../../shared/i18n';
import { usePermissions } from '../../../shared/permissions';
import type { AdminSummaryDto } from '../api';
import { Grid, Section, SectionTitle } from './dashboard.styles';

/** Technical admin: users and associations counts, system status, roles shortcut. */
export function AdminSection({ data }: { data: AdminSummaryDto }) {
  const { t } = useAppMessages();
  const d = t.dashboard.admin;
  const { can } = usePermissions();
  const navigate = useNavigate();
  const titleId = useId();
  const health = useQuery({ queryKey: ['health'], queryFn: ({ signal }) => getHealth(signal) });
  const status = health.isPending ? d.statusChecking : health.isError ? d.statusDown : d.statusOk;

  return (
    <Section aria-labelledby={titleId}>
      <SectionTitle id={titleId}>{d.title}</SectionTitle>
      <Grid>
        <StatisticCard icon={<ManageAccountsOutlined />} label={d.users} value={data.usersCount} />
        <StatisticCard
          icon={<ApartmentOutlined />}
          label={d.associations}
          value={data.associationsCount}
        />
        <StatisticCard icon={<MonitorHeartOutlined />} label={d.status} value={status} />
        {can('roles.manage') && (
          <QuickActionCard
            icon={<AdminPanelSettingsOutlined />}
            label={t.routes.roles}
            onClick={() => void navigate('/roles')}
          />
        )}
      </Grid>
    </Section>
  );
}
