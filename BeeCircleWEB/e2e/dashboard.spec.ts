import { expect, test } from '@playwright/test';

test('treasurer sees fee statistics on the dashboard', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Maria Wiśniewska/ }).click();
  await expect(page.getByRole('heading', { name: 'Wybierz koło' })).toBeVisible();
  await page.getByRole('button', { name: /„Nektar”/ }).click();
  const fees = page.getByRole('region', { name: 'Składki koła' });
  await expect(fees).toBeVisible();
  await expect(fees.getByText('Kwota do zebrania')).toBeVisible();
  await expect(fees.getByRole('link', { name: /Anna Nowak/ })).toBeVisible();
});

test('member sees the personal dashboard without fee statistics', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Anna Nowak/ }).click();
  await expect(page.getByRole('region', { name: 'Witaj, Anna Nowak' })).toBeVisible();
  await expect(page.getByRole('article', { name: 'Legitymacja członkowska' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Składki koła' })).toHaveCount(0);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflow).toBe(false);
});
