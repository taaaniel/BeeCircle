import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http } from 'msw';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppRoutes } from '../../app/AppRoutes';
import { RouterLinkBehavior } from '../../app/providers';
import { ASSOCIATIONS } from '../../mocks/fixtures/auth';
import { MOCK_SESSION_KEY } from '../../mocks/handlers/auth';
import { server } from '../../mocks/node';
import { resetMembersRepository } from '../../mocks/repositories/membersRepository';
import { problem } from '../../mocks/utils';
import { API_BASE_URL } from '../../shared/api';
import { renderWithProviders } from '../../test/render';
import { ASSOCIATION_STORAGE_KEY, AuthProvider } from '../authentication';

const NEKTAR = ASSOCIATIONS.nektar.id;
const LIPOWY = ASSOCIATIONS.lipowy.id;
const dashboardUrl = `${location.origin}${API_BASE_URL}/associations/:aid/dashboard`;
const year = new Date().getFullYear();

beforeEach(() => resetMembersRepository());

function renderDashboard(userId: string, associationId: string = NEKTAR) {
  sessionStorage.setItem(MOCK_SESSION_KEY, userId);
  sessionStorage.setItem(ASSOCIATION_STORAGE_KEY, associationId);
  const user = userEvent.setup();
  renderWithProviders(
    <MemoryRouter initialEntries={['/']}>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </MemoryRouter>,
    { linkComponent: RouterLinkBehavior },
  );
  return user;
}

const region = (name: string) => screen.findByRole('region', { name });
const noRegion = (name: string) =>
  expect(screen.queryByRole('region', { name })).not.toBeInTheDocument();

describe('dashboard sections by permission', () => {
  it('member sees only the personal section', async () => {
    renderDashboard('user-member');
    const personal = await region('Witaj, Anna Nowak');
    expect(
      within(personal).getByRole('article', { name: 'Legitymacja członkowska' }),
    ).toBeVisible();
    expect(within(personal).getByText(`Moja składka za ${year}`)).toBeVisible();
    expect(within(personal).getByText(/^Do zapłaty do/)).toBeVisible();
    expect(within(personal).getByText('Zebranie zarządu')).toBeVisible();
    expect(within(personal).getByText('Plan zebrania')).toBeVisible();
    expect(within(personal).getByRole('button', { name: 'Składki' })).toBeVisible();
    noRegion('Zarząd');
    noRegion('Składki koła');
    noRegion('Administracja');
  });

  it('president sees the board section and can open "add member"', async () => {
    const user = renderDashboard('user-board');
    const board = await region('Zarząd');
    expect(within(board).getByText('Aktywni członkowie').previousSibling).toHaveTextContent('18');
    expect(within(board).getByText('Oczekujący na przyjęcie')).toBeVisible();
    expect(within(board).getByText('Protokoły do zatwierdzenia')).toBeVisible();
    noRegion('Składki koła');
    noRegion('Administracja');

    await user.click(within(board).getByRole('button', { name: 'Dodaj członka' }));
    expect(await screen.findByRole('heading', { name: 'Nowy członek' })).toBeInTheDocument();
  });

  it('treasurer sees fee statistics in PLN and unpaid members', async () => {
    renderDashboard('user-treasurer');
    const treasurer = await region('Składki koła');
    expect(
      within(treasurer).getByText(`Opłacone składki ${year}`).previousSibling,
    ).toHaveTextContent('14');
    expect(
      within(treasurer)
        .getByText('Kwota do zebrania')
        .previousSibling?.textContent?.replace(/\s/g, ' '),
    ).toBe('600,00 zł');
    expect(within(treasurer).getByRole('link', { name: /Anna Nowak/ })).toHaveAttribute(
      'href',
      '/czlonkowie/m-nektar-1',
    );
    noRegion('Zarząd');
  });

  it('treasurer acting as secretary in Lipowy has no treasurer section', async () => {
    renderDashboard('user-treasurer', LIPOWY);
    expect(await region('Zarząd')).toBeVisible();
    noRegion('Składki koła');
  });

  it('technical admin sees the admin section with system status', async () => {
    renderDashboard('user-admin');
    const admin = await region('Administracja');
    expect(within(admin).getByText('Użytkownicy w kole').previousSibling).toHaveTextContent('4');
    expect(await within(admin).findByText('Działa')).toBeVisible();
    expect(within(admin).getByRole('button', { name: 'Role i dostęp' })).toBeVisible();
  });
});

describe('dashboard loading errors', () => {
  it('shows an error with retry', async () => {
    server.use(http.get(dashboardUrl, () => problem(500), { once: true }));
    const user = renderDashboard('user-member');
    expect(await screen.findByRole('alert')).toHaveTextContent('Nie udało się wczytać danych');
    await user.click(screen.getByRole('button', { name: 'Spróbuj ponownie' }));
    expect(await region('Witaj, Anna Nowak')).toBeVisible();
  });
});
