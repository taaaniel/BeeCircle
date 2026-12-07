import type { Messages } from './pl';

/** Slovak strings; must match the Polish shape. */
export const sk: Messages = {
  brand: { name: 'BeeCircle' },
  navigation: { main: 'Hlavná ponuka', badge: 'nové' },
  confirmDialog: { cancel: 'Zrušiť' },
  awardCard: { awarded: 'Udelené' },
  documentCard: { added: 'pridané', open: 'Otvoriť dokument' },
  errorState: {
    title: 'Údaje sa nepodarilo načítať',
    description: 'Skontrolujte pripojenie a skúste to znova.',
    retry: 'Skúsiť znova',
  },
  eventCard: { attendanceConfirmed: 'Účasť potvrdená', confirmAttendance: 'Potvrdiť účasť' },
  memberStatus: {
    active: 'Aktívne',
    pending: 'Čaká na schválenie',
    suspended: 'Pozastavené',
    archived: 'Archivované',
  },
  messageCard: { unread: 'Neprečítaná:' },
  passwordField: { show: 'Zobraziť heslo', hide: 'Skryť heslo' },
  protocolStatus: {
    draft: 'Koncept',
    submitted: 'Odoslané',
    approved: 'Schválené',
    locked: 'Uzamknuté',
  },
  searchField: { label: 'Hľadať', placeholder: 'Hľadať…', clear: 'Vymazať hľadanie' },
  appHeader: {
    userMenu: (language: string) => `Používateľská ponuka, jazyk: ${language}`,
    signOut: 'Odhlásiť sa',
  },
  membershipCard: {
    title: 'Členský preukaz',
    memberNumber: (value: string) => `Členské číslo: ${value}`,
    validUntil: 'Platí do',
  },
  notificationCenter: {
    title: 'Upozornenia',
    trigger: (unread: number) => (unread ? `Upozornenia, neprečítané: ${unread}` : 'Upozornenia'),
    unreadCount: (unread: number) => `Neprečítané · ${unread}`,
    unreadBadge: 'neprečítané',
    unreadItem: 'Neprečítané:',
    markAllRead: 'Označiť všetko ako prečítané',
    emptyTitle: 'Žiadne upozornenia',
    emptyDescription: 'Nové informácie sa zobrazia tu.',
  },
  themeMode: { label: 'Vzhľad', light: 'Svetlý', dark: 'Tmavý', system: 'Podľa systému' },
  layout: { skipToContent: 'Prejsť na obsah', back: 'Späť' },
};
