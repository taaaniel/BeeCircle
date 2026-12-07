import { createContext } from 'react';
import type { Permission } from './permissions';

/** Effective permissions in the selected association; empty by default (default deny). */
export const PermissionsContext = createContext<ReadonlySet<Permission>>(new Set());
