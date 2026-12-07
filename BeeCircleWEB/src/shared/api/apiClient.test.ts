import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import { server } from '../../mocks/node';
import { problem } from '../../mocks/utils';
import { apiClient, buildUrl } from './apiClient';
import { ApiError } from './ApiError';
import { getHealth } from './health';

const url = (path: string) => `${location.origin}/api${path}`;

describe('apiClient', () => {
  it('returns parsed JSON on success (getHealth smoke)', async () => {
    const health = await getHealth();
    expect(health.status).toBe('ok');
    expect(new Date(health.timestamp).toISOString()).toBe(health.timestamp);
  });

  it('serializes query params (arrays, skips nullish) and sends JSON bodies', async () => {
    server.use(
      http.post(url('/echo'), async ({ request }) =>
        HttpResponse.json({ search: new URL(request.url).search, body: await request.json() }),
      ),
    );
    const result = await apiClient.post<{ search: string; body: unknown }>(
      '/echo',
      { name: 'Pasieka' },
      { query: { page: 1, tag: ['a', 'b'], empty: undefined, none: null } },
    );
    expect(result).toEqual({ search: '?page=1&tag=a&tag=b', body: { name: 'Pasieka' } });
  });

  it('returns undefined for 204 No Content', async () => {
    server.use(http.delete(url('/items/1'), () => new HttpResponse(null, { status: 204 })));
    await expect(apiClient.delete('/items/1')).resolves.toBeUndefined();
  });

  it('maps ProblemDetails to ApiError', async () => {
    server.use(
      http.post(url('/members'), () =>
        problem(422, {
          title: 'One or more validation errors occurred.',
          detail: 'Invalid member.',
          instance: '/api/members',
          errors: { email: ['Email is invalid.'] },
        }),
      ),
    );
    const error = await apiClient.post('/members', {}).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      status: 422,
      title: 'One or more validation errors occurred.',
      detail: 'Invalid member.',
      instance: '/api/members',
      errors: { email: ['Email is invalid.'] },
      message: 'Invalid member.',
    });
  });

  it('handles non-JSON error bodies', async () => {
    server.use(http.get(url('/broken'), () => new HttpResponse('Bad gateway', { status: 502 })));
    const error = await apiClient.get('/broken').catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 502, title: 'HTTP 502', errors: undefined });
  });

  it('wraps network failures in ApiError with status 0', async () => {
    server.use(http.get(url('/offline'), () => HttpResponse.error()));
    const error = await apiClient.get('/offline').catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 0, title: 'Network error', isNetworkError: true });
  });

  it('rethrows aborts unchanged', async () => {
    const controller = new AbortController();
    controller.abort();
    const error = await getHealth(controller.signal).catch((e: unknown) => e);
    expect(error).not.toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ name: 'AbortError' });
  });

  it('builds URLs from the API base', () => {
    expect(buildUrl('/health')).toBe(url('/health'));
  });
});
