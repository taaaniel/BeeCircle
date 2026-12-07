import { plural } from '../../../design-system/i18n';
import type { AppMessages } from './pl';

/** Italian app strings (common informal UI style). */
export const it: AppMessages = {
  routes: {
    dashboard: 'Bacheca',
    messages: 'Messaggi',
    events: 'Eventi',
    members: 'Soci',
    payments: 'Quote associative',
    protocols: 'Verbali',
    chronicle: 'Cronaca',
    documents: 'Documenti',
    awards: 'Onorificenze',
    roles: 'Ruoli e accessi',
    settings: 'Impostazioni',
  },
  routesShort: { dashboard: 'Home', payments: 'Quote', roles: 'Ruoli' },
  session: { loading: 'Caricamento della sessione' },
  dashboard: {
    welcome: (name: string) => `Benvenuto/a, ${name}`,
    selectedAssociation: (name: string) => `Associazione selezionata: ${name}.`,
  },
  forbidden: {
    title: 'Accesso negato',
    description: 'Non hai i permessi per questa sezione nell’associazione selezionata.',
    back: 'Torna alla bacheca',
  },
  placeholder: {
    title: (module: string) => `${module} — in arrivo`,
    description: 'Questa sezione sarà aggiunta in una fase successiva della demo.',
  },
  settings: {
    language: 'Lingua',
    languageDescription:
      'Scegli la lingua dell’app. La modifica vale subito e viene ricordata su questo dispositivo.',
    association: 'Impostazioni dell’associazione',
    associationDescription:
      'Le impostazioni dell’associazione saranno aggiunte in una fase successiva della demo.',
  },
  auth: {
    demoMode: 'Modalità demo',
    login: {
      title: 'Accedi',
      description: 'Scegli un account demo per entrare nell’app.',
      notice:
        'L’accesso è simulato: niente password e nessun account reale. Tutti i dati sono di esempio.',
      usersLabel: 'Account demo',
      failed: 'Accesso non riuscito. Riprova.',
    },
    association: {
      title: 'Scegli l’associazione',
      description: (count: number) =>
        `Puoi scegliere tra ${count} ${plural('it', count, { one: 'associazione', other: 'associazioni' })}. I permessi dipendono dall’associazione scelta.`,
      none: 'Il tuo account non appartiene a nessuna associazione.',
      signOut: 'Esci',
    },
    demoPanel: { association: 'Associazione', user: 'Utente demo' },
  },
  roles: {
    president: 'Presidente',
    vicePresident: 'Vicepresidente',
    treasurer: 'Tesoriere',
    deputyTreasurer: 'Vicetesoriere',
    secretary: 'Segretario',
    minuteTaker: 'Verbalizzante',
    chronicler: 'Cronista',
    communicationsCoordinator: 'Responsabile della comunicazione',
    eventsCoordinator: 'Responsabile degli eventi',
    auditCommittee: 'Collegio dei revisori',
    member: 'Socio',
    technicalAdmin: 'Amministratore tecnico',
  },
};
