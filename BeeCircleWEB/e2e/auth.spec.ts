import { expect, test, type Page } from '@playwright/test';

const nav = (page: Page) => page.getByRole('navigation', { name: 'Menu główne' });

test('member signs in and sees permitted navigation only', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Tryb demonstracyjny').first()).toBeVisible();
  await page.getByRole('button', { name: /Anna Nowak/ }).click();

  await expect(page.getByRole('heading', { name: 'Pulpit' })).toBeVisible();
  await expect(nav(page).getByRole('link', { name: /Wiadomości/ })).toBeVisible();
  await expect(nav(page).getByRole('link', { name: /Członkowie/ })).toHaveCount(0);
  await expect(nav(page).getByRole('link', { name: /Role/ })).toHaveCount(0);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflow).toBe(false);

  await page.goto('/roles');
  await expect(page.getByRole('heading', { name: 'Brak dostępu' })).toBeVisible();
});

test('multi-association user selects and switches association', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Jan Kowalski/ }).click();
  await expect(page.getByRole('heading', { name: 'Wybierz koło' })).toBeVisible();

  await page.getByRole('button', { name: /„Nektar”/ }).click();
  await expect(page.getByRole('heading', { name: 'Pulpit' })).toBeVisible();
  await expect(nav(page).getByRole('link', { name: /Członkowie/ })).toBeVisible();

  await page.getByRole('combobox', { name: 'Koło' }).click();
  await page.getByRole('option', { name: /Lipowy Miód/ }).click();
  await expect(page.getByText('Wybrane koło: Koło Pszczelarzy „Lipowy Miód”.')).toBeVisible();
  await expect(nav(page).getByRole('link', { name: /Członkowie/ })).toHaveCount(0);

  await page.getByRole('button', { name: /Menu użytkownika/ }).click();
  await page.getByRole('button', { name: 'Wyloguj' }).click();
  await expect(page.getByRole('heading', { name: 'Zaloguj się' })).toBeVisible();
});
