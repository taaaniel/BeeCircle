import { useState, type ReactNode } from 'react';
import { QueryClientProvider, type QueryClient } from '@tanstack/react-query';
import { createQueryClient } from './queryClient';

/** TanStack Query provider; pass `client` in tests/stories, otherwise one is created per mount. */
export function QueryProvider({ client, children }: { client?: QueryClient; children: ReactNode }) {
  const [defaultClient] = useState(() => client ?? createQueryClient());
  return <QueryClientProvider client={defaultClient}>{children}</QueryClientProvider>;
}
