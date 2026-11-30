import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { fr } from '../src/i18n/fr';
import { nl } from '../src/i18n/nl';
import {
  IS_PUBLIC_RELEASE,
  isLocalePublic,
  OUT_OF_SCOPE_REDIRECTS,
  REGIONAL_SERVICES,
  RULES_VERIFIED_AT,
  SOURCES,
  TOTAL_OFFICIAL_SOURCES,
  VALIDATION_STATUS,
} from '../src/rules/registry';
import type { OfficialSource } from '../src/rules/types';

function collectLeafPaths(obj: unknown, prefix = ''): Map<string, string> {
  const out = new Map<string, string>();
  if (typeof obj === 'string') {
    out.set(prefix, obj);
    return out;
  }
  if (Array.isArray(obj)) {
    out.set(`${prefix}.__length`, String(obj.length));
    obj.forEach((item, idx) => {
      for (const [k, v] of collectLeafPaths(item, `${prefix}[${idx}]`)) {
        out.set(k, v);
      }
    });
    return out;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, val] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${key}` : key;
      for (const [k, v] of collectLeafPaths(val, next)) {
        out.set(k, v);
      }
    }
  }
  return out;
}

function listTsFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...listTsFiles(full));
    } else if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

describe('i18n parity, official URLs, and zero-leak privacy audit', () => {
  it('has 100% key parity and non-empty strings between FR and NL dictionaries', () => {
    const frLeaves = collectLeafPaths(fr);
    const nlLeaves = collectLeafPaths(nl);

    expect([...frLeaves.keys()].sort()).toEqual([...nlLeaves.keys()].sort());
    for (const [k, v] of frLeaves) {
      expect(v.trim().length, `Empty FR string at ${k}`).toBeGreaterThan(0);
    }
    for (const [k, v] of nlLeaves) {
      expect(v.trim().length, `Empty NL string at ${k}`).toBeGreaterThan(0);
    }
  });

  it('uses only verified HTTPS official URLs with no proxy or /moniteur links', () => {
    const allSources: OfficialSource[] = [
      ...Object.values(SOURCES),
      ...Object.values(REGIONAL_SERVICES),
      ...Object.values(OUT_OF_SCOPE_REDIRECTS).flat(),
    ];

    const distinctUrls = new Set(allSources.map((s) => s.urlFr));
    expect(TOTAL_OFFICIAL_SOURCES).toBe(distinctUrls.size);
    expect(isLocalePublic('fr')).toBe(
      IS_PUBLIC_RELEASE && VALIDATION_STATUS.fr === 'validated',
    );
    expect(isLocalePublic('nl')).toBe(
      IS_PUBLIC_RELEASE && VALIDATION_STATUS.nl === 'validated',
    );

    for (const src of allSources) {
      expect(src.verifiedAt).toBe(RULES_VERIFIED_AT);
      for (const url of [src.urlFr, src.urlNl].filter(Boolean) as string[]) {
        expect(url.startsWith('https://')).toBe(true);
        expect(url).not.toContain('vertexaisearch.cloud.google.com');
        expect(url).not.toContain('/moniteur');
      }
    }
  });

  it('contains zero Web Storage, cookies, network requests, or external CDNs in src/', () => {
    const srcDir = path.resolve(process.cwd(), 'src');
    const files = listTsFiles(srcDir);
    expect(files.length).toBeGreaterThan(0);

    const forbiddenPatterns = [
      /\blocalStorage\b/,
      /\bsessionStorage\b/,
      /\bindexedDB\b/,
      /\bdocument\.cookie\b/,
      /\bfetch\s*\(/,
      /\bXMLHttpRequest\b/,
      /\bnavigator\.sendBeacon\b/,
      /\bWebSocket\b/,
      /\bEventSource\b/,
      /\bURLSearchParams\b/,
      /fonts\.googleapis\.com/,
    ];

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      for (const pattern of forbiddenPatterns) {
        expect(
          pattern.test(content),
          `Forbidden pattern ${pattern} found in ${file}`,
        ).toBe(false);
      }
    }
  });
});
