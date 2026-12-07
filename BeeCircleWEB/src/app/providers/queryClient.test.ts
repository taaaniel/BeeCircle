import { describe, expect, it } from 'vitest';
import { ApiError } from '../../shared/api';
import { createQueryClient, shouldRetry } from './queryClient';

describe('query client defaults', () => {
  it('never retries 4xx', () => {
    expect(shouldRetry(0, new ApiError(404))).toBe(false);
    expect(shouldRetry(0, new ApiError(422))).toBe(false);
  });

  it('retries 5xx and network errors once', () => {
    expect(shouldRetry(0, new ApiError(500))).toBe(true);
    expect(shouldRetry(0, new ApiError(0))).toBe(true);
    expect(shouldRetry(1, new ApiError(500))).toBe(false);
  });

  it('uses a 30 s stale time', () => {
    expect(createQueryClient().getDefaultOptions().queries?.staleTime).toBe(30_000);
  });
});
