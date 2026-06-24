/** Espace organisateur + admin (dev :3003, prod : app.votarea.com). */
export const ORGANIZER_APP_URL =
  (import.meta.env.VITE_ORGANIZER_APP_URL as string) || 'http://localhost:3003';

export type OrganizerAuthRoute = 'login' | 'register' | 'forgot-password';

export function organizerAuthUrl(route: OrganizerAuthRoute): string {
  const url = new URL(ORGANIZER_APP_URL);
  url.searchParams.set('route', route);
  return url.toString();
}

export function organizerLoginUrl(): string {
  return organizerAuthUrl('login');
}

export function organizerRegisterUrl(): string {
  return organizerAuthUrl('register');
}
