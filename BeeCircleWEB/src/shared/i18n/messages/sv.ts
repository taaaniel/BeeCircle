import { plural } from '../../../design-system/i18n';
import type { AppMessages } from './pl';

/** Swedish app strings. */
export const sv: AppMessages = {
  routes: {
    dashboard: 'Översikt',
    messages: 'Meddelanden',
    events: 'Evenemang',
    members: 'Medlemmar',
    payments: 'Medlemsavgifter',
    protocols: 'Mötesprotokoll',
    chronicle: 'Krönika',
    documents: 'Dokument',
    awards: 'Utmärkelser',
    roles: 'Roller och åtkomst',
    settings: 'Inställningar',
  },
  routesShort: { dashboard: 'Start', payments: 'Avgifter', roles: 'Roller' },
  session: { loading: 'Sessionen läses in' },
  dashboard: {
    welcome: (name: string) => `Välkommen, ${name}`,
    selectedAssociation: (name: string) => `Vald förening: ${name}.`,
  },
  forbidden: {
    title: 'Ingen åtkomst',
    description: 'Du har inte behörighet till den här delen i den valda föreningen.',
    back: 'Tillbaka till översikten',
  },
  placeholder: {
    title: (module: string) => `${module} – kommer snart`,
    description: 'Den här delen läggs till i ett senare steg av demoversionen.',
  },
  settings: {
    language: 'Språk',
    languageDescription:
      'Välj språk för appen. Ändringen gäller direkt och sparas på den här enheten.',
    association: 'Föreningens inställningar',
    associationDescription:
      'Föreningens inställningar läggs till i ett senare steg av demoversionen.',
  },
  auth: {
    demoMode: 'Demoläge',
    login: {
      title: 'Logga in',
      description: 'Välj ett demokonto för att öppna appen.',
      notice:
        'Inloggningen är bara simulerad: inga lösenord och inga riktiga konton. Alla uppgifter är exempel.',
      usersLabel: 'Demokonton',
      failed: 'Inloggningen misslyckades. Försök igen.',
    },
    association: {
      title: 'Välj förening',
      description: (count: number) =>
        `Du kan välja mellan ${count} ${plural('sv', count, { one: 'förening', other: 'föreningar' })}. Dina behörigheter beror på vald förening.`,
      none: 'Ditt konto tillhör ingen förening.',
      signOut: 'Logga ut',
    },
    demoPanel: { association: 'Förening', user: 'Demoanvändare' },
  },
  roles: {
    president: 'Ordförande',
    vicePresident: 'Vice ordförande',
    treasurer: 'Kassör',
    deputyTreasurer: 'Vice kassör',
    secretary: 'Sekreterare',
    minuteTaker: 'Protokollförare',
    chronicler: 'Krönikör',
    communicationsCoordinator: 'Kommunikationsansvarig',
    eventsCoordinator: 'Evenemangsansvarig',
    auditCommittee: 'Revisorer',
    member: 'Medlem',
    technicalAdmin: 'Teknisk administratör',
  },
};
