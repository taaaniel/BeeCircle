import { apiClient } from './apiClient';

/** Proposed `GET /api/health` response (smoke endpoint). */
export interface HealthDto {
  status: 'ok';
  /** ISO 8601 UTC timestamp. */
  timestamp: string;
}

export const getHealth = (signal?: AbortSignal) => apiClient.get<HealthDto>('/health', { signal });
