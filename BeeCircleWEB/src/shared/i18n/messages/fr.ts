import { plural } from '../../../design-system/i18n';
import type { AppMessages } from './pl';

/** French app strings (formal "vous"). */
export const fr: AppMessages = {
  routes: {
    dashboard: 'Tableau de bord',
    messages: 'Messages',
    events: 'Événements',
    members: 'Membres',
    payments: 'Cotisations',
    protocols: 'Procès-verbaux',
    chronicle: 'Chronique',
    documents: 'Documents',
    awards: 'Distinctions',
    roles: 'Rôles et accès',
    settings: 'Paramètres',
  },
  routesShort: { dashboard: 'Accueil', payments: 'Cotisations', roles: 'Rôles' },
  session: { loading: 'Chargement de la session' },
  dashboard: {
    welcome: (name: string) => `Bienvenue, ${name}`,
    selectedAssociation: (name: string) => `Association sélectionnée\u00a0: ${name}.`,
  },
  forbidden: {
    title: 'Accès refusé',
    description:
      'Vous n’avez pas l’autorisation d’ouvrir cette section dans l’association sélectionnée.',
    back: 'Retour au tableau de bord',
  },
  placeholder: {
    title: (module: string) => `${module} — bientôt disponible`,
    description: 'Cette section sera ajoutée dans une prochaine étape de la démonstration.',
  },
  settings: {
    language: 'Langue',
    languageDescription:
      'Choisissez la langue de l’application. Le changement s’applique immédiatement et est mémorisé sur cet appareil.',
    association: 'Paramètres de l’association',
    associationDescription:
      'Les paramètres de l’association seront ajoutés dans une prochaine étape de la démonstration.',
  },
  auth: {
    demoMode: 'Mode démonstration',
    login: {
      title: 'Se connecter',
      description: 'Choisissez un compte de démonstration pour accéder à l’application.',
      notice:
        'La connexion est simulée\u00a0: aucun mot de passe ni compte réel. Toutes les données sont fictives.',
      usersLabel: 'Comptes de démonstration',
      failed: 'La connexion a échoué. Veuillez réessayer.',
    },
    association: {
      title: 'Choisir une association',
      description: (count: number) =>
        `Vous avez le choix entre ${count} ${plural('fr', count, { one: 'association', other: 'associations' })}. Vos autorisations dépendent de l’association choisie.`,
      none: 'Votre compte n’appartient à aucune association.',
      signOut: 'Se déconnecter',
    },
    demoPanel: { association: 'Association', user: 'Utilisateur de démonstration' },
  },
  roles: {
    president: 'Président',
    vicePresident: 'Vice-président',
    treasurer: 'Trésorier',
    deputyTreasurer: 'Trésorier adjoint',
    secretary: 'Secrétaire',
    minuteTaker: 'Secrétaire de séance',
    chronicler: 'Chroniqueur',
    communicationsCoordinator: 'Responsable de la communication',
    eventsCoordinator: 'Responsable des événements',
    auditCommittee: 'Vérificateurs aux comptes',
    member: 'Membre',
    technicalAdmin: 'Administrateur technique',
  },
};
