import { authHandlers } from './auth';
import { dashboardHandlers } from './dashboard';
import { healthHandlers } from './health';
import { membersHandlers } from './members';

/** All mock handlers of the proposed API (browser worker, Vitest server, Storybook). */
export const handlers = [
  ...healthHandlers,
  ...authHandlers,
  ...membersHandlers,
  ...dashboardHandlers,
];
