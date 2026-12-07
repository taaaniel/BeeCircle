import { useId, type ReactNode } from 'react';
import Typography from '@mui/material/Typography';
import { HeadingGroup, PageActions, PageHeader, PageTitle } from '../PageHeading.styles';
import { ListRoot, ListSlot } from './ListLayout.styles';

export interface ListLayoutProps {
  title: string;
  description?: string;
  /** E.g. an "Add member" button; full width on phones. */
  primaryAction?: ReactNode;
  /** E.g. SearchField + FilterBar. */
  filters?: ReactNode;
  /** The list itself. */
  children: ReactNode;
  pagination?: ReactNode;
}

/** List page: heading with primary action, filters, list and pagination slots. */
export function ListLayout({
  title,
  description,
  primaryAction,
  filters,
  children,
  pagination,
}: ListLayoutProps) {
  const titleId = useId();
  return (
    <ListRoot aria-labelledby={titleId}>
      <PageHeader>
        <HeadingGroup>
          <PageTitle id={titleId}>{title}</PageTitle>
          {description && (
            <Typography variant="body2" color="textSecondary">
              {description}
            </Typography>
          )}
        </HeadingGroup>
        {primaryAction && <PageActions>{primaryAction}</PageActions>}
      </PageHeader>
      {filters}
      <ListSlot>{children}</ListSlot>
      {pagination}
    </ListRoot>
  );
}
