import { plural } from '../../../design-system/i18n';
import type { AppMessages } from './pl';

/** English app strings (British spelling). */
export const en: AppMessages = {
  routes: {
    dashboard: 'Dashboard',
    messages: 'Messages',
    events: 'Events',
    members: 'Members',
    payments: 'Membership fees',
    protocols: 'Meeting minutes',
    chronicle: 'Chronicle',
    documents: 'Documents',
    awards: 'Awards',
    roles: 'Roles and access',
    settings: 'Settings',
  },
  routesShort: { dashboard: 'Home', payments: 'Fees', roles: 'Roles' },
  session: { loading: 'Loading your session' },
  dashboard: {
    welcome: (name: string) => `Welcome, ${name}`,
    selectedAssociation: (name: string) => `Selected association: ${name}.`,
  },
  forbidden: {
    title: 'No access',
    description: 'You do not have permission to open this section in the selected association.',
    back: 'Back to the dashboard',
  },
  placeholder: {
    title: (module: string) => `${module} — coming soon`,
    description: 'This section will be added in a later stage of the demo.',
  },
  settings: {
    language: 'Language',
    languageDescription:
      'Choose the language of the app. The change applies at once and is remembered on this device.',
    association: 'Association settings',
    associationDescription: 'Association settings will be added in a later stage of the demo.',
  },
  auth: {
    demoMode: 'Demo mode',
    login: {
      title: 'Sign in',
      description: 'Choose a demo account to enter the app.',
      notice: 'Sign-in is simulated: no passwords and no real accounts. All data is sample data.',
      usersLabel: 'Demo accounts',
      failed: 'Could not sign in. Please try again.',
    },
    association: {
      title: 'Choose an association',
      description: (count: number) =>
        `You have ${count} ${plural('en', count, { one: 'association', other: 'associations' })} to choose from. Your permissions depend on the selected association.`,
      none: 'Your account does not belong to any association.',
      signOut: 'Sign out',
    },
    demoPanel: { association: 'Association', user: 'Demo user' },
  },
  roles: {
    president: 'President',
    vicePresident: 'Vice-president',
    treasurer: 'Treasurer',
    deputyTreasurer: 'Deputy treasurer',
    secretary: 'Secretary',
    minuteTaker: 'Minute-taker',
    chronicler: 'Chronicler',
    communicationsCoordinator: 'Communications coordinator',
    eventsCoordinator: 'Events coordinator',
    auditCommittee: 'Audit committee',
    member: 'Member',
    technicalAdmin: 'Technical administrator',
  },
};
