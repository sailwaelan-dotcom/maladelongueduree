import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = path.resolve(process.cwd());
const REGISTRY_PATH = path.join(ROOT_DIR, 'src', 'rules', 'registry.ts');

const MAX_CONCURRENCY = 3;
const MIN_HOST_DELAY_MS = 350;
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_RETRIES = 2;

const ANTI_BOT_ALLOWLIST = new Set(['https://adg.be/']);
const GET_FALLBACK_STATUSES = new Set([400, 403, 405, 501]);

function extractUrls(sourceText) {
  const matches = sourceText.match(/https:\/\/[^\s'"`<>)]+/g) ?? [];
  return [...new Set(matches)];
}

function extractConstDate(sourceText, name) {
  const regex = new RegExp(`export\\s+const\\s+${name}\\s*=\\s*['"](\\d{4}-\\d{2}-\\d{2})['"]`);
  const match = sourceText.match(regex);
  if (!match) {
    throw new Error(`Unable to find ${name} in src/rules/registry.ts`);
  }
  return match[1];
}

function subtractDaysIso(isoDate, days) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const utcMs = Date.UTC(year, month - 1, day) - days * 86_400_000;
  return new Date(utcMs).toISOString().slice(0, 10);
}

function checkFreshness(sourceText) {
  const softReviewBy = extractConstDate(sourceText, 'RULES_SOFT_REVIEW_BY');
  const hardExpireAt = extractConstDate(sourceText, 'RULES_HARD_EXPIRE_AT');
  const todayIso = new Date().toISOString().slice(0, 10);
  const hardWarnThreshold = subtractDaysIso(hardExpireAt, 7);

  console.log(
    `[freshness] today=${todayIso} softReviewBy=${softReviewBy} hardExpireAt=${hardExpireAt}`
  );

  if (todayIso >= hardWarnThreshold) {
    console.error(
      `[freshness] FAIL: today (${todayIso}) is within 7 days of or past RULES_HARD_EXPIRE_AT (${hardExpireAt}).`
    );
    return false;
  }

  if (todayIso > softReviewBy) {
    console.warn(
      `[freshness] WARN: today (${todayIso}) is past RULES_SOFT_REVIEW_BY (${softReviewBy}). Plan a legal review.`
    );
  } else {
    console.log('[freshness] OK: ruleset is within freshness window.');
  }
  return true;
}

const hostNextAllowedTime = new Map();

async function waitForHostSlot(urlString) {
  const host = new URL(urlString).host;
  const now = Date.now();
  const nextAllowed = hostNextAllowedTime.get(host) ?? now;
  const scheduled = Math.max(now, nextAllowed);
  hostNextAllowedTime.set(host, scheduled + MIN_HOST_DELAY_MS);
  const delay = scheduled - now;
  if (delay > 0) {
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
}

async function fetchWithMethod(url, method) {
  await waitForHostSlot(url);
  return fetch(url, {
    method,
    redirect: 'follow',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: {
      'user-agent': 'maladelongueduree-url-checker/1.0 (+https://maladelongueduree.be)',
      accept: 'text/html,application/pdf,*/*;q=0.8',
    },
  });
}

async function checkSingleUrl(url) {
  let lastError = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    if (attempt > 0) {
      const backoffMs = 500 * 2 ** (attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, backoffMs));
    }

    try {
      let res = await fetchWithMethod(url, 'HEAD');
      if (GET_FALLBACK_STATUSES.has(res.status)) {
        res = await fetchWithMethod(url, 'GET');
      }

      if (res.status >= 200 && res.status < 400) {
        return { url, ok: true, status: res.status };
      }

      if (res.status === 403 && ANTI_BOT_ALLOWLIST.has(url)) {
        return { url, ok: true, warn: true, status: res.status };
      }

      if (res.status === 429 || res.status >= 500) {
        lastError = new Error(`HTTP ${res.status}`);
        continue;
      }

      return { url, ok: false, status: res.status, error: `HTTP ${res.status}` };
    } catch (err) {
      lastError = err;
    }
  }

  return {
    url,
    ok: false,
    status: 0,
    error: lastError instanceof Error ? lastError.message : String(lastError),
  };
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(items[index]);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => next());
  await Promise.all(workers);
  return results;
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const shouldCheckFreshness = args.has('--check-freshness');

  const sourceText = fs.readFileSync(REGISTRY_PATH, 'utf8');
  let exitCode = 0;

  if (shouldCheckFreshness) {
    const freshOk = checkFreshness(sourceText);
    if (!freshOk) {
      exitCode = 1;
    }
  }

  const urls = extractUrls(sourceText);
  if (urls.length === 0) {
    console.error('[urls] FAIL: No https:// URLs found in src/rules/registry.ts');
    process.exit(1);
  }

  console.log(`[urls] Checking ${urls.length} distinct URLs from src/rules/registry.ts...`);
  const results = await runPool(urls, MAX_CONCURRENCY, checkSingleUrl);

  let failures = 0;
  let warnings = 0;

  for (const result of results) {
    if (result.ok && result.warn) {
      warnings += 1;
      console.warn(`[WARN] ${result.status} (anti-bot allowlisted) ${result.url}`);
    } else if (result.ok) {
      console.log(`[OK]   ${result.status} ${result.url}`);
    } else {
      failures += 1;
      console.error(`[FAIL] ${result.error} ${result.url}`);
    }
  }

  console.log(
    `[urls] Summary: ${results.length - failures} passed (${warnings} allowlisted warnings), ${failures} failed.`
  );

  if (failures > 0) {
    exitCode = 1;
  }

  process.exit(exitCode);
}

main();
