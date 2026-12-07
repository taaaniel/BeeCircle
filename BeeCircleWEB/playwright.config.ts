import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://localhost:4173' },
  webServer: {
    // Separate build with the MSW mock API (demo login needs it); `dist` stays a mock-free build.
    command: 'npx vite build --outDir dist-e2e && npx vite preview --outDir dist-e2e --port 4173',
    env: { VITE_ENABLE_MSW: 'true', VITE_MOCK_LATENCY_MS: '0' },
    port: 4173,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
