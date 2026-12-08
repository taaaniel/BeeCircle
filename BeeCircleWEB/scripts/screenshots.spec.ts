import { test, type Page } from '@playwright/test';

/** README screenshots of the app in English: `npm run screenshots` → ../docs/screenshots. */
const OUT = '../docs/screenshots';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('beecircle.locale', 'en'));
});

async function signIn(page: Page, user: RegExp) {
  await page.goto('/');
  await page.getByRole('button', { name: user }).click();
  const choose = page.getByRole('button', { name: /^Koło Pszczelarzy „Nektar”/ });
  const nav = page.getByRole('navigation', { name: 'Main menu' });
  await Promise.race([choose.waitFor(), nav.waitFor()]);
  if (await choose.isVisible()) await choose.click();
  await nav.waitFor();
}

const shot = (page: Page, name: string) =>
  page.screenshot({ path: `${OUT}/${name}.png`, animations: 'disabled' });

test('desktop', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop');
  await page.goto('/login');
  await page.getByRole('button', { name: /Anna Nowak/ }).waitFor();
  await shot(page, 'login');

  await signIn(page, /Jan Kowalski/);
  await page.getByRole('region').first().waitFor();
  await page.waitForLoadState('networkidle');
  await shot(page, 'dashboard-board');

  await page.goto('/members');
  await page.getByRole('list', { name: 'Members' }).waitFor();
  await shot(page, 'members-list');

  await page.getByRole('list', { name: 'Members' }).getByRole('link').first().click();
  await page.waitForLoadState('networkidle');
  await shot(page, 'member-details');

  await page.goto('/members/new');
  await page.getByRole('textbox').first().waitFor();
  await shot(page, 'member-form');
});

test('mobile', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile');
  await signIn(page, /Maria Wiśniewska/);
  await page.waitForLoadState('networkidle');
  await shot(page, 'dashboard-treasurer-mobile');

  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/members');
  await page.waitForLoadState('networkidle');
  await shot(page, 'members-mobile-dark');
});
