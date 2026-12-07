import Typography from '@mui/material/Typography';
import type { ReactElement } from 'react';
import { ActionArea, Texts } from './QuickActionCard.styles';

export interface QuickActionCardProps {
  icon: ReactElement;
  label: string;
  description?: string;
  onClick: () => void;
}

/** Dashboard shortcut tile with button semantics. */
export function QuickActionCard({ icon, label, description, onClick }: QuickActionCardProps) {
  return (
    <ActionArea onClick={onClick}>
      {icon}
      <Texts>
        <Typography variant="subtitle1" component="span">
          {label}
        </Typography>
        {/* text.secondary on background.secondary is 4.48:1 (below AA): description uses text.primary. */}
        {description && <Typography variant="caption">{description}</Typography>}
      </Texts>
    </ActionArea>
  );
}
