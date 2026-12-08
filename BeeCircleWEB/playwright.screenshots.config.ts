import { defineConfig } from '@playwright/test';
import base from './playwright.config';

/** Regenerates README screenshots (not part of the test suite). */
export default defineConfig({ ...base, testDir: './scripts', testMatch: 'screenshots.spec.ts' });
