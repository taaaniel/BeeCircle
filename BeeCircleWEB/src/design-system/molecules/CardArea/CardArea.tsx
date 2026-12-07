import type { ReactNode } from 'react';
import { ActionArea, StaticArea } from './CardArea.styles';

export interface CardLinkProps {
  /** Renders the card body as a link. */
  href?: string;
  /** Renders the card body as a button (or click handler of the link when `href` is set). */
  onClick?: () => void;
}

/** Padded card body: link (`href`), button (`onClick`) or static content. */
export function CardArea({ href, onClick, children }: CardLinkProps & { children: ReactNode }) {
  if (href) {
    return (
      <ActionArea component="a" href={href} onClick={onClick}>
        {children}
      </ActionArea>
    );
  }
  if (onClick) return <ActionArea onClick={onClick}>{children}</ActionArea>;
  return <StaticArea>{children}</StaticArea>;
}
