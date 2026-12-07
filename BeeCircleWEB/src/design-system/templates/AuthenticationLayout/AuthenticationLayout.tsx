import { useId, type ReactNode } from 'react';
import Typography from '@mui/material/Typography';
import { Logo } from '../../foundations/brand';
import { AuthCard, Root, Title, TopPattern, BottomPattern } from './AuthenticationLayout.styles';

export interface AuthenticationLayoutProps {
  /** Page heading (h1), e.g. "Sign in". */
  title: string;
  description?: string;
  children: ReactNode;
}

/** Signed-out pages: centered card with logo, title and form slot on a honeycomb background. */
export function AuthenticationLayout({ title, description, children }: AuthenticationLayoutProps) {
  const titleId = useId();
  return (
    <Root>
      <TopPattern />
      <BottomPattern />
      <AuthCard aria-labelledby={titleId}>
        <Logo size={48} />
        <Title id={titleId}>{title}</Title>
        {description && (
          <Typography variant="body2" color="textSecondary">
            {description}
          </Typography>
        )}
        {children}
      </AuthCard>
    </Root>
  );
}
