import { plural } from '../../../design-system/i18n';
import type { AppMessages } from './pl';

/** German app strings (formal "Sie"). */
export const de: AppMessages = {
  routes: {
    dashboard: 'Übersicht',
    messages: 'Nachrichten',
    events: 'Veranstaltungen',
    members: 'Mitglieder',
    payments: 'Mitgliedsbeiträge',
    protocols: 'Protokolle',
    chronicle: 'Vereinschronik',
    documents: 'Dokumente',
    awards: 'Auszeichnungen',
    roles: 'Rollen und Zugriff',
    settings: 'Einstellungen',
  },
  routesShort: { dashboard: 'Start', payments: 'Beiträge', roles: 'Rollen' },
  session: { loading: 'Sitzung wird geladen' },
  dashboard: {
    welcome: (name: string) => `Willkommen, ${name}`,
    selectedAssociation: (name: string) => `Ausgewählter Verein: ${name}.`,
  },
  forbidden: {
    title: 'Kein Zugriff',
    description: 'Sie haben im ausgewählten Verein keine Berechtigung für diesen Bereich.',
    back: 'Zurück zur Übersicht',
  },
  placeholder: {
    title: (module: string) => `${module} – in Vorbereitung`,
    description: 'Dieser Bereich folgt in einer späteren Version der Demo.',
  },
  settings: {
    language: 'Sprache',
    languageDescription:
      'Wählen Sie die Sprache der App. Die Änderung gilt sofort und wird auf diesem Gerät gespeichert.',
    association: 'Vereinseinstellungen',
    associationDescription: 'Die Vereinseinstellungen folgen in einer späteren Version der Demo.',
  },
  auth: {
    demoMode: 'Demo-Modus',
    login: {
      title: 'Anmelden',
      description: 'Wählen Sie ein Demo-Konto, um die App zu öffnen.',
      notice:
        'Die Anmeldung ist nur simuliert: keine Passwörter und keine echten Konten. Alle Daten sind Beispieldaten.',
      usersLabel: 'Demo-Konten',
      failed: 'Die Anmeldung ist fehlgeschlagen. Bitte versuchen Sie es erneut.',
    },
    association: {
      title: 'Verein auswählen',
      description: (count: number) =>
        `Sie gehören ${count} ${plural('de', count, { one: 'Verein', other: 'Vereinen' })} an. Ihre Berechtigungen hängen vom ausgewählten Verein ab.`,
      none: 'Ihr Konto gehört zu keinem Verein.',
      signOut: 'Abmelden',
    },
    demoPanel: { association: 'Verein', user: 'Demo-Benutzer' },
  },
  roles: {
    president: 'Vorsitzender',
    vicePresident: 'Stellv. Vorsitzender',
    treasurer: 'Kassenwart',
    deputyTreasurer: 'Stellv. Kassenwart',
    secretary: 'Schriftführer',
    minuteTaker: 'Protokollführer',
    chronicler: 'Chronist',
    communicationsCoordinator: 'Kommunikationsbeauftragter',
    eventsCoordinator: 'Veranstaltungsbeauftragter',
    auditCommittee: 'Kassenprüfung',
    member: 'Mitglied',
    technicalAdmin: 'Technischer Administrator',
  },
};
