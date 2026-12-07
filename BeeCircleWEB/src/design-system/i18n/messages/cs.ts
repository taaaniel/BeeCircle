import type { Messages } from './pl';

/** Czech strings; must match the Polish shape. */
export const cs: Messages = {
  brand: { name: 'BeeCircle' },
  navigation: { main: 'Hlavní nabídka', badge: 'nové' },
  confirmDialog: { cancel: 'Zrušit' },
  awardCard: { awarded: 'Uděleno' },
  documentCard: { added: 'přidáno', open: 'Otevřít dokument' },
  errorState: {
    title: 'Data se nepodařilo načíst',
    description: 'Zkontrolujte připojení a zkuste to znovu.',
    retry: 'Zkusit znovu',
  },
  eventCard: { attendanceConfirmed: 'Účast potvrzena', confirmAttendance: 'Potvrdit účast' },
  memberStatus: {
    active: 'Aktivní',
    pending: 'Čeká na schválení',
    suspended: 'Pozastaveno',
    archived: 'Archivováno',
  },
  messageCard: { unread: 'Nepřečtená:' },
  passwordField: { show: 'Zobrazit heslo', hide: 'Skrýt heslo' },
  protocolStatus: {
    draft: 'Koncept',
    submitted: 'Odesláno',
    approved: 'Schváleno',
    locked: 'Uzamčeno',
  },
  searchField: { label: 'Hledat', placeholder: 'Hledat…', clear: 'Vymazat hledání' },
  appHeader: {
    userMenu: (language: string) => `Uživatelská nabídka, jazyk: ${language}`,
    signOut: 'Odhlásit se',
  },
  membershipCard: {
    title: 'Členský průkaz',
    memberNumber: (value: string) => `Členské číslo: ${value}`,
    validUntil: 'Platí do',
  },
  notificationCenter: {
    title: 'Oznámení',
    trigger: (unread: number) => (unread ? `Oznámení, nepřečtená: ${unread}` : 'Oznámení'),
    unreadCount: (unread: number) => `Nepřečtená · ${unread}`,
    unreadBadge: 'nepřečtené',
    unreadItem: 'Nepřečtené:',
    markAllRead: 'Označit vše jako přečtené',
    emptyTitle: 'Žádná oznámení',
    emptyDescription: 'Nové informace se zobrazí zde.',
  },
  themeMode: { label: 'Vzhled', light: 'Světlý', dark: 'Tmavý', system: 'Podle systému' },
  layout: { skipToContent: 'Přejít na obsah', back: 'Zpět' },
};
