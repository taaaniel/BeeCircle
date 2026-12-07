import { useId, type ReactNode } from 'react';
import ArrowBack from '@mui/icons-material/ArrowBack';
import Button from '@mui/material/Button';
import { useMessages } from '../../i18n';
import { HeadingGroup, PageActions, PageHeader, PageTitle } from '../PageHeading.styles';
import { BackSlot, Columns, DetailsRoot, Meta } from './DetailsLayout.styles';

export interface DetailsLayoutProps {
  title: string;
  /** Parent list URL; renders a "Back" link. */
  backHref?: string;
  /** Overrides the built-in "Back" label, e.g. "Back to members". */
  backLabel?: string;
  /** Status chips or meta text under the title. */
  meta?: ReactNode;
  actions?: ReactNode;
  /** Secondary column, beside the content from md, below it on phones. */
  aside?: ReactNode;
  children: ReactNode;
}

/** Details page: back link, heading with meta and actions, content and optional aside column. */
export function DetailsLayout({
  title,
  backHref,
  backLabel,
  meta,
  actions,
  aside,
  children,
}: DetailsLayoutProps) {
  const titleId = useId();
  const { t } = useMessages();
  return (
    <DetailsRoot aria-labelledby={titleId}>
      {backHref && (
        <BackSlot>
          <Button href={backHref} startIcon={<ArrowBack />}>
            {backLabel ?? t.layout.back}
          </Button>
        </BackSlot>
      )}
      <PageHeader>
        <HeadingGroup>
          <PageTitle id={titleId}>{title}</PageTitle>
          {meta && <Meta>{meta}</Meta>}
        </HeadingGroup>
        {actions && <PageActions>{actions}</PageActions>}
      </PageHeader>
      <Columns>
        <div>{children}</div>
        {aside && <div>{aside}</div>}
      </Columns>
    </DetailsRoot>
  );
}
