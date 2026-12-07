import type { Messages } from './pl';

/** Greek strings; must match the Polish shape. */
export const el: Messages = {
  brand: { name: 'BeeCircle' },
  navigation: { main: 'Κύριο μενού', badge: 'νέο' },
  confirmDialog: { cancel: 'Ακύρωση' },
  awardCard: { awarded: 'Απονεμήθηκε' },
  documentCard: { added: 'προστέθηκε', open: 'Άνοιγμα εγγράφου' },
  errorState: {
    title: 'Δεν ήταν δυνατή η φόρτωση των δεδομένων',
    description: 'Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.',
    retry: 'Δοκιμάστε ξανά',
  },
  eventCard: {
    attendanceConfirmed: 'Η συμμετοχή επιβεβαιώθηκε',
    confirmAttendance: 'Επιβεβαίωση συμμετοχής',
  },
  memberStatus: {
    active: 'Ενεργό',
    pending: 'Σε αναμονή',
    suspended: 'Σε αναστολή',
    archived: 'Αρχειοθετημένο',
  },
  messageCard: { unread: 'Μη αναγνωσμένο:' },
  passwordField: { show: 'Εμφάνιση κωδικού', hide: 'Απόκρυψη κωδικού' },
  protocolStatus: {
    draft: 'Πρόχειρο',
    submitted: 'Υποβλήθηκε',
    approved: 'Εγκρίθηκε',
    locked: 'Κλειδωμένο',
  },
  searchField: { label: 'Αναζήτηση', placeholder: 'Αναζήτηση…', clear: 'Εκκαθάριση αναζήτησης' },
  appHeader: {
    userMenu: (language: string) => `Μενού χρήστη, γλώσσα: ${language}`,
    signOut: 'Αποσύνδεση',
  },
  membershipCard: {
    title: 'Κάρτα μέλους',
    memberNumber: (value: string) => `Αρ. μέλους: ${value}`,
    validUntil: 'Ισχύει έως',
  },
  notificationCenter: {
    title: 'Ειδοποιήσεις',
    trigger: (unread: number) =>
      unread ? `Ειδοποιήσεις, μη αναγνωσμένες: ${unread}` : 'Ειδοποιήσεις',
    unreadCount: (unread: number) => `Μη αναγνωσμένες · ${unread}`,
    unreadBadge: 'μη αναγνωσμένες',
    unreadItem: 'Μη αναγνωσμένη:',
    markAllRead: 'Σήμανση όλων ως αναγνωσμένων',
    emptyTitle: 'Δεν υπάρχουν ειδοποιήσεις',
    emptyDescription: 'Οι νέες πληροφορίες θα εμφανίζονται εδώ.',
  },
  themeMode: { label: 'Εμφάνιση', light: 'Φωτεινή', dark: 'Σκοτεινή', system: 'Όπως το σύστημα' },
  layout: { skipToContent: 'Μετάβαση στο περιεχόμενο', back: 'Πίσω' },
};
