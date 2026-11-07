import type { Locale } from '../i18n/locales';

/**
 * Public path of the résumé PDF, one per locale. `pnpm cv` prints them from the built /resume pages
 * into public/, so the file name is what a recruiter sees in their downloads folder.
 */
export const resumePdfPath = (locale: Locale) => `/cv/juan-camilo-zuniga-cv-${locale}.pdf`;
