import { authHandlers } from './auth';
import { healthHandlers } from './health';

/** All mock handlers of the proposed API (browser worker, Vitest server, Storybook). */
export const handlers = [...healthHandlers, ...authHandlers];
