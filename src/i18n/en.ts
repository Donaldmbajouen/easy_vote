import type { MessageTree } from './types';

export const en: MessageTree = {
  common: {
    language: 'Language',
    contest: 'Competition',
    poweredBy: 'Powered by Votarea',
    login: 'Sign in',
    createContest: 'Create a competition',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  nav: {
    home: 'Home',
    howItWorks: 'How it works',
    features: 'Features',
    certification: 'Certification',
    pricing: 'Pricing',
    activeContests: 'Active competitions',
    mainSite: 'Main site',
    candidates: 'Candidates',
    ranking: 'Ranking',
    howToVote: 'How to vote',
  },
  certification: {
    badge: 'Trust & security',
    title: 'Votarea certified organizers',
    subtitle:
      'Every organizer collecting paid votes goes through identity verification (KYC). Voters see a certified badge and can vote with confidence.',
    securityTitle: 'Security and transparency',
    securityIntro:
      'We protect voters, candidates, and organizers with strict checks before any public launch.',
    footerNote:
      'KYC documents are stored securely, reviewed only by our compliance team, and never shown publicly. Competitions already live before this policy remain accessible; new public launches require certification.',
    steps: {
      '0': {
        title: 'Sign up & create',
        description:
          'Create your organizer account and set up your competition. You can publish immediately in private preview mode.',
      },
      '1': {
        title: 'KYC verification',
        description:
          'Submit an official ID (national ID front/back or passport). Our team validates within 48 business hours.',
      },
      '2': {
        title: 'Certified badge & live votes',
        description:
          'Once approved, your mini-site goes public, the certified badge appears, and paid votes plus payouts are enabled.',
      },
    },
    security: {
      '0': {
        title: 'Encrypted data',
        description: 'Transactions, voter sessions, and KYC documents use secure connections.',
      },
      '1': {
        title: 'Anti-fraud controls',
        description: 'IP limits, spike detection, and vote auditing for reliable results.',
      },
      '2': {
        title: 'Controlled visibility',
        description:
          'Without certification, only the organizer can access the mini-site via a time-limited private preview link.',
      },
    },
  },
  hero: {
    liveRanking: 'Live ranking',
    badge: '#1 voting platform in Africa',
    titlePrefix: 'Launch your ',
    titleHighlight: 'competitions',
    titleSuffix: ' and collect votes in real time',
    subtitle:
      'Votarea makes online competitions easy: paid or free votes, Mobile Money, live results, and built-in anti-fraud.',
    ctaPrimary: 'Create my competition',
    ctaSecondary: 'Watch demo',
    trust1: 'No card required',
    trust2: '5-minute setup',
    trust3: '24/7 support',
    statContests: 'Competitions launched',
    statVotes: 'Votes collected',
    statOrganizers: 'Organizers',
    dashboardAlt: 'Votarea dashboard showing real-time rankings',
  },
};
