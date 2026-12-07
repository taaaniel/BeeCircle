import { delay } from 'msw';
import { problem } from './problem';

export const DEFAULT_BROWSER_LATENCY_MS = 300;

/** Latency from `VITE_MOCK_LATENCY_MS`; defaults to 300 ms, or 0 under Vitest (`mode === 'test'`). */
export function resolveLatencyMs(raw: string | undefined, mode: string): number {
  const parsed = Number(raw);
  if (raw !== undefined && raw !== '' && Number.isFinite(parsed) && parsed >= 0) return parsed;
  return mode === 'test' ? 0 : DEFAULT_BROWSER_LATENCY_MS;
}

export const mockLatencyMs = resolveLatencyMs(
  import.meta.env.VITE_MOCK_LATENCY_MS,
  import.meta.env.MODE,
);

export const MOCK_ERROR_HEADER = 'x-mock-error';
export const MOCK_ERROR_QUERY = 'mockError';
export const SIMULATED_STATUSES = [400, 401, 403, 404, 409, 422, 500] as const;
type SimulatedStatus = (typeof SIMULATED_STATUSES)[number];

function isSimulatedStatus(value: number): value is SimulatedStatus {
  return (SIMULATED_STATUSES as readonly number[]).includes(value);
}

/**
 * Returns a ProblemDetails response when the request asks for one via the
 * `x-mock-error` header or `?mockError=` query param (e.g. `500`, `404`, `422`).
 */
export function simulatedError(request: Request) {
  const raw =
    request.headers.get(MOCK_ERROR_HEADER) ??
    new URL(request.url).searchParams.get(MOCK_ERROR_QUERY);
  const status = Number(raw);
  if (!raw || !isSimulatedStatus(status)) return undefined;
  if (status === 400 || status === 422) {
    return problem(status, {
      title: 'One or more validation errors occurred.',
      errors: { name: ['The Name field is required.'] },
    });
  }
  return problem(status, { detail: `Simulated ${status} error.` });
}

/** Wraps a resolver with simulated latency and on-demand errors. */
export function withSimulation<Args extends { request: Request }>(
  resolver: (args: Args) => Response | Promise<Response>,
) {
  return async (args: Args): Promise<Response> => {
    await delay(mockLatencyMs);
    return simulatedError(args.request) ?? resolver(args);
  };
}
