import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = path.resolve(process.cwd());
const distDir = path.join(rootDir, 'dist');
const ssrTmpDir = path.join(rootDir, '.ssr-tmp');

const CSP_META = `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; connect-src 'none'; img-src 'self' data:; style-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'" />`;

function build404Html({ lang, title, heading, message, links, cssLinkTag }) {
  const navLinks = links
    .map(
      ({ href, label }) =>
        `<a class="btn btn-primary" href="${href}">${label}</a>`,
    )
    .join('\n          ');

  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="robots" content="noindex, nofollow, noarchive" />
    ${CSP_META}
    <meta name="referrer" content="no-referrer" />
    ${cssLinkTag}
  </head>
  <body>
    <div class="app-shell">
      <header class="site-header">
        <div class="header-inner">
          <div class="brand-block">
            <p class="brand-title">maladelongueduree.be</p>
          </div>
        </div>
      </header>
      <main class="main-container">
        <section class="card" aria-labelledby="not-found-title">
          <h1 id="not-found-title" class="step-title">${heading}</h1>
          <p class="step-helper">${message}</p>
          <div class="btn-row">
            ${navLinks}
          </div>
        </section>
      </main>
    </div>
  </body>
</html>
`;
}

function buildSitemapXml({ frPublic, nlPublic, verifiedAt }) {
  const urls = [];
  if (frPublic) {
    urls.push(`  <url>
    <loc>https://maladelongueduree.be/fr/</loc>
    <lastmod>${verifiedAt}</lastmod>
    <xhtml:link rel="alternate" hreflang="fr" href="https://maladelongueduree.be/fr/" />${
      nlPublic
        ? `\n    <xhtml:link rel="alternate" hreflang="nl" href="https://maladelongueduree.be/nl/" />`
        : ''
    }
    <xhtml:link rel="alternate" hreflang="x-default" href="https://maladelongueduree.be/fr/" />
  </url>`);
  }
  if (nlPublic) {
    urls.push(`  <url>
    <loc>https://maladelongueduree.be/nl/</loc>
    <lastmod>${verifiedAt}</lastmod>${
      frPublic
        ? `\n    <xhtml:link rel="alternate" hreflang="fr" href="https://maladelongueduree.be/fr/" />`
        : ''
    }
    <xhtml:link rel="alternate" hreflang="nl" href="https://maladelongueduree.be/nl/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://maladelongueduree.be/${frPublic ? 'fr' : 'nl'}/" />
  </url>`);
  }
  if (frPublic) {
    urls.push(`  <url>
    <loc>https://maladelongueduree.be/fr/a-propos/</loc>
    <lastmod>${verifiedAt}</lastmod>
    <xhtml:link rel="alternate" hreflang="fr" href="https://maladelongueduree.be/fr/a-propos/" />${
      nlPublic
        ? `\n    <xhtml:link rel="alternate" hreflang="nl" href="https://maladelongueduree.be/nl/over/" />`
        : ''
    }
    <xhtml:link rel="alternate" hreflang="x-default" href="https://maladelongueduree.be/fr/a-propos/" />
  </url>`);
  }
  if (nlPublic) {
    urls.push(`  <url>
    <loc>https://maladelongueduree.be/nl/over/</loc>
    <lastmod>${verifiedAt}</lastmod>${
      frPublic
        ? `\n    <xhtml:link rel="alternate" hreflang="fr" href="https://maladelongueduree.be/fr/a-propos/" />`
        : ''
    }
    <xhtml:link rel="alternate" hreflang="nl" href="https://maladelongueduree.be/nl/over/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://maladelongueduree.be/${frPublic ? 'fr/a-propos' : 'nl/over'}/" />
  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

function updateDistHeaders(headersPath, { frPublic, nlPublic }) {
  if (!fs.existsSync(headersPath)) return;
  const raw = fs.readFileSync(headersPath, 'utf8');
  // Strip any existing X-Robots-Tag lines so we can inject deterministically
  const lines = raw
    .split(/\r?\n/)
    .filter((line) => !/^\s*X-Robots-Tag:/i.test(line));

  const noindexLine = '  X-Robots-Tag: noindex, nofollow, noarchive';
  let targetHeader = null;
  if (!frPublic && !nlPublic) {
    targetHeader = '/*';
  } else if (frPublic && !nlPublic) {
    targetHeader = '/nl/*';
  } else if (!frPublic && nlPublic) {
    targetHeader = '/fr/*';
  }

  const out = [];
  for (const line of lines) {
    out.push(line);
    if (targetHeader && line.trim() === targetHeader) {
      out.push(noindexLine);
    }
  }
  fs.writeFileSync(headersPath, out.join('\n'), 'utf8');
}

async function prerender() {
  try {
    const serverEntryPath = path.join(ssrTmpDir, 'entry-server.js');
    const serverMod = await import(pathToFileURL(serverEntryPath).href);
    const { renderApp, isLocalePublic, RULES_VERIFIED_AT } = serverMod;

    const templatePath = path.join(distDir, 'index.html');
    const template = fs.readFileSync(templatePath, 'utf8');

    const cssMatch = template.match(
      /<link\s+rel="stylesheet"[^>]*href="[^"]+"[^>]*>/i,
    );
    const cssLinkTag = cssMatch ? cssMatch[0] : '';

    const buildPage = (locale, view = 'tool') => {
      const { html, head } = renderApp(locale, view);
      return template
        .replace('<html lang="fr">', `<html lang="${locale}">`)
        .replace('<!--app-head-->', head)
        .replace('<!--app-html-->', html);
    };

    const frHtml = buildPage('fr', 'tool');
    const nlHtml = buildPage('nl', 'tool');
    const frAboutHtml = buildPage('fr', 'about');
    const nlAboutHtml = buildPage('nl', 'about');

    fs.writeFileSync(path.join(distDir, 'index.html'), frHtml, 'utf8');

    fs.mkdirSync(path.join(distDir, 'fr', 'a-propos'), { recursive: true });
    fs.writeFileSync(path.join(distDir, 'fr', 'index.html'), frHtml, 'utf8');
    fs.writeFileSync(path.join(distDir, 'fr', 'a-propos', 'index.html'), frAboutHtml, 'utf8');

    fs.mkdirSync(path.join(distDir, 'nl', 'over'), { recursive: true });
    fs.writeFileSync(path.join(distDir, 'nl', 'index.html'), nlHtml, 'utf8');
    fs.writeFileSync(path.join(distDir, 'nl', 'over', 'index.html'), nlAboutHtml, 'utf8');

    // Static 404 pages (no inline style=, strict CSP + noindex)
    fs.writeFileSync(
      path.join(distDir, '404.html'),
      build404Html({
        lang: 'fr',
        title: '404 — Page introuvable / Pagina niet gevonden — maladelongueduree.be',
        heading: 'Page introuvable / Pagina niet gevonden (404)',
        message:
          'Cette adresse n’existe pas ou a été déplacée. Dit adres bestaat niet of werd verplaatst.',
        links: [
          { href: '/fr/', label: 'Accueil (FR)' },
          { href: '/nl/', label: 'Startpagina (NL)' },
        ],
        cssLinkTag,
      }),
      'utf8',
    );
    fs.writeFileSync(
      path.join(distDir, 'fr', '404.html'),
      build404Html({
        lang: 'fr',
        title: '404 — Page introuvable — maladelongueduree.be',
        heading: 'Page introuvable (404)',
        message:
          'Cette adresse n’existe pas ou a été déplacée. Revenez à l’outil principal ci-dessous.',
        links: [
          { href: '/fr/', label: 'Retour à l’outil (FR)' },
          { href: '/nl/', label: 'Nederlandstalige versie (NL)' },
        ],
        cssLinkTag,
      }),
      'utf8',
    );
    fs.writeFileSync(
      path.join(distDir, 'nl', '404.html'),
      build404Html({
        lang: 'nl',
        title: '404 — Pagina niet gevonden — maladelongueduree.be',
        heading: 'Pagina niet gevonden (404)',
        message:
          'Dit adres bestaat niet of werd verplaatst. Keer hieronder terug naar de tool.',
        links: [
          { href: '/nl/', label: 'Terug naar de tool (NL)' },
          { href: '/fr/', label: 'Version française (FR)' },
        ],
        cssLinkTag,
      }),
      'utf8',
    );

    const frPublic = isLocalePublic('fr');
    const nlPublic = isLocalePublic('nl');

    const sitemapPath = path.join(distDir, 'sitemap.xml');
    if (!frPublic && !nlPublic) {
      const robotsTxt = ['User-agent: *', 'Disallow: /', ''].join('\n');
      fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
      if (fs.existsSync(sitemapPath)) {
        fs.rmSync(sitemapPath, { force: true });
      }
    } else {
      const robotsLines = ['User-agent: *', 'Allow: /'];
      if (!frPublic) robotsLines.push('Disallow: /fr/');
      if (!nlPublic) robotsLines.push('Disallow: /nl/');
      robotsLines.push('Sitemap: https://maladelongueduree.be/sitemap.xml', '');
      fs.writeFileSync(
        path.join(distDir, 'robots.txt'),
        robotsLines.join('\n'),
        'utf8',
      );
      fs.writeFileSync(
        sitemapPath,
        buildSitemapXml({ frPublic, nlPublic, verifiedAt: RULES_VERIFIED_AT }),
        'utf8',
      );
    }

    updateDistHeaders(path.join(distDir, '_headers'), { frPublic, nlPublic });
  } finally {
    fs.rmSync(ssrTmpDir, { recursive: true, force: true });
  }
}

prerender();
