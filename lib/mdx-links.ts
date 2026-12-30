import { locales } from '@/i18n/config';

/** Static SDK assets, relative references, protocols and already localized paths keep their authored URL. */
export function isLocaleNeutralPath(href: string): boolean {
  if (!href.startsWith('/') || href.startsWith('//') || href.startsWith('/sdk/')) return false;
  const firstSegment = href.slice(1).split(/[/?#]/)[0];
  return !locales.some((locale) => locale === firstSegment);
}
