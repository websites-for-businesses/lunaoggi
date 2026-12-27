export const SITE_URL = 'https://lunaoggi.com';
export const SITE_NAME = 'LunaOggi';
export const CONTACT_EMAIL = 'hello@lunaoggi.com';
export const OG_IMAGE_PATH = '/og-image.png';

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export function buildCanonicalUrl(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return new URL(normalized, SITE_URL).toString();
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: 'it-IT',
    description:
      'Calendario lunare e fase lunare di oggi per l’Italia con calcoli astronomici per il fuso orario Europe/Rome.',
  };
}

export function buildWebPageSchema(params: {
  title: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: params.title,
    description: params.description,
    url: params.url,
    inLanguage: 'it-IT',
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: buildCanonicalUrl(item.href),
    })),
  };
}
