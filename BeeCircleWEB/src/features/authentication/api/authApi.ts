import { apiClient, isApiError } from '../../../shared/api';
import { toSession, type DemoUserDto, type Session, type SessionDto } from './dto';

export const getDemoUsers = (signal?: AbortSignal) =>
  apiClient.get<DemoUserDto[]>('/auth/demo-users', { signal });

/** Current session, or `null` when signed out (401). */
export async function getSession(signal?: AbortSignal): Promise<Session | null> {
  try {
    return toSession(await apiClient.get<SessionDto>('/auth/session', { signal }));
  } catch (error) {
    if (isApiError(error) && error.status === 401) return null;
    throw error;
  }
}

export const demoLogin = async (userId: string) =>
  toSession(await apiClient.post<SessionDto>('/auth/demo-login', { userId }));

export const logout = () => apiClient.post<undefined>('/auth/logout');
