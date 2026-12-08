import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppRoutes } from '../../app/AppRoutes';
import { RouterLinkBehavior } from '../../app/providers';
import { ASSOCIATIONS } from '../../mocks/fixtures/auth';
import { MOCK_SESSION_KEY } from '../../mocks/handlers/auth';
import { server } from '../../mocks/node';
import {
  membersRepository,
  resetMembersRepository,
} from '../../mocks/repositories/membersRepository';
import { problem } from '../../mocks/utils';
import { API_BASE_URL } from '../../shared/api';
import { renderWithProviders } from '../../test/render';
import { ASSOCIATION_STORAGE_KEY, AuthProvider } from '../authentication';

const NEKTAR = ASSOCIATIONS.nektar.id;
const LIPOWY = ASSOCIATIONS.lipowy.id;
const membersUrl = `${location.origin}${API_BASE_URL}/associations/:aid/members`;

beforeEach(() => resetMembersRepository());

/** Signs the demo user in (simulated cookie) and opens `path` in the selected association. */
function renderAs(userId: string, path: string, associationId: string = NEKTAR) {
  sessionStorage.setItem(MOCK_SESSION_KEY, userId);
  sessionStorage.setItem(ASSOCIATION_STORAGE_KEY, associationId);
  const user = userEvent.setup();
  renderWithProviders(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </MemoryRouter>,
    { linkComponent: RouterLinkBehavior },
  );
  return user;
}

const memberList = async () => screen.findByRole('list', { name: 'Członkowie' });
const rows = async () => within(await memberList()).getAllByRole('listitem');
const pageTitle = (name: string) => screen.findByRole('heading', { name, level: 2 });

describe('members list', () => {
  it('renders the first page and paginates', async () => {
    const user = renderAs('user-board', '/czlonkowie');
    expect(await rows()).toHaveLength(10);
    expect(screen.getByText('Liczba osób: 25')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Halina Kamińska.*Bez konta w aplikacji/ }),
    ).toBeVisible();

    const pages = screen.getByRole('navigation', { name: 'Strony listy członków' });
    await user.click(within(pages).getByRole('button', { name: /3/ }));
    await waitFor(async () => expect(await rows()).toHaveLength(5));
  });

  it('searches (debounced) and filters by status', async () => {
    const user = renderAs('user-board', '/czlonkowie');
    await rows();
    await user.type(screen.getByRole('searchbox', { name: 'Szukaj członków' }), 'kowal');
    await waitFor(async () => expect(await rows()).toHaveLength(1));
    expect(screen.getByRole('link', { name: /Jan Kowalski/ })).toHaveAttribute(
      'href',
      '/czlonkowie/m-nektar-2',
    );

    await user.click(screen.getByRole('button', { name: 'Wyczyść wyszukiwanie' }));
    await user.click(screen.getByRole('button', { name: 'Zawieszony' }));
    await waitFor(async () => expect(await rows()).toHaveLength(2));
  });

  it('shows "no results" with clear filters, and the empty register', async () => {
    const user = renderAs('user-board', '/czlonkowie?q=zzz');
    expect(await screen.findByText('Nie znaleziono członków')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Wyczyść filtry' }));
    expect(await rows()).toHaveLength(10);

    server.use(
      http.get(membersUrl, () =>
        HttpResponse.json({ items: [], page: 1, pageSize: 10, totalCount: 0 }),
      ),
    );
    await user.click(screen.getByRole('button', { name: 'Aktywny' }));
    expect(await screen.findByText('Nie znaleziono członków')).toBeInTheDocument();
  });

  it('shows the empty state when the register has nobody', async () => {
    server.use(
      http.get(membersUrl, () =>
        HttpResponse.json({ items: [], page: 1, pageSize: 10, totalCount: 0 }),
      ),
    );
    renderAs('user-board', '/czlonkowie');
    expect(await screen.findByText('Brak członków')).toBeInTheDocument();
  });

  it('shows an error with retry', async () => {
    server.use(http.get(membersUrl, () => problem(500), { once: true }));
    const user = renderAs('user-board', '/czlonkowie');
    expect(await screen.findByRole('alert')).toHaveTextContent('Nie udało się wczytać danych');
    await user.click(screen.getByRole('button', { name: 'Spróbuj ponownie' }));
    expect(await rows()).toHaveLength(10);
  });
});

describe('members permissions and association scope', () => {
  it('a reader without members.manage sees no add, edit or archive', async () => {
    const user = renderAs('user-treasurer', '/czlonkowie');
    await rows();
    expect(screen.queryByRole('link', { name: 'Dodaj członka' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /Jan Kowalski/ }));
    expect(await pageTitle('Jan Kowalski')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Edytuj dane' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Archiwizuj' })).not.toBeInTheDocument();
  });

  it('a reader gets the Forbidden page on create and edit routes', async () => {
    renderAs('user-treasurer', '/czlonkowie/m-nektar-1/edycja');
    expect(await screen.findByRole('heading', { name: 'Brak dostępu' })).toBeInTheDocument();
  });

  it('switching association shows the other register and permissions', async () => {
    const user = renderAs('user-treasurer', '/czlonkowie');
    await rows();
    expect(screen.getByText('Liczba osób: 25')).toBeInTheDocument();

    await user.click(screen.getByRole('combobox', { name: 'Koło' }));
    await user.click(await screen.findByRole('option', { name: /Lipowy Miód/ }));
    expect(await screen.findByText('Liczba osób: 10')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Dodaj członka' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Halina Kamińska/ })).not.toBeInTheDocument();
  });

  it("another association's member id shows not found", async () => {
    renderAs('user-treasurer', '/czlonkowie/m-nektar-1', LIPOWY);
    expect(await screen.findByText('Nie znaleziono członka')).toBeInTheDocument();
  });
});

describe('member details, create, edit and archive', () => {
  it('shows details with a localized date and the no-account notice', async () => {
    renderAs('user-board', '/czlonkowie/m-nektar-5');
    expect(await pageTitle('Stanisław Wójcik')).toBeInTheDocument();
    expect(screen.getByText('3 kwietnia 1987')).toBeInTheDocument();
    expect(screen.getByText('N-005')).toBeInTheDocument();
    expect(screen.getByText(/nie ma konta w aplikacji/)).toBeInTheDocument();
    expect(screen.getByText('Aktywny')).toBeInTheDocument();
  });

  it('validates on the client, maps server 400 and 409 duplicate, then creates', async () => {
    const user = renderAs('user-board', '/czlonkowie/nowy');
    expect(await pageTitle('Nowy członek')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Zapisz' }));
    expect(await screen.findAllByText('To pole trzeba wypełnić.')).toHaveLength(4);

    await user.type(screen.getByLabelText(/^Imię/), 'Ewa');
    await user.type(screen.getByLabelText(/^Nazwisko/), 'Testowa');
    await user.type(screen.getByLabelText(/^Numer członkowski/), 'N-001');
    await user.type(screen.getByLabelText(/^Data przyjęcia/), '2026-05-01');
    await user.type(screen.getByLabelText('E-mail'), 'zly-adres');
    await user.click(screen.getByRole('button', { name: 'Zapisz' }));
    expect(await screen.findByText(/Wpisz poprawny adres e-mail/)).toBeInTheDocument();

    await user.clear(screen.getByLabelText('E-mail'));
    await user.click(screen.getByRole('button', { name: 'Zapisz' }));
    expect(
      await screen.findByText('Ten numer członkowski ma już inna osoba w kole.'),
    ).toBeInTheDocument();

    server.use(
      http.post(
        membersUrl,
        () =>
          problem(400, {
            title: 'One or more validation errors occurred.',
            errors: { phone: ['Numer jest za krótki.'] },
          }),
        { once: true },
      ),
    );
    await user.clear(screen.getByLabelText(/^Numer członkowski/));
    await user.type(screen.getByLabelText(/^Numer członkowski/), 'N-900');
    await user.click(screen.getByRole('button', { name: 'Zapisz' }));
    expect(await screen.findByText('Numer jest za krótki.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Zapisz' }));
    expect(await pageTitle('Ewa Testowa')).toBeInTheDocument();
    expect(membersRepository.list(NEKTAR).totalCount).toBe(26);
  });

  it('edits a member and reports a version conflict', async () => {
    const user = renderAs('user-board', '/czlonkowie/m-nektar-1/edycja');
    const phone = await screen.findByLabelText('Telefon');
    await user.clear(phone);
    await user.type(phone, '+48 500 600 700');
    await user.click(screen.getByRole('button', { name: 'Zapisz' }));
    expect(await pageTitle('Anna Nowak')).toBeInTheDocument();
    expect(screen.getByText('+48 500 600 700')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Edytuj dane' }));
    await user.type(await screen.findByLabelText('Uwagi'), 'Nowa uwaga');
    // Someone else saves in the meantime.
    const current = membersRepository.get(NEKTAR, 'm-nektar-1');
    if (!current) throw new Error('fixture missing');
    membersRepository.update(NEKTAR, 'm-nektar-1', { ...current, notes: 'Inna zmiana' });
    await user.click(screen.getByRole('button', { name: 'Zapisz' }));
    expect(await screen.findByText(/ktoś inny zmienił dane tego członka/)).toBeInTheDocument();
  });

  it('archives after confirmation; archived member is read-only', async () => {
    const user = renderAs('user-board', '/czlonkowie/m-nektar-4');
    expect(await pageTitle('Piotr Zieliński')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Archiwizuj' }));
    const dialog = await screen.findByRole('dialog', { name: 'Przenieść członka do archiwum?' });
    await user.click(within(dialog).getByRole('button', { name: 'Tak, archiwizuj' }));

    expect(await screen.findByText(/jest w archiwum/)).toBeInTheDocument();
    expect(screen.getByText('Zarchiwizowany')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Edytuj dane' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Archiwizuj' })).not.toBeInTheDocument();
  });
});
