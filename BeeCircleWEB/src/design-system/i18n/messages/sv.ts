import type { Messages } from './pl';

/** Swedish strings; must match the Polish shape. */
export const sv: Messages = {
  brand: { name: 'BeeCircle' },
  navigation: { main: 'Huvudmeny', badge: 'ny' },
  confirmDialog: { cancel: 'Avbryt' },
  awardCard: { awarded: 'Tilldelad' },
  documentCard: { added: 'tillagd', open: 'Öppna dokument' },
  errorState: {
    title: 'Det gick inte att läsa in uppgifterna',
    description: 'Kontrollera anslutningen och försök igen.',
    retry: 'Försök igen',
  },
  eventCard: { attendanceConfirmed: 'Närvaro bekräftad', confirmAttendance: 'Bekräfta närvaro' },
  memberStatus: {
    active: 'Aktiv',
    pending: 'Väntande',
    suspended: 'Avstängd',
    archived: 'Arkiverad',
  },
  messageCard: { unread: 'Oläst:' },
  passwordField: { show: 'Visa lösenord', hide: 'Dölj lösenord' },
  protocolStatus: { draft: 'Utkast', submitted: 'Inskickat', approved: 'Godkänt', locked: 'Låst' },
  searchField: { label: 'Sök', placeholder: 'Sök…', clear: 'Rensa sökning' },
  appHeader: {
    userMenu: (language: string) => `Användarmeny, språk: ${language}`,
    signOut: 'Logga ut',
  },
  membershipCard: {
    title: 'Medlemskort',
    memberNumber: (value: string) => `Medlemsnr: ${value}`,
    validUntil: 'Giltigt till',
  },
  notificationCenter: {
    title: 'Aviseringar',
    trigger: (unread: number) => (unread ? `Aviseringar, olästa: ${unread}` : 'Aviseringar'),
    unreadCount: (unread: number) => `Olästa · ${unread}`,
    unreadBadge: 'olästa',
    unreadItem: 'Oläst:',
    markAllRead: 'Markera alla som lästa',
    emptyTitle: 'Inga aviseringar',
    emptyDescription: 'Ny information visas här.',
  },
  themeMode: { label: 'Utseende', light: 'Ljust', dark: 'Mörkt', system: 'Som systemet' },
  layout: { skipToContent: 'Hoppa till innehållet', back: 'Tillbaka' },
};
