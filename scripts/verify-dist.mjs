import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = path.resolve(process.cwd());
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const REGISTRY_PATH = path.join(ROOT_DIR, 'src', 'rules', 'registry.ts');

const HTML_FILES = [
  'index.html',
  '404.html',
  'fr/index.html',
  'fr/404.html',
  'fr/a-propos/index.html',
  'nl/index.html',
  'nl/404.html',
  'nl/over/index.html',
];

const REQUIRED_DIST_FILES = [...HTML_FILES, '_headers', 'robots.txt'];

function readRegistryFlags() {
  const source = fs.readFileSync(REGISTRY_PATH, 'utf8');

  const releaseMatch = source.match(/export\s+const\s+IS_PUBLIC_RELEASE\s*=\s*(true|false)/);
  if (!releaseMatch) {
    throw new Error('Unable to parse IS_PUBLIC_RELEASE from src/rules/registry.ts');
  }
  const isPublicRelease = releaseMatch[1] === 'true';

  const statusBlockMatch = source.match(
    /export\s+const\s+VALIDATION_STATUS[^=]*=\s*\{([\s\S]*?)\}/
  );
  if (!statusBlockMatch) {
    throw new Error('Unable to parse VALIDATION_STATUS from src/rules/registry.ts');
  }

  const frMatch = statusBlockMatch[1].match(/fr:\s*['"]([^'"]+)['"]/);
  const nlMatch = statusBlockMatch[1].match(/nl:\s*['"]([^'"]+)['"]/);

  return {
    isPublicRelease,
    validationStatus: {
      fr: frMatch ? frMatch[1] : 'pending_review',
      nl: nlMatch ? nlMatch[1] : 'pending_review',
    },
  };
}

function extractGlobalHeadersBlock(headersContent) {
  const lines = headersContent.split(/\r?\n/);
  const globalLines = [];
  let inGlobal = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!inGlobal) {
      if (trimmed === '/*') {
        inGlobal = true;
      } else if (trimmed !== '' && !trimmed.startsWith('#')) {
        // Another path block appeared before /*
        return null;
      }
      continue;
    }

    // First non-indented non-empty line ends the /* block
    if (trimmed !== '' && !/^\s/.test(line)) {
      break;
    }
    globalLines.push(line);
  }

  return inGlobal ? globalLines.join('\n') : null;
}

function collectAssetReferences(html) {
  const refs = [];
  const regex = /(?:href|src)=["']([^"']+)["']/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const ref = match[1];
    if (ref.startsWith('/assets/') || ref.startsWith('assets/')) {
      refs.push(ref.replace(/^\//, ''));
    }
  }
  return refs;
}

function main() {
  const errors = [];

  if (!fs.existsSync(DIST_DIR)) {
    console.error('[verify-dist] FAIL: dist/ directory does not exist. Run npm run build first.');
    process.exit(1);
  }

  for (const relPath of REQUIRED_DIST_FILES) {
    const fullPath = path.join(DIST_DIR, relPath);
    if (!fs.existsSync(fullPath)) {
      errors.push(`Missing required file in dist/: ${relPath}`);
    }
  }

  const { isPublicRelease, validationStatus } = readRegistryFlags();
  console.log(
    `[verify-dist] IS_PUBLIC_RELEASE=${isPublicRelease} VALIDATION_STATUS=${JSON.stringify(validationStatus)}`
  );

  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  const robotsPath = path.join(DIST_DIR, 'robots.txt');
  const headersPath = path.join(DIST_DIR, '_headers');

  if (!isPublicRelease) {
    if (fs.existsSync(sitemapPath)) {
      errors.push('Beta mode (IS_PUBLIC_RELEASE === false): dist/sitemap.xml must NOT exist.');
    }

    if (fs.existsSync(robotsPath)) {
      const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
      if (/^\s*Sitemap:/im.test(robotsTxt)) {
        errors.push('Beta mode: dist/robots.txt must NOT contain a Sitemap: directive.');
      }
    }

    if (fs.existsSync(headersPath)) {
      const headersContent = fs.readFileSync(headersPath, 'utf8');
      const globalBlock = extractGlobalHeadersBlock(headersContent);
      if (!globalBlock) {
        errors.push('dist/_headers must define /* as the first path block.');
      } else if (!/^\s*X-Robots-Tag:\s*noindex,\s*nofollow,\s*noarchive\s*$/m.test(globalBlock)) {
        errors.push(
          'Beta mode: dist/_headers must contain "X-Robots-Tag: noindex, nofollow, noarchive" under /*.'
        );
      }
    }
  }

  for (const relHtml of HTML_FILES) {
    const fullPath = path.join(DIST_DIR, relHtml);
    if (!fs.existsSync(fullPath)) {
      continue;
    }

    const html = fs.readFileSync(fullPath, 'utf8');

    if (!isPublicRelease) {
      if (!html.includes('<meta name="robots" content="noindex, nofollow, noarchive"')) {
        errors.push(
          `Beta mode: ${relHtml} is missing <meta name="robots" content="noindex, nofollow, noarchive".`
        );
      }
    }

    if (/\sstyle\s*=\s*["']/i.test(html)) {
      errors.push(`CSP violation: ${relHtml} contains inline style="..." attribute.`);
    }

    if (html.includes('file:///')) {
      errors.push(`PII/path leak: ${relHtml} contains "file:///" string.`);
    }

    const assetRefs = collectAssetReferences(html);
    if (assetRefs.length === 0) {
      errors.push(`Asset check: ${relHtml} does not reference any /assets/* CSS or JS files.`);
    }
    for (const assetRel of assetRefs) {
      const assetPath = path.join(DIST_DIR, assetRel);
      if (!fs.existsSync(assetPath)) {
        errors.push(`Broken asset reference in ${relHtml}: ${assetRel} not found on disk.`);
      }
    }
  }

  if (errors.length > 0) {
    console.error('[verify-dist] FAIL:');
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log('[verify-dist] OK: all dist/ checks passed.');
}

main();
