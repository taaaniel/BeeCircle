import { HttpResponse } from 'msw';
import type { ProblemDetails } from '../../shared/api';

const TITLES: Record<number, string> = {
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  409: 'Conflict',
  422: 'Unprocessable Entity',
  500: 'Internal Server Error',
};

/** ProblemDetails response shaped like ASP.NET Core `Results.Problem(...)`. */
export function problem(status: number, overrides: ProblemDetails = {}) {
  return HttpResponse.json<ProblemDetails>(
    {
      type: `https://tools.ietf.org/html/rfc9110#section-15.${status >= 500 ? 6 : 5}`,
      title: TITLES[status] ?? 'Error',
      status,
      ...overrides,
    },
    { status, headers: { 'Content-Type': 'application/problem+json' } },
  );
}
