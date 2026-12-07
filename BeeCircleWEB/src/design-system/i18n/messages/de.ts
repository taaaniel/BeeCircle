import type { Messages } from './pl';

/** German strings; must match the Polish shape. */
export const de: Messages = {
  brand: { name: 'BeeCircle' },
  navigation: { main: 'Hauptmenü', badge: 'neu' },
  confirmDialog: { cancel: 'Abbrechen' },
  awardCard: { awarded: 'Verliehen' },
  documentCard: { added: 'hinzugefügt', open: 'Dokument öffnen' },
  errorState: {
    title: 'Die Daten konnten nicht geladen werden',
    description: 'Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
    retry: 'Erneut versuchen',
  },
  eventCard: {
    attendanceConfirmed: 'Teilnahme bestätigt',
    confirmAttendance: 'Teilnahme bestätigen',
  },
  memberStatus: {
    active: 'Aktiv',
    pending: 'Ausstehend',
    suspended: 'Ruhend',
    archived: 'Archiviert',
  },
  messageCard: { unread: 'Ungelesen:' },
  passwordField: { show: 'Passwort anzeigen', hide: 'Passwort verbergen' },
  protocolStatus: {
    draft: 'Entwurf',
    submitted: 'Eingereicht',
    approved: 'Genehmigt',
    locked: 'Gesperrt',
  },
  searchField: { label: 'Suchen', placeholder: 'Suchen…', clear: 'Suche löschen' },
  appHeader: {
    userMenu: (language: string) => `Benutzermenü, Sprache: ${language}`,
    signOut: 'Abmelden',
  },
  membershipCard: {
    title: 'Mitgliedsausweis',
    memberNumber: (value: string) => `Mitgliedsnr.: ${value}`,
    validUntil: 'Gültig bis',
  },
  notificationCenter: {
    title: 'Benachrichtigungen',
    trigger: (unread: number) =>
      unread ? `Benachrichtigungen, ungelesen: ${unread}` : 'Benachrichtigungen',
    unreadCount: (unread: number) => `Ungelesen · ${unread}`,
    unreadBadge: 'ungelesen',
    unreadItem: 'Ungelesen:',
    markAllRead: 'Alle als gelesen markieren',
    emptyTitle: 'Keine Benachrichtigungen',
    emptyDescription: 'Neue Informationen erscheinen hier.',
  },
  themeMode: { label: 'Darstellung', light: 'Hell', dark: 'Dunkel', system: 'Wie im System' },
  layout: { skipToContent: 'Zum Inhalt springen', back: 'Zurück' },
};
