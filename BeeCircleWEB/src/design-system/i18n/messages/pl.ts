/**
 * Built-in UI strings of the design system (source of truth).
 * Not `as const`: values stay `string`, so `en` can be typed with the same shape.
 */
export const pl = {
  brand: { name: 'BeeCircle' },
  navigation: { main: 'Menu główne', badge: 'nowe' },
  confirmDialog: { cancel: 'Anuluj' },
  awardCard: { awarded: 'Przyznano' },
  documentCard: { added: 'dodano', open: 'Otwórz dokument' },
  errorState: {
    title: 'Nie udało się wczytać danych',
    description: 'Sprawdź połączenie i spróbuj ponownie.',
    retry: 'Spróbuj ponownie',
  },
  eventCard: {
    attendanceConfirmed: 'Obecność potwierdzona',
    confirmAttendance: 'Potwierdź obecność',
  },
  memberStatus: {
    active: 'Aktywny',
    pending: 'Oczekujący',
    suspended: 'Zawieszony',
    archived: 'Zarchiwizowany',
  },
  messageCard: { unread: 'Nieprzeczytana:' },
  passwordField: { show: 'Pokaż hasło', hide: 'Ukryj hasło' },
  protocolStatus: {
    draft: 'Wersja robocza',
    submitted: 'Przesłany',
    approved: 'Zatwierdzony',
    locked: 'Zablokowany',
  },
  searchField: { label: 'Szukaj', placeholder: 'Szukaj…', clear: 'Wyczyść wyszukiwanie' },
  appHeader: {
    userMenu: (language: string) => `Menu użytkownika, język: ${language}`,
    signOut: 'Wyloguj',
  },
  membershipCard: {
    title: 'Legitymacja członkowska',
    memberNumber: (value: string) => `Nr członkowski: ${value}`,
    validUntil: 'Ważna do',
  },
  notificationCenter: {
    title: 'Powiadomienia',
    trigger: (unread: number) =>
      unread ? `Powiadomienia, nieprzeczytane: ${unread}` : 'Powiadomienia',
    unreadCount: (unread: number) => `Nieprzeczytane · ${unread}`,
    unreadBadge: 'nieprzeczytane',
    unreadItem: 'Nieprzeczytane:',
    markAllRead: 'Oznacz wszystkie jako przeczytane',
    emptyTitle: 'Brak powiadomień',
    emptyDescription: 'Nowe informacje pojawią się tutaj.',
  },
  themeMode: { label: 'Motyw', light: 'Jasny', dark: 'Ciemny', system: 'Systemowy' },
  layout: { skipToContent: 'Przejdź do treści', back: 'Wstecz' },
};

export type Messages = typeof pl;
