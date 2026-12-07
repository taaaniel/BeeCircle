import type { Messages } from './pl';

/** French strings; must match the Polish shape. */
export const fr: Messages = {
  brand: { name: 'BeeCircle' },
  navigation: { main: 'Menu principal', badge: 'nouveau' },
  confirmDialog: { cancel: 'Annuler' },
  awardCard: { awarded: 'Décerné' },
  documentCard: { added: 'ajouté', open: 'Ouvrir le document' },
  errorState: {
    title: 'Impossible de charger les données',
    description: 'Vérifiez votre connexion et réessayez.',
    retry: 'Réessayer',
  },
  eventCard: {
    attendanceConfirmed: 'Présence confirmée',
    confirmAttendance: 'Confirmer ma présence',
  },
  memberStatus: {
    active: 'Actif',
    pending: 'En attente',
    suspended: 'Suspendu',
    archived: 'Archivé',
  },
  messageCard: { unread: 'Non lu\u00a0:' },
  passwordField: { show: 'Afficher le mot de passe', hide: 'Masquer le mot de passe' },
  protocolStatus: {
    draft: 'Brouillon',
    submitted: 'Soumis',
    approved: 'Approuvé',
    locked: 'Verrouillé',
  },
  searchField: { label: 'Rechercher', placeholder: 'Rechercher…', clear: 'Effacer la recherche' },
  appHeader: {
    userMenu: (language: string) => `Menu utilisateur, langue\u00a0: ${language}`,
    signOut: 'Se déconnecter',
  },
  membershipCard: {
    title: 'Carte de membre',
    memberNumber: (value: string) => `N° de membre\u00a0: ${value}`,
    validUntil: 'Valable jusqu’au',
  },
  notificationCenter: {
    title: 'Notifications',
    trigger: (unread: number) =>
      unread ? `Notifications, non lues\u00a0: ${unread}` : 'Notifications',
    unreadCount: (unread: number) => `Non lues · ${unread}`,
    unreadBadge: 'non lues',
    unreadItem: 'Non lu\u00a0:',
    markAllRead: 'Tout marquer comme lu',
    emptyTitle: 'Aucune notification',
    emptyDescription: 'Les nouvelles informations apparaîtront ici.',
  },
  themeMode: { label: 'Thème', light: 'Clair', dark: 'Sombre', system: 'Selon le système' },
  layout: { skipToContent: 'Aller au contenu', back: 'Retour' },
};
