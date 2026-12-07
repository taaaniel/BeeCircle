import { plural } from '../../../design-system/i18n';
import type { AppMessages } from './pl';

/** Spanish app strings (formal "usted"). */
export const es: AppMessages = {
  routes: {
    dashboard: 'Inicio',
    messages: 'Mensajes',
    events: 'Eventos',
    members: 'Socios',
    payments: 'Cuotas',
    protocols: 'Actas',
    chronicle: 'Crónica',
    documents: 'Documentos',
    awards: 'Distinciones',
    roles: 'Roles y acceso',
    settings: 'Ajustes',
  },
  routesShort: { dashboard: 'Inicio', payments: 'Cuotas', roles: 'Roles' },
  session: { loading: 'Cargando la sesión' },
  dashboard: {
    welcome: (name: string) => `Bienvenido/a, ${name}`,
    selectedAssociation: (name: string) => `Asociación seleccionada: ${name}.`,
  },
  forbidden: {
    title: 'Sin acceso',
    description: 'No tiene permiso para abrir esta sección en la asociación seleccionada.',
    back: 'Volver al inicio',
  },
  placeholder: {
    title: (module: string) => `${module}: próximamente`,
    description: 'Esta sección se añadirá en una próxima etapa de la demostración.',
  },
  settings: {
    language: 'Idioma',
    languageDescription:
      'Elija el idioma de la aplicación. El cambio se aplica al momento y se guarda en este dispositivo.',
    association: 'Ajustes de la asociación',
    associationDescription:
      'Los ajustes de la asociación se añadirán en una próxima etapa de la demostración.',
  },
  auth: {
    demoMode: 'Modo de demostración',
    login: {
      title: 'Iniciar sesión',
      description: 'Elija una cuenta de demostración para entrar en la aplicación.',
      notice:
        'El inicio de sesión es simulado: sin contraseñas ni cuentas reales. Todos los datos son de ejemplo.',
      usersLabel: 'Cuentas de demostración',
      failed: 'No se ha podido iniciar sesión. Inténtelo de nuevo.',
    },
    association: {
      title: 'Elija una asociación',
      description: (count: number) =>
        `Puede elegir entre ${count} ${plural('es', count, { one: 'asociación', other: 'asociaciones' })}. Sus permisos dependen de la asociación elegida.`,
      none: 'Su cuenta no pertenece a ninguna asociación.',
      signOut: 'Cerrar sesión',
    },
    demoPanel: { association: 'Asociación', user: 'Usuario de demostración' },
  },
  roles: {
    president: 'Presidente',
    vicePresident: 'Vicepresidente',
    treasurer: 'Tesorero',
    deputyTreasurer: 'Tesorero adjunto',
    secretary: 'Secretario',
    minuteTaker: 'Encargado de actas',
    chronicler: 'Cronista',
    communicationsCoordinator: 'Coordinador de comunicación',
    eventsCoordinator: 'Coordinador de eventos',
    auditCommittee: 'Comisión revisora de cuentas',
    member: 'Socio',
    technicalAdmin: 'Administrador técnico',
  },
};
