import type { ComponentProps, ReactNode } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import '@fontsource-variable/inter';
import { theme } from './theme';

type MuiThemeProviderProps = ComponentProps<typeof ThemeProvider>;

interface BeeCircleThemeProviderProps {
  children: ReactNode;
  /** Initial mode when nothing is stored. Default: follow the system. */
  defaultMode?: 'system' | 'light' | 'dark';
  /** `null` disables persisting the mode (used by Storybook). */
  storageManager?: MuiThemeProviderProps['storageManager'];
}

/** App-wide theme: light/dark/system via MUI color schemes. */
export function BeeCircleThemeProvider({
  children,
  defaultMode = 'system',
  storageManager,
}: BeeCircleThemeProviderProps) {
  return (
    <ThemeProvider theme={theme} defaultMode={defaultMode} storageManager={storageManager}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
