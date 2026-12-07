import { z } from 'zod';

/** RFC 7807 ProblemDetails as returned by ASP.NET Core (`errors` for validation problems). */
export const problemDetailsSchema = z.looseObject({
  type: z.string().optional(),
  title: z.string().optional(),
  status: z.number().optional(),
  detail: z.string().optional(),
  instance: z.string().optional(),
  errors: z.record(z.string(), z.array(z.string())).optional(),
});

export type ProblemDetails = z.infer<typeof problemDetailsSchema>;

/** Status used for failures where no HTTP response was received. */
export const NETWORK_ERROR_STATUS = 0;

/** Error thrown by `apiClient` for non-2xx responses and network failures. */
export class ApiError extends Error {
  readonly status: number;
  readonly title: string;
  readonly detail?: string;
  readonly type?: string;
  readonly instance?: string;
  readonly errors?: Record<string, string[]>;

  constructor(status: number, problem: ProblemDetails = {}, options?: { cause?: unknown }) {
    const title =
      problem.title ?? (status === NETWORK_ERROR_STATUS ? 'Network error' : `HTTP ${status}`);
    super(problem.detail ?? title, options);
    this.name = 'ApiError';
    this.status = status;
    this.title = title;
    this.detail = problem.detail;
    this.type = problem.type;
    this.instance = problem.instance;
    this.errors = problem.errors;
  }

  get isNetworkError(): boolean {
    return this.status === NETWORK_ERROR_STATUS;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}
