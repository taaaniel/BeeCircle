import { plural } from '../../../design-system/i18n';
import type { Role } from '../../permissions';

/**
 * App-level UI strings (routes, pages, features); source of truth for `AppMessages`.
 * Not `as const`: values stay `string`, so other locales are typed with the same shape.
 */
export const pl = {
  routes: {
    dashboard: 'Pulpit',
    messages: 'Wiadomości',
    events: 'Wydarzenia',
    members: 'Członkowie',
    payments: 'Składki',
    protocols: 'Protokoły',
    chronicle: 'Kronika',
    documents: 'Dokumenty',
    awards: 'Odznaczenia',
    roles: 'Role i dostęp',
    settings: 'Ustawienia',
  },
  /** Short labels for the mobile bottom bar. */
  routesShort: { dashboard: 'Start', payments: 'Składki', roles: 'Role' },
  session: { loading: 'Wczytywanie sesji' },
  dashboard: {
    welcome: (name: string) => `Witaj, ${name}`,
    selectedAssociation: (name: string) => `Wybrane koło: ${name}.`,
  },
  forbidden: {
    title: 'Brak dostępu',
    description: 'Nie masz uprawnień do tej sekcji w wybranym kole.',
    back: 'Wróć do pulpitu',
  },
  placeholder: {
    title: (module: string) => `${module} — moduł w przygotowaniu`,
    description: 'Ta sekcja pojawi się w kolejnych etapach wersji demonstracyjnej.',
  },
  settings: {
    language: 'Język',
    languageDescription:
      'Wybierz język aplikacji. Zmiana działa od razu i zostanie zapamiętana na tym urządzeniu.',
    association: 'Ustawienia koła',
    associationDescription:
      'Ustawienia koła pojawią się w kolejnych etapach wersji demonstracyjnej.',
  },
  auth: {
    demoMode: 'Tryb demonstracyjny',
    login: {
      title: 'Zaloguj się',
      description: 'Wybierz konto demonstracyjne, aby wejść do aplikacji.',
      notice:
        'Logowanie jest symulowane: bez haseł i bez prawdziwych kont. Wszystkie dane są przykładowe.',
      usersLabel: 'Konta demonstracyjne',
      failed: 'Nie udało się zalogować. Spróbuj ponownie.',
    },
    association: {
      title: 'Wybierz koło',
      description: (count: number) =>
        `Masz ${count} ${plural('pl', count, { one: 'koło', few: 'koła', many: 'kół', other: 'koła' })} do wyboru. Uprawnienia zależą od wybranego koła.`,
      none: 'Twoje konto nie należy do żadnego koła.',
      signOut: 'Wyloguj',
    },
    demoPanel: { association: 'Koło', user: 'Użytkownik demo' },
  },
  roles: {
    president: 'Prezes',
    vicePresident: 'Wiceprezes',
    treasurer: 'Skarbnik',
    deputyTreasurer: 'Zastępca skarbnika',
    secretary: 'Sekretarz',
    minuteTaker: 'Protokolant',
    chronicler: 'Kronikarz',
    communicationsCoordinator: 'Koordynator komunikacji',
    eventsCoordinator: 'Koordynator wydarzeń',
    auditCommittee: 'Komisja rewizyjna',
    member: 'Członek',
    technicalAdmin: 'Administrator techniczny',
  } satisfies Record<Role, string>,
};

export type AppMessages = typeof pl;
