import type { ReactNode } from 'react';
import ArrowBack from '@mui/icons-material/ArrowBack';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useMessages } from '../../i18n';
import { DetailPane, ListPane, MasterDetailRoot } from './MasterDetailLayout.styles';

export interface MasterDetailLayoutProps {
  /** List pane, e.g. messages. */
  list: ReactNode;
  /** Detail of the selected item. */
  detail: ReactNode;
  /** Below md only one pane fits: `true` shows the detail (with back action), `false` the list. */
  showDetail: boolean;
  /** Back action on phones; typically clears the selection. */
  onBack: () => void;
  /** Overrides the built-in "Back" label. */
  backLabel?: string;
}

/** List + detail side by side from md; one pane at a time on phones. */
export function MasterDetailLayout({
  list,
  detail,
  showDetail,
  onBack,
  backLabel,
}: MasterDetailLayoutProps) {
  const theme = useTheme();
  const isSplit = useMediaQuery(theme.breakpoints.up('md'), { noSsr: true });
  const { t } = useMessages();

  return (
    <MasterDetailRoot>
      {(isSplit || !showDetail) && <ListPane>{list}</ListPane>}
      {(isSplit || showDetail) && (
        <DetailPane>
          {!isSplit && (
            <Button startIcon={<ArrowBack />} onClick={onBack}>
              {backLabel ?? t.layout.back}
            </Button>
          )}
          {detail}
        </DetailPane>
      )}
    </MasterDetailRoot>
  );
}
