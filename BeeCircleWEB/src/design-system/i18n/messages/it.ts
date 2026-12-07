import type { Messages } from './pl';

/** Italian strings; must match the Polish shape. */
export const it: Messages = {
  brand: { name: 'BeeCircle' },
  navigation: { main: 'Menu principale', badge: 'nuovo' },
  confirmDialog: { cancel: 'Annulla' },
  awardCard: { awarded: 'Conferito' },
  documentCard: { added: 'aggiunto', open: 'Apri documento' },
  errorState: {
    title: 'Impossibile caricare i dati',
    description: 'Controlla la connessione e riprova.',
    retry: 'Riprova',
  },
  eventCard: { attendanceConfirmed: 'Presenza confermata', confirmAttendance: 'Conferma presenza' },
  memberStatus: {
    active: 'Attivo',
    pending: 'In attesa',
    suspended: 'Sospeso',
    archived: 'Archiviato',
  },
  messageCard: { unread: 'Non letto:' },
  passwordField: { show: 'Mostra password', hide: 'Nascondi password' },
  protocolStatus: {
    draft: 'Bozza',
    submitted: 'Inviato',
    approved: 'Approvato',
    locked: 'Bloccato',
  },
  searchField: { label: 'Cerca', placeholder: 'Cerca…', clear: 'Cancella ricerca' },
  appHeader: {
    userMenu: (language: string) => `Menu utente, lingua: ${language}`,
    signOut: 'Esci',
  },
  membershipCard: {
    title: 'Tessera associativa',
    memberNumber: (value: string) => `N. socio: ${value}`,
    validUntil: 'Valida fino al',
  },
  notificationCenter: {
    title: 'Notifiche',
    trigger: (unread: number) => (unread ? `Notifiche, non lette: ${unread}` : 'Notifiche'),
    unreadCount: (unread: number) => `Non lette · ${unread}`,
    unreadBadge: 'non lette',
    unreadItem: 'Non letta:',
    markAllRead: 'Segna tutte come lette',
    emptyTitle: 'Nessuna notifica',
    emptyDescription: 'Le nuove informazioni appariranno qui.',
  },
  themeMode: { label: 'Tema', light: 'Chiaro', dark: 'Scuro', system: 'Come il sistema' },
  layout: { skipToContent: 'Vai al contenuto', back: 'Indietro' },
};
