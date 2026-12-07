import { plural } from '../../../design-system/i18n';
import type { AppMessages } from './pl';

/** Czech app strings (formal "vy"). */
export const cs: AppMessages = {
  routes: {
    dashboard: 'Přehled',
    messages: 'Zprávy',
    events: 'Akce',
    members: 'Členové',
    payments: 'Členské příspěvky',
    protocols: 'Zápisy ze schůzí',
    chronicle: 'Kronika',
    documents: 'Dokumenty',
    awards: 'Vyznamenání',
    roles: 'Role a přístup',
    settings: 'Nastavení',
  },
  routesShort: { dashboard: 'Úvod', payments: 'Příspěvky', roles: 'Role' },
  session: { loading: 'Načítání relace' },
  dashboard: {
    welcome: (name: string) => `Vítejte, ${name}`,
    selectedAssociation: (name: string) => `Vybraný spolek: ${name}.`,
  },
  forbidden: {
    title: 'Přístup odepřen',
    description: 'Ve vybraném spolku nemáte oprávnění k této sekci.',
    back: 'Zpět na přehled',
  },
  placeholder: {
    title: (module: string) => `${module} – připravujeme`,
    description: 'Tato sekce přibude v dalších fázích ukázkové verze.',
  },
  settings: {
    language: 'Jazyk',
    languageDescription:
      'Vyberte jazyk aplikace. Změna platí okamžitě a zůstane uložena v tomto zařízení.',
    association: 'Nastavení spolku',
    associationDescription: 'Nastavení spolku přibude v dalších fázích ukázkové verze.',
  },
  auth: {
    demoMode: 'Ukázkový režim',
    login: {
      title: 'Přihlásit se',
      description: 'Vyberte ukázkový účet a vstupte do aplikace.',
      notice:
        'Přihlášení je pouze simulované: bez hesel a bez skutečných účtů. Všechna data jsou ukázková.',
      usersLabel: 'Ukázkové účty',
      failed: 'Přihlášení se nezdařilo. Zkuste to prosím znovu.',
    },
    association: {
      title: 'Vyberte spolek',
      description: (count: number) =>
        `Máte na výběr ${count} ${plural('cs', count, { one: 'spolek', few: 'spolky', many: 'spolku', other: 'spolků' })}. Oprávnění závisí na vybraném spolku.`,
      none: 'Váš účet nepatří k žádnému spolku.',
      signOut: 'Odhlásit se',
    },
    demoPanel: { association: 'Spolek', user: 'Ukázkový uživatel' },
  },
  roles: {
    president: 'Předseda',
    vicePresident: 'Místopředseda',
    treasurer: 'Pokladník',
    deputyTreasurer: 'Zástupce pokladníka',
    secretary: 'Jednatel',
    minuteTaker: 'Zapisovatel',
    chronicler: 'Kronikář',
    communicationsCoordinator: 'Koordinátor komunikace',
    eventsCoordinator: 'Koordinátor akcí',
    auditCommittee: 'Kontrolní komise',
    member: 'Člen',
    technicalAdmin: 'Technický správce',
  },
};
