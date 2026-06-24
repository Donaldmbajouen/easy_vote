export type Locale = 'fr' | 'en';

export interface MessageTree {
  [key: string]: string | MessageTree;
}
