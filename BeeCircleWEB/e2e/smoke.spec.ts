import { expect, test } from '@playwright/test';

test('app loads, signs in and switches theme', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/logowanie$/);
  await page.getByRole('button', { name: /Anna Nowak/ }).click();
  await expect(page.getByRole('heading', { name: 'Pulpit' })).toBeVisible();
  await page.getByRole('button', { name: /Menu użytkownika/ }).click();
  await page.getByRole('button', { name: 'Ciemny' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-mui-color-scheme', 'dark');
});

test('no horizontal scroll', async ({ page }) => {
  await page.goto('/logowanie');
  await expect(page.getByRole('heading', { name: 'Zaloguj się' })).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflow).toBe(false);
});
