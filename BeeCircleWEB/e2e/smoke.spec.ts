import { expect, test } from '@playwright/test';

test('app loads and switches theme', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'BeeCircle' })).toBeVisible();
  await page.getByRole('button', { name: 'Ciemny' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-mui-color-scheme', 'dark');
});

test('no horizontal scroll', async ({ page }) => {
  await page.goto('/');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflow).toBe(false);
});
