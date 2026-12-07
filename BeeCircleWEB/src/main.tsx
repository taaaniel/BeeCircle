import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { BeeCircleThemeProvider } from './design-system/theme';

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');

createRoot(root).render(
  <StrictMode>
    <BeeCircleThemeProvider>
      <App />
    </BeeCircleThemeProvider>
  </StrictMode>,
);
