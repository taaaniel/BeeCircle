import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AuthProvider } from '../features/authentication';
import { LOCALE_STORAGE_KEY } from '../shared/i18n';
import { renderWithProviders } from '../test/render';
import { mockViewportWidth } from '../test/viewport';
import { AppRoutes } from './AppRoutes';
import { RouterLinkBehavior } from './providers';

let restoreViewport = () => {};
// Desktop: the Sidebar lists every permitted item (the mobile bar shows only 5).
beforeEach(() => {
  restoreViewport = mockViewportWidth(1440);
});
afterEach(() => restoreViewport());

function renderApp(path = '/') {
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

async function loginAs(user: ReturnType<typeof userEvent.setup>, name: string) {
  await user.click(await screen.findByRole('button', { name: new RegExp(name) }));
}

const nav = () => screen.getByRole('navigation', { name: 'Menu główne' });
const navLabels = () =>
  within(nav())
    .getAllByRole('link')
    .map((link) => link.textContent);

describe('routing and permissions', () => {
  it('redirects to login and returns to the requested page after demo login', async () => {
    const user = renderApp('/protokoly');
    expect(await screen.findByRole('heading', { name: 'Zaloguj się' })).toBeInTheDocument();
    expect(screen.getAllByText(/Tryb demonstracyjny/).length).toBeGreaterThan(0);

    await loginAs(user, 'Anna Nowak');
    expect(await screen.findByRole('heading', { name: 'Protokoły' })).toBeInTheDocument();
    expect(screen.getByText(/moduł w przygotowaniu/)).toBeInTheDocument();
  });

  it('filters navigation by permission: member has no Role link', async () => {
    const user = renderApp('/');
    await loginAs(user, 'Anna Nowak');
    await screen.findByRole('heading', { name: 'Pulpit' });
    expect(navLabels()).toEqual([
      'Pulpit',
      'Wiadomości',
      'Wydarzenia',
      'Składki',
      'Protokoły',
      'Kronika',
      'Dokumenty',
      'Odznaczenia',
      'Ustawienia',
    ]);
  });

  it('shows the Forbidden page for a route without permission', async () => {
    const user = renderApp('/role');
    await loginAs(user, 'Anna Nowak');
    expect(await screen.findByRole('heading', { name: 'Brak dostępu' })).toBeInTheDocument();
  });

  it('shows Role to the technical admin and navigates via router links', async () => {
    const user = renderApp('/');
    await loginAs(user, 'Piotr Zieliński');
    await screen.findByRole('heading', { name: 'Pulpit' });
    await user.click(within(nav()).getByRole('link', { name: 'Role i dostęp' }));
    expect(await screen.findByRole('heading', { name: 'Role i dostęp' })).toBeInTheDocument();
    expect(within(nav()).getByRole('link', { name: 'Role i dostęp' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('asks a multi-association user to pick one; switching changes permissions', async () => {
    const user = renderApp('/czlonkowie');
    await loginAs(user, 'Jan Kowalski');
    expect(await screen.findByRole('heading', { name: 'Wybierz koło' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /„Nektar”.*Prezes/ }));
    expect(
      await screen.findByRole('heading', { name: 'Członkowie', level: 1 }),
    ).toBeInTheDocument();
    expect(navLabels()).toContain('Członkowie');

    await user.click(screen.getByRole('combobox', { name: 'Koło' }));
    await user.click(await screen.findByRole('option', { name: /Lipowy Miód/ }));
    expect(await screen.findByRole('heading', { name: 'Brak dostępu' })).toBeInTheDocument();
    expect(navLabels()).not.toContain('Członkowie');
  });

  it('logout clears the session and opens the login page', async () => {
    const user = renderApp('/');
    await loginAs(user, 'Jan Kowalski');
    await user.click(await screen.findByRole('button', { name: /„Nektar”/ }));
    await screen.findByRole('heading', { name: 'Pulpit' });
    expect(sessionStorage.length).toBe(2);

    await user.click(screen.getByRole('button', { name: /Menu użytkownika/ }));
    await user.click(await screen.findByRole('button', { name: 'Wyloguj' }));
    expect(await screen.findByRole('heading', { name: 'Zaloguj się' })).toBeInTheDocument();
    await waitFor(() => expect(sessionStorage.length).toBe(0));
  });
});

describe('settings and language', () => {
  it('lets a plain member switch the language; association settings stay hidden', async () => {
    const user = renderApp('/ustawienia');
    await loginAs(user, 'Anna Nowak');
    expect(await screen.findByRole('heading', { name: 'Ustawienia' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Ustawienia koła' })).not.toBeInTheDocument();

    const languages = screen.getByRole('radiogroup', { name: 'Język' });
    expect(within(languages).getAllByRole('radio')).toHaveLength(11);
    expect(languages.querySelectorAll('[data-locale][aria-hidden="true"] svg')).toHaveLength(11);
    expect(within(languages).getByRole('radio', { name: 'Polski' })).toBeChecked();

    await user.click(within(languages).getByRole('radio', { name: 'English' }));
    expect(await screen.findByRole('heading', { name: 'Settings' })).toBeInTheDocument();
    expect(screen.getByRole('radiogroup', { name: 'Language' })).toBeInTheDocument();
    expect(
      within(screen.getByRole('navigation', { name: 'Main menu' })).getAllByRole('link')[0],
    ).toHaveTextContent('Dashboard');
    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en');
    expect(document.documentElement.lang).toBe('en');
  });

  it('shows association settings to a user with settings.association', async () => {
    const user = renderApp('/ustawienia');
    await loginAs(user, 'Jan Kowalski');
    await user.click(await screen.findByRole('button', { name: /„Nektar”/ }));
    expect(await screen.findByRole('heading', { name: 'Ustawienia koła' })).toBeInTheDocument();
    expect(screen.getByRole('radiogroup', { name: 'Język' })).toBeInTheDocument();
  });

  it('translates the association choice with plural forms', async () => {
    const user = renderApp('/');
    await loginAs(user, 'Jan Kowalski');
    expect(await screen.findByText(/Masz 2 koła do wyboru\./)).toBeInTheDocument();
  });
});
