import { http, HttpResponse } from 'msw';
import { API_BASE_URL } from '../../shared/api';
import { ASSOCIATIONS, DEMO_USERS, type DemoUserFixture } from '../fixtures/auth';
import { problem, withSimulation } from '../utils';

/** Simulates the server-side session cookie; demo only, kept per browser tab. */
export const MOCK_SESSION_KEY = 'beecircle.mock.sessionUserId';

const associationName = (id: string) =>
  Object.values(ASSOCIATIONS).find((association) => association.id === id)?.name ?? id;

function toSession(user: DemoUserFixture) {
  return {
    user: { id: user.id, name: user.name },
    associations: user.memberships.map(({ associationId, roles }) => ({
      id: associationId,
      name: associationName(associationId),
      roles,
    })),
  };
}

const currentUser = () => DEMO_USERS.find((u) => u.id === sessionStorage.getItem(MOCK_SESSION_KEY));

export const authHandlers = [
  http.get(
    `${API_BASE_URL}/auth/demo-users`,
    withSimulation(() =>
      HttpResponse.json(DEMO_USERS.map(({ id, name, description }) => ({ id, name, description }))),
    ),
  ),
  http.post(
    `${API_BASE_URL}/auth/demo-login`,
    withSimulation(async ({ request }) => {
      const body: unknown = await request.json().catch(() => null);
      const userId =
        typeof body === 'object' && body !== null && 'userId' in body ? body.userId : undefined;
      if (typeof userId !== 'string' || !userId) {
        return problem(400, {
          title: 'One or more validation errors occurred.',
          errors: { userId: ['The UserId field is required.'] },
        });
      }
      const user = DEMO_USERS.find((u) => u.id === userId);
      if (!user) return problem(404, { detail: `Demo user '${userId}' was not found.` });
      sessionStorage.setItem(MOCK_SESSION_KEY, user.id);
      return HttpResponse.json(toSession(user));
    }),
  ),
  http.get(
    `${API_BASE_URL}/auth/session`,
    withSimulation(() => {
      const user = currentUser();
      return user ? HttpResponse.json(toSession(user)) : problem(401);
    }),
  ),
  http.post(
    `${API_BASE_URL}/auth/logout`,
    withSimulation(() => {
      sessionStorage.removeItem(MOCK_SESSION_KEY);
      return new HttpResponse(null, { status: 204 });
    }),
  ),
];
