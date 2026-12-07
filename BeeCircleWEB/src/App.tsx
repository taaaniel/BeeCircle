import Typography from '@mui/material/Typography';
import { ThemeModeToggle } from './design-system/theme';
import { Page } from './App.styles';

/** Temporary shell until WEB-012 adds routing and layouts. */
export function App() {
  return (
    <Page as="main" maxWidth="md">
      <Typography variant="h1">BeeCircle</Typography>
      <Typography color="text.secondary">
        Aplikacja dla kół pszczelarskich — wersja demonstracyjna.
      </Typography>
      <ThemeModeToggle />
    </Page>
  );
}
