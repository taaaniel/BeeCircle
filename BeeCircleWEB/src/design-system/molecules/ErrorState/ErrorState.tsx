import ErrorOutline from '@mui/icons-material/ErrorOutlineOutlined';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useMessages } from '../../i18n';
import { StateCard } from '../EmptyState/EmptyState.styles';
import { Heading } from './ErrorState.styles';

export interface ErrorStateProps {
  onRetry: () => void;
  title?: string;
  description?: string;
}

/** Load failure message with a retry button. */
export function ErrorState({ onRetry, title, description }: ErrorStateProps) {
  const { t } = useMessages();
  return (
    <StateCard role="alert">
      <Heading>
        <ErrorOutline aria-hidden />
        {title ?? t.errorState.title}
      </Heading>
      <Typography variant="body2" color="textSecondary">
        {description ?? t.errorState.description}
      </Typography>
      <Button variant="contained" onClick={onRetry}>
        {t.errorState.retry}
      </Button>
    </StateCard>
  );
}
