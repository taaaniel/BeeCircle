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
    loading: 'Wczytywanie pulpitu',
    personal: {
      fee: (year: number) => `Moja składka za ${year}`,
      feePaid: 'Opłacona',
      feeDue: (date: string) => `Do zapłaty do ${date}`,
      upcomingEvents: 'Najbliższe wydarzenia',
      noEvents: 'Brak zaplanowanych wydarzeń.',
      latestMessages: 'Ostatnie wiadomości',
      noMessages: 'Brak wiadomości.',
      quickActions: 'Szybkie działania',
    },
    board: {
      title: 'Zarząd',
      activeMembers: 'Aktywni członkowie',
      pendingMembers: 'Oczekujący na przyjęcie',
      protocolsAwaitingApproval: 'Protokoły do zatwierdzenia',
      sendMessage: 'Wyślij wiadomość',
    },
    treasurer: {
      title: 'Składki koła',
      paid: (year: number) => `Opłacone składki ${year}`,
      unpaid: 'Nieopłacone składki',
      amountDue: 'Kwota do zebrania',
      unpaidMembers: 'Zaległe składki',
      allPaid: 'Wszyscy członkowie opłacili składkę.',
    },
    admin: {
      title: 'Administracja',
      users: 'Użytkownicy w kole',
      associations: 'Koła w systemie',
      status: 'Stan systemu (demo)',
      statusOk: 'Działa',
      statusDown: 'Niedostępny',
      statusChecking: 'Sprawdzanie…',
    },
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
  members: {
    list: {
      description: 'Rejestr osób należących do koła, także tych bez konta w aplikacji.',
      add: 'Dodaj członka',
      searchLabel: 'Szukaj członków',
      searchPlaceholder: 'Imię, nazwisko lub numer',
      filterLabel: 'Filtruj według statusu',
      emptyTitle: 'Brak członków',
      emptyDescription: 'W rejestrze koła nie ma jeszcze żadnych osób.',
      noResultsTitle: 'Nie znaleziono członków',
      noResultsDescription: 'Zmień wyszukiwane słowo lub wyczyść filtry.',
      clearFilters: 'Wyczyść filtry',
      loading: 'Wczytywanie listy członków',
      pagination: 'Strony listy członków',
      total: (count: number) => `Liczba osób: ${count}`,
    },
    number: (value: string) => `Nr ${value}`,
    noAccount: 'Bez konta w aplikacji',
    honorary: 'Członek honorowy',
    details: {
      back: 'Wróć do listy członków',
      loading: 'Wczytywanie danych członka',
      edit: 'Edytuj dane',
      archive: 'Archiwizuj',
      membershipNumber: 'Numer członkowski',
      joinedOn: 'Data przyjęcia',
      leftOn: 'Data odejścia',
      email: 'E-mail',
      phone: 'Telefon',
      address: 'Adres',
      beeColonyCount: 'Liczba rodzin pszczelich',
      notes: 'Uwagi',
      account: 'Konto w aplikacji',
      hasAccount: 'Tak, korzysta z aplikacji',
      noAccountHint:
        'Ta osoba nie ma konta w aplikacji. Ważne informacje przekaż jej osobiście lub telefonicznie.',
      none: 'Brak danych',
      archivedInfo: 'Ten członek jest w archiwum. Jego danych nie można już zmieniać.',
      notFoundTitle: 'Nie znaleziono członka',
      notFoundDescription: 'Ta osoba nie istnieje albo należy do innego koła.',
      archiveTitle: 'Przenieść członka do archiwum?',
      archiveDescription: (name: string) =>
        `${name} zniknie z listy aktywnych członków. Dane zostaną zachowane, ale nie będzie można ich zmieniać.`,
      archiveConfirm: 'Tak, archiwizuj',
      archiveFailed: 'Nie udało się zarchiwizować członka. Odśwież stronę i spróbuj ponownie.',
    },
    form: {
      createTitle: 'Nowy członek',
      editTitle: 'Edycja danych członka',
      description: 'Pola oznaczone gwiazdką (*) trzeba wypełnić.',
      firstName: 'Imię',
      lastName: 'Nazwisko',
      membershipNumber: 'Numer członkowski',
      joinedOn: 'Data przyjęcia',
      email: 'E-mail',
      phone: 'Telefon',
      phoneHint: 'Na przykład +48 600 100 200',
      address: 'Adres',
      notes: 'Uwagi',
      save: 'Zapisz',
      cancel: 'Anuluj',
      required: 'To pole trzeba wypełnić.',
      invalidEmail: 'Wpisz poprawny adres e-mail, na przykład jan@example.com.',
      invalidPhone:
        'Wpisz poprawny numer telefonu: cyfry, spacje lub myślniki, na początku może być +.',
      invalidDate: 'Wybierz poprawną datę.',
      duplicateNumber: 'Ten numer członkowski ma już inna osoba w kole.',
      versionConflict:
        'W międzyczasie ktoś inny zmienił dane tego członka. Odśwież stronę i wprowadź zmiany jeszcze raz.',
      failed: 'Nie udało się zapisać zmian. Spróbuj ponownie.',
    },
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
