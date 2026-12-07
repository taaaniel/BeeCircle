import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { AppLocaleProvider, QueryProvider, RouterLinkBehavior } from './app/providers';
import { BeeCircleThemeProvider } from './design-system/theme';

/** Starts the MSW worker before the first render; the import is tree-shaken when disabled. */
async function enableMocking() {
  if (import.meta.env.VITE_ENABLE_MSW !== 'true') return;
  const { worker } = await import('./mocks/browser');
  await worker.start({ onUnhandledFrame: 'bypass' });
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');

void enableMocking().then(() =>
  createRoot(root).render(
    <StrictMode>
      <QueryProvider>
        <AppLocaleProvider>
          <BeeCircleThemeProvider linkComponent={RouterLinkBehavior}>
            <App />
          </BeeCircleThemeProvider>
        </AppLocaleProvider>
      </QueryProvider>
    </StrictMode>,
  ),
);
