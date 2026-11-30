import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { fr } from './i18n/fr';
import { nl } from './i18n/nl';
import { IS_PUBLIC_RELEASE, isLocalePublic, RULES_VERIFIED_AT } from './rules/registry';
import type { Locale } from './rules/types';
import { App, type AppView } from './ui/App';

export { IS_PUBLIC_RELEASE, isLocalePublic, RULES_VERIFIED_AT };

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderApp(
  locale: Locale,
  view: AppView = 'tool',
): { html: string; head: string } {
  const dict = locale === 'nl' ? nl : fr;
  const frUrl =
    view === 'about'
      ? 'https://maladelongueduree.be/fr/a-propos/'
      : 'https://maladelongueduree.be/fr/';
  const nlUrl =
    view === 'about'
      ? 'https://maladelongueduree.be/nl/over/'
      : 'https://maladelongueduree.be/nl/';
  const canonicalUrl = locale === 'nl' ? nlUrl : frUrl;
  const pageTitle = view === 'about' ? dict.seo.aboutTitle : dict.seo.title;
  const pageDesc =
    view === 'about' ? dict.seo.aboutDescription : dict.seo.description;

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: dict.meta.siteName,
    url: canonicalUrl,
    inLanguage: locale,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    dateModified: RULES_VERIFIED_AT,
    description: pageDesc,
  });

  const headLines = [
    `<title>${escapeHtmlAttr(pageTitle)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(pageDesc)}" />`,
    ...(!isLocalePublic(locale)
      ? [`<meta name="robots" content="noindex, nofollow, noarchive" />`]
      : []),
    `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; connect-src 'none'; img-src 'self' data:; style-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'" />`,
    `<meta name="referrer" content="no-referrer" />`,
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<link rel="alternate" hreflang="fr" href="${frUrl}" />`,
    `<link rel="alternate" hreflang="nl" href="${nlUrl}" />`,
    `<link rel="alternate" hreflang="x-default" href="${frUrl}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${dict.seo.ogLocale}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(pageTitle)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(pageDesc)}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ];
  const head = headLines.join('\n    ');

  const html = renderToString(
    <StrictMode>
      <App initialLocale={locale} initialView={view} />
    </StrictMode>,
  );

  return { html, head };
}
