import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { StateCard } from './EmptyState.styles';

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
}

/** Placeholder for an empty list with an optional primary action. */
export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <StateCard>
      <Typography variant="subtitle1" component="h2">
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" color="textSecondary">
          {description}
        </Typography>
      )}
      {action && (
        <Button variant="contained" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </StateCard>
  );
}
