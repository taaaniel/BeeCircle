import { plural } from '../../../design-system/i18n';
import type { AppMessages } from './pl';

/** Slovak app strings (formal "vy"). */
export const sk: AppMessages = {
  routes: {
    dashboard: 'Prehľad',
    messages: 'Správy',
    events: 'Podujatia',
    members: 'Členovia',
    payments: 'Členské príspevky',
    protocols: 'Zápisnice',
    chronicle: 'Kronika',
    documents: 'Dokumenty',
    awards: 'Vyznamenania',
    roles: 'Roly a prístup',
    settings: 'Nastavenia',
  },
  routesShort: { dashboard: 'Úvod', payments: 'Príspevky', roles: 'Roly' },
  session: { loading: 'Načítava sa relácia' },
  dashboard: {
    welcome: (name: string) => `Vitajte, ${name}`,
    selectedAssociation: (name: string) => `Vybraný spolok: ${name}.`,
  },
  forbidden: {
    title: 'Prístup zamietnutý',
    description: 'Vo vybranom spolku nemáte oprávnenie na túto sekciu.',
    back: 'Späť na prehľad',
  },
  placeholder: {
    title: (module: string) => `${module} – pripravujeme`,
    description: 'Táto sekcia pribudne v ďalších fázach ukážkovej verzie.',
  },
  settings: {
    language: 'Jazyk',
    languageDescription:
      'Vyberte jazyk aplikácie. Zmena platí okamžite a zostane uložená v tomto zariadení.',
    association: 'Nastavenia spolku',
    associationDescription: 'Nastavenia spolku pribudnú v ďalších fázach ukážkovej verzie.',
  },
  auth: {
    demoMode: 'Ukážkový režim',
    login: {
      title: 'Prihlásiť sa',
      description: 'Vyberte ukážkový účet a vstúpte do aplikácie.',
      notice:
        'Prihlásenie je iba simulované: bez hesiel a bez skutočných účtov. Všetky údaje sú ukážkové.',
      usersLabel: 'Ukážkové účty',
      failed: 'Prihlásenie sa nepodarilo. Skúste to, prosím, znova.',
    },
    association: {
      title: 'Vyberte spolok',
      description: (count: number) =>
        `Máte na výber ${count} ${plural('sk', count, { one: 'spolok', few: 'spolky', many: 'spolku', other: 'spolkov' })}. Oprávnenia závisia od vybraného spolku.`,
      none: 'Váš účet nepatrí do žiadneho spolku.',
      signOut: 'Odhlásiť sa',
    },
    demoPanel: { association: 'Spolok', user: 'Ukážkový používateľ' },
  },
  roles: {
    president: 'Predseda',
    vicePresident: 'Podpredseda',
    treasurer: 'Pokladník',
    deputyTreasurer: 'Zástupca pokladníka',
    secretary: 'Tajomník',
    minuteTaker: 'Zapisovateľ',
    chronicler: 'Kronikár',
    communicationsCoordinator: 'Koordinátor komunikácie',
    eventsCoordinator: 'Koordinátor podujatí',
    auditCommittee: 'Revízna komisia',
    member: 'Člen',
    technicalAdmin: 'Technický správca',
  },
};
