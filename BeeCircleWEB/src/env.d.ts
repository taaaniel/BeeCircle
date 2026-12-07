/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the API; relative (`/api`) or absolute. Default `/api`. */
  readonly VITE_API_BASE_URL?: string;
  /** `'true'` starts the MSW worker before the app renders. */
  readonly VITE_ENABLE_MSW?: string;
  /** Simulated mock latency in ms (browser default 300, tests 0). */
  readonly VITE_MOCK_LATENCY_MS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
