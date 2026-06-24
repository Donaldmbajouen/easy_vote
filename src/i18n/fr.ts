import type { MessageTree } from './types';

export const fr: MessageTree = {
  common: {
    language: 'Langue',
    contest: 'Compétition',
    poweredBy: 'Propulsé par Votarea',
    login: 'Connexion',
    createContest: 'Créer une compétition',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
  },
  nav: {
    home: 'Accueil',
    howItWorks: 'Comment ça marche',
    features: 'Fonctionnalités',
    certification: 'Certification',
    pricing: 'Tarifs',
    activeContests: 'Compétitions actives',
    mainSite: 'Site principal',
    candidates: 'Candidats',
    ranking: 'Classement',
    howToVote: 'Comment voter',
  },
  certification: {
    badge: 'Confiance & sécurité',
    title: 'Organisateurs certifiés Votarea',
    subtitle:
      'Chaque organisateur qui collecte des votes payants passe par une vérification d\'identité (KYC). Les votants voient un badge certifié et peuvent voter en toute confiance.',
    securityTitle: 'Sécurité et transparence',
    securityIntro:
      'Nous protégeons les votants, les candidats et les organisateurs avec des contrôles stricts avant toute mise en ligne publique.',
    footerNote:
      'Les documents KYC sont stockés de façon sécurisée, consultés uniquement par notre équipe de conformité, et ne sont jamais affichés publiquement. Les compétitions déjà en ligne avant cette politique restent accessibles ; les nouvelles publications exigent la certification.',
    steps: {
      '0': {
        title: 'Inscription & création',
        description:
          'Créez votre compte organisateur et configurez votre compétition. Vous pouvez publier immédiatement en mode aperçu privé.',
      },
      '1': {
        title: 'Vérification KYC',
        description:
          'Soumettez une pièce d\'identité officielle (CNI recto/verso ou passeport). Notre équipe valide sous 48 h ouvrées.',
      },
      '2': {
        title: 'Badge certifié & votes actifs',
        description:
          'Une fois validé, votre mini-site devient public, le badge certifié apparaît et les votes payants ainsi que les reversements sont activés.',
      },
    },
    security: {
      '0': {
        title: 'Données chiffrées',
        description: 'Transactions, sessions votants et documents KYC transitent via des connexions sécurisées.',
      },
      '1': {
        title: 'Contrôle anti-fraude',
        description: 'Limites par IP, détection de pics suspects et audit des votes pour des résultats fiables.',
      },
      '2': {
        title: 'Visibilité maîtrisée',
        description:
          'Sans certification, seul l\'organisateur accède au mini-site via un lien d\'aperçu privé à durée limitée.',
      },
    },
  },
  hero: {
    liveRanking: 'Classement en direct',
    badge: 'Plateforme de vote #1 en Afrique',
    titlePrefix: 'Lancez vos ',
    titleHighlight: 'compétitions',
    titleSuffix: ' et collectez des votes en temps réel',
    subtitle:
      'Votarea simplifie l’organisation de compétitions en ligne : votes payants ou gratuits, Mobile Money, résultats live et anti-fraude intégré.',
    ctaPrimary: 'Créer ma compétition',
    ctaSecondary: 'Voir la démo',
    trust1: 'Aucune carte requise',
    trust2: 'Configuration en 5 min',
    trust3: 'Support 24/7',
    statContests: 'Compétitions lancées',
    statVotes: 'Votes collectés',
    statOrganizers: 'Organisateurs',
    dashboardAlt: 'Tableau de bord Votarea montrant le classement en temps réel',
  },
};
