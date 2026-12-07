import { http, HttpResponse } from 'msw';
import { API_BASE_URL, type HealthDto } from '../../shared/api';
import { withSimulation } from '../utils';

export const healthHandlers = [
  http.get(
    `${API_BASE_URL}/health`,
    withSimulation(() =>
      HttpResponse.json<HealthDto>({ status: 'ok', timestamp: new Date().toISOString() }),
    ),
  ),
];
