import { apiClient } from '../../../shared/api';
import type { DashboardDto } from './dto';

export const getDashboard = (aid: string, signal?: AbortSignal) =>
  apiClient.get<DashboardDto>(`/associations/${encodeURIComponent(aid)}/dashboard`, { signal });
