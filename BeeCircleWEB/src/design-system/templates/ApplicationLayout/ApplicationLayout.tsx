import { useId, type ReactNode } from 'react';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useMessages } from '../../i18n';
import {
  AppHeader,
  MobileWebNavigation,
  NavigationRail,
  Sidebar,
  type AppHeaderProps,
  type NavItem,
} from '../../organisms';
import { Body, Main, Root, SideNavSlot, SkipLink } from './ApplicationLayout.styles';

export interface ApplicationLayoutProps {
  navItems: NavItem[];
  activeId?: string;
  header: AppHeaderProps;
  /** Shown under the logo in the desktop Sidebar, e.g. the association name. */
  associationName?: string;
  children: ReactNode;
}

/**
 * Signed-in app shell: skip link, Sidebar (≥lg) / NavigationRail (md–lg) / MobileWebNavigation (<md),
 * AppHeader and a scrollable `<main>`. Only the navigation for the current breakpoint is rendered.
 */
export function ApplicationLayout({
  navItems,
  activeId,
  header,
  associationName,
  children,
}: ApplicationLayoutProps) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'), { noSsr: true });
  const isTablet = useMediaQuery(theme.breakpoints.up('md'), { noSsr: true }) && !isDesktop;
  const mainId = useId();
  const { t } = useMessages();

  return (
    <Root>
      <SkipLink href={`#${mainId}`}>{t.layout.skipToContent}</SkipLink>
      {(isDesktop || isTablet) && (
        <SideNavSlot>
          {isDesktop ? (
            <Sidebar items={navItems} activeId={activeId} subtitle={associationName} />
          ) : (
            <NavigationRail items={navItems} activeId={activeId} />
          )}
        </SideNavSlot>
      )}
      <Body>
        <AppHeader {...header} />
        <Main id={mainId} tabIndex={-1}>
          {children}
        </Main>
        {!isDesktop && !isTablet && <MobileWebNavigation items={navItems} activeId={activeId} />}
      </Body>
    </Root>
  );
}
