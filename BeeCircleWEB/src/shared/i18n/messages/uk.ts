import { plural } from '../../../design-system/i18n';
import type { AppMessages } from './pl';

/** Ukrainian app strings (formal "ви"). */
export const uk: AppMessages = {
  routes: {
    dashboard: 'Головна',
    messages: 'Повідомлення',
    events: 'Події',
    members: 'Члени',
    payments: 'Членські внески',
    protocols: 'Протоколи',
    chronicle: 'Літопис',
    documents: 'Документи',
    awards: 'Відзнаки',
    roles: 'Ролі та доступ',
    settings: 'Налаштування',
  },
  routesShort: { dashboard: 'Головна', payments: 'Внески', roles: 'Ролі' },
  session: { loading: 'Завантаження сеансу' },
  dashboard: {
    welcome: (name: string) => `Вітаємо, ${name}`,
    selectedAssociation: (name: string) => `Вибране товариство: ${name}.`,
  },
  forbidden: {
    title: 'Немає доступу',
    description: 'У вибраному товаристві у вас немає дозволу на цей розділ.',
    back: 'Повернутися на головну',
  },
  placeholder: {
    title: (module: string) => `${module} — незабаром`,
    description: 'Цей розділ з’явиться на наступних етапах демоверсії.',
  },
  settings: {
    language: 'Мова',
    languageDescription:
      'Виберіть мову застосунку. Зміна діє одразу й запам’ятовується на цьому пристрої.',
    association: 'Налаштування товариства',
    associationDescription: 'Налаштування товариства з’являться на наступних етапах демоверсії.',
  },
  auth: {
    demoMode: 'Демонстраційний режим',
    login: {
      title: 'Увійти',
      description: 'Виберіть демонстраційний обліковий запис, щоб увійти до застосунку.',
      notice:
        'Вхід лише імітується: без паролів і без справжніх облікових записів. Усі дані є прикладами.',
      usersLabel: 'Демонстраційні облікові записи',
      failed: 'Не вдалося увійти. Спробуйте ще раз.',
    },
    association: {
      title: 'Виберіть товариство',
      description: (count: number) =>
        `У вас ${count} ${plural('uk', count, { one: 'товариство', few: 'товариства', many: 'товариств', other: 'товариства' })} на вибір. Ваші дозволи залежать від вибраного товариства.`,
      none: 'Ваш обліковий запис не належить до жодного товариства.',
      signOut: 'Вийти',
    },
    demoPanel: { association: 'Товариство', user: 'Демокористувач' },
  },
  roles: {
    president: 'Голова',
    vicePresident: 'Заступник голови',
    treasurer: 'Скарбник',
    deputyTreasurer: 'Заступник скарбника',
    secretary: 'Секретар',
    minuteTaker: 'Протоколіст',
    chronicler: 'Літописець',
    communicationsCoordinator: 'Координатор комунікацій',
    eventsCoordinator: 'Координатор заходів',
    auditCommittee: 'Ревізійна комісія',
    member: 'Член',
    technicalAdmin: 'Технічний адміністратор',
  },
};
