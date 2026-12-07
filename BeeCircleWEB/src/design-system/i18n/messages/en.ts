import type { Messages } from './pl';

/** English strings (Storybook default); must match the Polish shape. */
export const en: Messages = {
  brand: { name: 'BeeCircle' },
  navigation: { main: 'Main menu', badge: 'new' },
  confirmDialog: { cancel: 'Cancel' },
  awardCard: { awarded: 'Awarded' },
  documentCard: { added: 'added', open: 'Open document' },
  errorState: {
    title: 'Could not load data',
    description: 'Check your connection and try again.',
    retry: 'Try again',
  },
  eventCard: {
    attendanceConfirmed: 'Attendance confirmed',
    confirmAttendance: 'Confirm attendance',
  },
  memberStatus: {
    active: 'Active',
    pending: 'Pending',
    suspended: 'Suspended',
    archived: 'Archived',
  },
  messageCard: { unread: 'Unread:' },
  passwordField: { show: 'Show password', hide: 'Hide password' },
  protocolStatus: {
    draft: 'Draft',
    submitted: 'Submitted',
    approved: 'Approved',
    locked: 'Locked',
  },
  searchField: { label: 'Search', placeholder: 'Search…', clear: 'Clear search' },
  appHeader: {
    userMenu: (language: string) => `User menu, language: ${language}`,
    signOut: 'Sign out',
  },
  membershipCard: {
    title: 'Membership card',
    memberNumber: (value: string) => `Member no. ${value}`,
    validUntil: 'Valid until',
  },
  notificationCenter: {
    title: 'Notifications',
    trigger: (unread: number) => (unread ? `Notifications, unread: ${unread}` : 'Notifications'),
    unreadCount: (unread: number) => `Unread · ${unread}`,
    unreadBadge: 'unread',
    unreadItem: 'Unread:',
    markAllRead: 'Mark all as read',
    emptyTitle: 'No notifications',
    emptyDescription: 'New updates will appear here.',
  },
  themeMode: { label: 'Theme', light: 'Light', dark: 'Dark', system: 'System' },
  layout: { skipToContent: 'Skip to content', back: 'Back' },
};
