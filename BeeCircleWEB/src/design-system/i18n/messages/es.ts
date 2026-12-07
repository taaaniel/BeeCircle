import type { Messages } from './pl';

/** Spanish strings; must match the Polish shape. */
export const es: Messages = {
  brand: { name: 'BeeCircle' },
  navigation: { main: 'Menú principal', badge: 'nuevo' },
  confirmDialog: { cancel: 'Cancelar' },
  awardCard: { awarded: 'Concedido' },
  documentCard: { added: 'añadido', open: 'Abrir documento' },
  errorState: {
    title: 'No se han podido cargar los datos',
    description: 'Compruebe su conexión e inténtelo de nuevo.',
    retry: 'Intentar de nuevo',
  },
  eventCard: {
    attendanceConfirmed: 'Asistencia confirmada',
    confirmAttendance: 'Confirmar asistencia',
  },
  memberStatus: {
    active: 'Activo',
    pending: 'Pendiente',
    suspended: 'Suspendido',
    archived: 'Archivado',
  },
  messageCard: { unread: 'No leído:' },
  passwordField: { show: 'Mostrar contraseña', hide: 'Ocultar contraseña' },
  protocolStatus: {
    draft: 'Borrador',
    submitted: 'Enviada',
    approved: 'Aprobada',
    locked: 'Bloqueada',
  },
  searchField: { label: 'Buscar', placeholder: 'Buscar…', clear: 'Borrar búsqueda' },
  appHeader: {
    userMenu: (language: string) => `Menú de usuario, idioma: ${language}`,
    signOut: 'Cerrar sesión',
  },
  membershipCard: {
    title: 'Carné de socio',
    memberNumber: (value: string) => `N.º de socio: ${value}`,
    validUntil: 'Válido hasta',
  },
  notificationCenter: {
    title: 'Notificaciones',
    trigger: (unread: number) =>
      unread ? `Notificaciones, sin leer: ${unread}` : 'Notificaciones',
    unreadCount: (unread: number) => `Sin leer · ${unread}`,
    unreadBadge: 'sin leer',
    unreadItem: 'Sin leer:',
    markAllRead: 'Marcar todo como leído',
    emptyTitle: 'No hay notificaciones',
    emptyDescription: 'Las novedades aparecerán aquí.',
  },
  themeMode: { label: 'Tema', light: 'Claro', dark: 'Oscuro', system: 'Según el sistema' },
  layout: { skipToContent: 'Ir al contenido', back: 'Atrás' },
};
