import type { Messages } from './pl';

/** Ukrainian strings; must match the Polish shape. */
export const uk: Messages = {
  brand: { name: 'BeeCircle' },
  navigation: { main: 'Головне меню', badge: 'нове' },
  confirmDialog: { cancel: 'Скасувати' },
  awardCard: { awarded: 'Нагороджено' },
  documentCard: { added: 'додано', open: 'Відкрити документ' },
  errorState: {
    title: 'Не вдалося завантажити дані',
    description: 'Перевірте з’єднання та спробуйте ще раз.',
    retry: 'Спробувати ще раз',
  },
  eventCard: {
    attendanceConfirmed: 'Участь підтверджено',
    confirmAttendance: 'Підтвердити участь',
  },
  memberStatus: {
    active: 'Активний',
    pending: 'Очікує',
    suspended: 'Призупинено',
    archived: 'В архіві',
  },
  messageCard: { unread: 'Непрочитане:' },
  passwordField: { show: 'Показати пароль', hide: 'Приховати пароль' },
  protocolStatus: {
    draft: 'Чернетка',
    submitted: 'Подано',
    approved: 'Затверджено',
    locked: 'Заблоковано',
  },
  searchField: { label: 'Пошук', placeholder: 'Пошук…', clear: 'Очистити пошук' },
  appHeader: {
    userMenu: (language: string) => `Меню користувача, мова: ${language}`,
    signOut: 'Вийти',
  },
  membershipCard: {
    title: 'Членський квиток',
    memberNumber: (value: string) => `Членський №: ${value}`,
    validUntil: 'Дійсний до',
  },
  notificationCenter: {
    title: 'Сповіщення',
    trigger: (unread: number) => (unread ? `Сповіщення, непрочитані: ${unread}` : 'Сповіщення'),
    unreadCount: (unread: number) => `Непрочитані · ${unread}`,
    unreadBadge: 'непрочитане',
    unreadItem: 'Непрочитане:',
    markAllRead: 'Позначити всі як прочитані',
    emptyTitle: 'Немає сповіщень',
    emptyDescription: 'Нова інформація з’явиться тут.',
  },
  themeMode: { label: 'Тема', light: 'Світла', dark: 'Темна', system: 'Як у системі' },
  layout: { skipToContent: 'Перейти до вмісту', back: 'Назад' },
};
