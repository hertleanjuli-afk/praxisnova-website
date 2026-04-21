/**
 * Zentrale Industries-Liste fuer Homepage Branchen-Section und /branchen/[slug] Stubs.
 * Single source of truth. Neue Branchen nur hier hinzufuegen, plus i18n-Key in
 * src/context/LanguageContext.tsx unter "industries.tag.<slug>".
 */
export type Industry = {
  slug: string;
  i18nKey: string;
  featured?: boolean;
};

export const INDUSTRIES: Industry[] = [
  { slug: 'hausverwaltungen', i18nKey: 'industries.tag.hausverwaltungen', featured: true },
  { slug: 'kanzleien', i18nKey: 'industries.tag.kanzleien', featured: true },
  { slug: 'steuerberater', i18nKey: 'industries.tag.steuerberater' },
  { slug: 'proptech', i18nKey: 'industries.tag.proptech', featured: true },
  { slug: 'maklerbueros', i18nKey: 'industries.tag.maklerbueros' },
  { slug: 'versicherungsmakler', i18nKey: 'industries.tag.versicherungsmakler' },
  { slug: 'architekturbueros', i18nKey: 'industries.tag.architekturbueros' },
  { slug: 'ingenieurbueros', i18nKey: 'industries.tag.ingenieurbueros' },
  { slug: 'personaldienstleister', i18nKey: 'industries.tag.personaldienstleister' },
  { slug: 'buchhaltung-fibu', i18nKey: 'industries.tag.buchhaltungFibu' },
  { slug: 'arztpraxen', i18nKey: 'industries.tag.arztpraxen' },
  { slug: 'handwerk', i18nKey: 'industries.tag.handwerk' },
  { slug: 'marketing-agenturen', i18nKey: 'industries.tag.marketingAgenturen', featured: true },
  { slug: 'unternehmensberater-coaches', i18nKey: 'industries.tag.unternehmensberaterCoaches' },
];

export const FEATURED_INDUSTRIES = INDUSTRIES.filter((i) => i.featured);

export function findIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
