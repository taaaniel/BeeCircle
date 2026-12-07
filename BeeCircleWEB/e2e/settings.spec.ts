import { expect, test } from '@playwright/test';

test('member switches the language to English; it survives a reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Anna Nowak/ }).click();
  await expect(page.getByRole('heading', { name: 'Pulpit' })).toBeVisible();

  await page.goto('/ustawienia');
  await page.getByRole('radiogroup', { name: 'Język' }).getByText('English').click();

  const nav = page.getByRole('navigation', { name: 'Main menu' });
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
  await expect(nav.getByRole('link', { name: /Messages/ })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
  await expect(nav.getByRole('link', { name: /Messages/ })).toBeVisible();
  await expect(page.getByRole('radio', { name: 'English' })).toBeChecked();
});
