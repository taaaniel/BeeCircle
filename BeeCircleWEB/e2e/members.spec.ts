import { expect, test } from '@playwright/test';

test('president searches, opens and edits a member', async ({ page }) => {
  await page.goto('/czlonkowie');
  await page.getByRole('button', { name: /Jan Kowalski/ }).click();
  await expect(page.getByRole('heading', { name: 'Wybierz koło' })).toBeVisible();
  await page.getByRole('button', { name: /„Nektar”/ }).click();
  await expect(page.getByRole('heading', { name: 'Członkowie', level: 2 })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Dodaj członka' })).toBeVisible();

  await page.getByRole('searchbox', { name: 'Szukaj członków' }).fill('wójcik');
  await expect(page).toHaveURL(/q=w%C3%B3jcik/);
  await page.getByRole('link', { name: /Stanisław Wójcik/ }).click();
  await expect(page.getByRole('heading', { name: 'Stanisław Wójcik' })).toBeVisible();
  await expect(page.getByText(/nie ma konta w aplikacji/)).toBeVisible();

  await page.getByRole('link', { name: 'Edytuj dane' }).click();
  await page.getByLabel('Telefon').fill('+48 55 999 88 77');
  await page.getByRole('button', { name: 'Zapisz' }).click();
  await expect(page.getByRole('heading', { name: 'Stanisław Wójcik' })).toBeVisible();
  await expect(page.getByText('+48 55 999 88 77')).toBeVisible();
});

test('member without members.manage cannot add members', async ({ page }) => {
  await page.goto('/czlonkowie');
  await page.getByRole('button', { name: /Maria Wiśniewska/ }).click();
  await expect(page.getByRole('heading', { name: 'Wybierz koło' })).toBeVisible();
  await page.getByRole('button', { name: /„Nektar”/ }).click();
  await expect(page.getByRole('heading', { name: 'Członkowie', level: 2 })).toBeVisible();
  await expect(page.getByRole('link', { name: /Halina Kamińska/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Dodaj członka' })).toHaveCount(0);

  await page.goto('/czlonkowie/nowy');
  await expect(page.getByRole('heading', { name: 'Brak dostępu' })).toBeVisible();
});
