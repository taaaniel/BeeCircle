import { describe, expect, it } from 'vitest';
import { ApiError, apiClient } from '../../shared/api';
import { MOCK_ERROR_HEADER, resolveLatencyMs, simulatedError } from './simulation';

describe('mock latency', () => {
  it('uses VITE_MOCK_LATENCY_MS when valid', () => {
    expect(resolveLatencyMs('1200', 'development')).toBe(1200);
    expect(resolveLatencyMs('0', 'development')).toBe(0);
  });

  it('defaults to 300 ms in the browser and 0 in tests', () => {
    expect(resolveLatencyMs(undefined, 'development')).toBe(300);
    expect(resolveLatencyMs('abc', 'development')).toBe(300);
    expect(resolveLatencyMs(undefined, 'test')).toBe(0);
  });
});

describe('mock error simulation', () => {
  it('ignores requests without a known error code', () => {
    expect(simulatedError(new Request('http://localhost/api/health'))).toBeUndefined();
    expect(
      simulatedError(new Request('http://localhost/api/health?mockError=418')),
    ).toBeUndefined();
  });

  it.each([404, 500])('returns ProblemDetails %i via header', async (status) => {
    const error = await apiClient
      .get('/health', { headers: { [MOCK_ERROR_HEADER]: String(status) } })
      .catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status, detail: `Simulated ${status} error.` });
  });

  it('returns validation ProblemDetails 422 via query param', async () => {
    const error = await apiClient
      .get('/health', { query: { mockError: 422 } })
      .catch((e: unknown) => e);
    expect(error).toMatchObject({ status: 422, errors: { name: ['The Name field is required.'] } });
  });
});
