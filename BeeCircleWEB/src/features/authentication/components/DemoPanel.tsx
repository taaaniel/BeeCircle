import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { useId } from 'react';
import { StatusChip } from '../../../design-system/atoms';
import { useDemoLogin, useDemoUsers } from '../api';
import { useAuth } from '../context';
import { useAppMessages } from '../../../shared/i18n';
import { Field, PanelRoot } from './DemoPanel.styles';

/** Demo-only control: switch the selected association or the signed-in demo user quickly. */
export function DemoPanel() {
  const { session, association, selectAssociation } = useAuth();
  const { t } = useAppMessages();
  const users = useDemoUsers();
  const login = useDemoLogin();
  const titleId = useId();
  if (!session) return null;

  return (
    <PanelRoot aria-labelledby={titleId}>
      <span id={titleId}>
        <StatusChip label={t.auth.demoMode} tone="warning" />
      </span>
      {session.associations.length > 1 && (
        <Field>
          <TextField
            select
            fullWidth
            size="small"
            label={t.auth.demoPanel.association}
            value={association?.id ?? ''}
            onChange={(event) => selectAssociation(event.target.value)}
          >
            {session.associations.map((a) => (
              <MenuItem key={a.id} value={a.id}>
                {a.name}
              </MenuItem>
            ))}
          </TextField>
        </Field>
      )}
      {users.data && (
        <Field>
          <TextField
            select
            fullWidth
            size="small"
            label={t.auth.demoPanel.user}
            value={session.user.id}
            disabled={login.isPending}
            onChange={(event) => login.mutate(event.target.value)}
          >
            {users.data.map((user) => (
              <MenuItem key={user.id} value={user.id}>
                {user.name}
              </MenuItem>
            ))}
          </TextField>
        </Field>
      )}
    </PanelRoot>
  );
}
