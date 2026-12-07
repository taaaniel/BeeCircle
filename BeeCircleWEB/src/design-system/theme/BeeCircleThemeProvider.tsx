import { useState, type ComponentProps, type ElementType, type ReactNode } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import '@fontsource-variable/inter';
import { createBeeCircleTheme, theme } from './theme';

type MuiThemeProviderProps = ComponentProps<typeof ThemeProvider>;

interface BeeCircleThemeProviderProps {
  children: ReactNode;
  /** Initial mode when nothing is stored. Default: follow the system. */
  defaultMode?: 'system' | 'light' | 'dark';
  /** `null` disables persisting the mode (used by Storybook). */
  storageManager?: MuiThemeProviderProps['storageManager'];
  /** Link adapter for `href` on MUI buttons/list items (the app passes a React Router adapter). */
  linkComponent?: ElementType;
}

/** App-wide theme: light/dark/system via MUI color schemes. */
export function BeeCircleThemeProvider({
  children,
  defaultMode = 'system',
  storageManager,
  linkComponent,
}: BeeCircleThemeProviderProps) {
  const [activeTheme] = useState(() =>
    linkComponent ? createBeeCircleTheme({ linkComponent }) : theme,
  );
  return (
    <ThemeProvider theme={activeTheme} defaultMode={defaultMode} storageManager={storageManager}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
