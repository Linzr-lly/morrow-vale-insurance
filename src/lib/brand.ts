import { brand } from '../content';

/** Lowercase hyphenated slug for the agency. */
export const brandSlug = brand.slug;

/** Reserved .example email local part: slug with hyphens removed. */
export const emailLocalPart = brandSlug.replace(/-/g, '');

export function contactEmail(): string {
  return `hello@${emailLocalPart}.example`;
}
