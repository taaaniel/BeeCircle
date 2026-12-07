import { plural } from '../../../design-system/i18n';
import type { AppMessages } from './pl';

/** Greek app strings (polite plural). */
export const el: AppMessages = {
  routes: {
    dashboard: 'Αρχική σελίδα',
    messages: 'Μηνύματα',
    events: 'Εκδηλώσεις',
    members: 'Μέλη',
    payments: 'Συνδρομές',
    protocols: 'Πρακτικά',
    chronicle: 'Χρονικό',
    documents: 'Έγγραφα',
    awards: 'Διακρίσεις',
    roles: 'Ρόλοι και πρόσβαση',
    settings: 'Ρυθμίσεις',
  },
  routesShort: { dashboard: 'Αρχική', payments: 'Συνδρομές', roles: 'Ρόλοι' },
  session: { loading: 'Φόρτωση συνεδρίας' },
  dashboard: {
    welcome: (name: string) => `Καλώς ήρθατε, ${name}`,
    selectedAssociation: (name: string) => `Επιλεγμένος σύλλογος: ${name}.`,
  },
  forbidden: {
    title: 'Δεν έχετε πρόσβαση',
    description: 'Δεν έχετε δικαίωμα πρόσβασης σε αυτή την ενότητα στον επιλεγμένο σύλλογο.',
    back: 'Επιστροφή στην αρχική',
  },
  placeholder: {
    title: (module: string) => `${module} — σύντομα διαθέσιμο`,
    description: 'Αυτή η ενότητα θα προστεθεί σε επόμενο στάδιο της έκδοσης επίδειξης.',
  },
  settings: {
    language: 'Γλώσσα',
    languageDescription:
      'Επιλέξτε τη γλώσσα της εφαρμογής. Η αλλαγή ισχύει αμέσως και αποθηκεύεται σε αυτή τη συσκευή.',
    association: 'Ρυθμίσεις συλλόγου',
    associationDescription:
      'Οι ρυθμίσεις του συλλόγου θα προστεθούν σε επόμενο στάδιο της έκδοσης επίδειξης.',
  },
  auth: {
    demoMode: 'Λειτουργία επίδειξης',
    login: {
      title: 'Σύνδεση',
      description: 'Επιλέξτε έναν λογαριασμό επίδειξης για να μπείτε στην εφαρμογή.',
      notice:
        'Η σύνδεση είναι προσομοίωση: χωρίς κωδικούς και χωρίς πραγματικούς λογαριασμούς. Όλα τα δεδομένα είναι ενδεικτικά.',
      usersLabel: 'Λογαριασμοί επίδειξης',
      failed: 'Η σύνδεση απέτυχε. Δοκιμάστε ξανά.',
    },
    association: {
      title: 'Επιλέξτε σύλλογο',
      description: (count: number) =>
        `Μπορείτε να επιλέξετε ανάμεσα σε ${count} ${plural('el', count, { one: 'σύλλογο', other: 'συλλόγους' })}. Τα δικαιώματά σας εξαρτώνται από τον επιλεγμένο σύλλογο.`,
      none: 'Ο λογαριασμός σας δεν ανήκει σε κανέναν σύλλογο.',
      signOut: 'Αποσύνδεση',
    },
    demoPanel: { association: 'Σύλλογος', user: 'Χρήστης επίδειξης' },
  },
  roles: {
    president: 'Πρόεδρος',
    vicePresident: 'Αντιπρόεδρος',
    treasurer: 'Ταμίας',
    deputyTreasurer: 'Αναπληρωτής ταμίας',
    secretary: 'Γραμματέας',
    minuteTaker: 'Πρακτικογράφος',
    chronicler: 'Χρονικογράφος',
    communicationsCoordinator: 'Υπεύθυνος επικοινωνίας',
    eventsCoordinator: 'Υπεύθυνος εκδηλώσεων',
    auditCommittee: 'Εξελεγκτική επιτροπή',
    member: 'Μέλος',
    technicalAdmin: 'Τεχνικός διαχειριστής',
  },
};
