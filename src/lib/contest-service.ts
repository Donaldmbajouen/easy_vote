/** URLs vers l'app votant (liste et fiches competitions — pas de UI competition sur la landing). */
export const VOTE_APP_URL =
  (import.meta.env.VITE_VOTE_APP_URL as string) || 'http://localhost:3001';

export function voterBrowseUrl(): string {
  const url = new URL(VOTE_APP_URL);
  url.searchParams.set('route', 'vote-browse');
  return url.toString();
}

export function voterCompetitionUrl(slug: string): string {
  const url = new URL(VOTE_APP_URL);
  url.searchParams.set('route', 'vote-competition');
  url.searchParams.set('slug', slug);
  return url.toString();
}

export function voterCheckoutUrl(slug: string, candidateId: string): string {
  const url = new URL(VOTE_APP_URL);
  url.searchParams.set('route', 'vote-checkout');
  url.searchParams.set('slug', slug);
  url.searchParams.set('candidateId', candidateId);
  return url.toString();
}
