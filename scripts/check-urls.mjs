import dns from 'node:dns';
import fs from 'node:fs';
import path from 'node:path';

dns.setDefaultResultOrder('ipv4first');

const ROOT_DIR = path.resolve(process.cwd());
const REGISTRY_PATH = path.join(ROOT_DIR, 'src', 'rules', 'registry.ts');

const MAX_CONCURRENCY = 4;
const MIN_HOST_DELAY_MS = 600;
const ERROR_COOLDOWN_MS = 1_200;
const REQUEST_TIMEOUT_MS = 20_000;
const MAX_RETRIES = 3;
const MAX_CONNECT_TIMEOUT_RETRIES = 1;
const HOST_TIMEOUT_CIRCUIT_BREAKER = 3;

const ANTI_BOT_ALLOWLIST = new Set(['https://adg.be/']);
const GET_FALLBACK_STATUSES = new Set([400, 403, 405, 501]);

const BACKEND_GROUP_MAP = new Map([
  ['www.inami.fgov.be', 'inami-riziv'],
  ['www.riziv.fgov.be', 'inami-riziv'],
  ['emploi.belgique.be', 'emploi-werk'],
  ['werk.belgie.be', 'emploi-werk'],
]);

const TIMEOUT_ERROR_CODES = new Set([
  'UND_ERR_CONNECT_TIMEOUT',
  'ETIMEDOUT',
  'UND_ERR_HEADERS_TIMEOUT',
  'UND_ERR_BODY_TIMEOUT',
]);

const SOCKET_ERROR_CODES = new Set(['ECONNRESET', 'UND_ERR_SOCKET', 'EPIPE']);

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

function getBackendGroup(urlString) {
  const host = new URL(urlString).host;
  return BACKEND_GROUP_MAP.get(host) ?? host;
}

function collectErrorChain(err, depth = 0, parts = []) {
  if (!err || depth > 5) {
    return parts;
  }

  if (typeof err === 'object') {
    const code = typeof err.code === 'string' && err.code.length > 0 ? err.code : '';
    const message = typeof err.message === 'string' && err.message.length > 0 ? err.message : '';
    const piece = code && message ? `${code}: ${message}` : code || message;
    if (piece && parts[parts.length - 1] !== piece) {
      parts.push(piece);
    }

    if (Array.isArray(err.errors) && err.errors.length > 0) {
      const subParts = err.errors
        .map((subErr) => collectErrorChain(subErr, depth + 1, []).join(' <- '))
        .filter(Boolean);
      if (subParts.length > 0) {
        parts.push(`[${subParts.join('; ')}]`);
      }
    }

    if (err.cause) {
      collectErrorChain(err.cause, depth + 1, parts);
    }
  } else {
    parts.push(String(err));
  }

  return parts;
}

function formatErrorDetail(err) {
  if (!err) {
    return 'unknown error';
  }
  const parts = collectErrorChain(err);
  return parts.length > 0 ? parts.join(' <- ') : String(err);
}

function classifyError(err, depth = 0) {
  if (!err || depth > 5 || typeof err !== 'object') {
    return 'network';
  }

  if (err.name === 'TimeoutError') {
    return 'timeout';
  }

  const code = typeof err.code === 'string' ? err.code : '';
  if (TIMEOUT_ERROR_CODES.has(code)) {
    return 'timeout';
  }
  if (SOCKET_ERROR_CODES.has(code)) {
    return 'socket';
  }

  const message = typeof err.message === 'string' ? err.message : '';
  if (/other side closed|socket/i.test(message)) {
    return 'socket';
  }

  if (Array.isArray(err.errors)) {
    for (const subErr of err.errors) {
      const subKind = classifyError(subErr, depth + 1);
      if (subKind === 'timeout' || subKind === 'socket') {
        return subKind;
      }
    }
  }

  if (err.cause) {
    return classifyError(err.cause, depth + 1);
  }

  return 'network';
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const backendQueues = new Map();
const backendNextAllowedAt = new Map();
const backendSuccesses = new Map();
const backendTimeouts = new Map();

function withBackendLock(group, fn) {
  const prev = backendQueues.get(group) ?? Promise.resolve();

  const run = prev.then(async () => {
    const waitMs = (backendNextAllowedAt.get(group) ?? 0) - Date.now();
    if (waitMs > 0) {
      await sleep(waitMs);
    }

    let hadErrorOrRetryableStatus = false;
    try {
      const result = await fn();
      if (result && (result.status === 429 || result.status >= 500)) {
        hadErrorOrRetryableStatus = true;
      }
      return result;
    } catch (err) {
      hadErrorOrRetryableStatus = true;
      throw err;
    } finally {
      const cooldownMs = hadErrorOrRetryableStatus ? ERROR_COOLDOWN_MS : MIN_HOST_DELAY_MS;
      backendNextAllowedAt.set(group, Date.now() + cooldownMs);
    }
  });

  backendQueues.set(
    group,
    run.catch(() => {})
  );

  return run;
}

function interleaveUrlsByBackend(urls) {
  const byGroup = new Map();
  urls.forEach((url, index) => {
    const group = getBackendGroup(url);
    const list = byGroup.get(group) ?? [];
    list.push({ url, index, group });
    byGroup.set(group, list);
  });

  const sortedGroups = [...byGroup.values()].sort((a, b) => b.length - a.length);
  const interleaved = [];
  let round = 0;

  while (true) {
    let added = false;
    for (const groupEntries of sortedGroups) {
      if (round < groupEntries.length) {
        interleaved.push(groupEntries[round]);
        added = true;
      }
    }
    if (!added) {
      break;
    }
    round += 1;
  }

  return interleaved;
}

async function fetchWithMethod(url, method, group) {
  return withBackendLock(group, async () => {
    const res = await fetch(url, {
      method,
      redirect: 'follow',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers: {
        'user-agent': 'maladelongueduree-url-checker/1.0 (+https://maladelongueduree.be)',
        accept: 'text/html,application/pdf,*/*;q=0.8',
        connection: 'close',
      },
    });
    const status = res.status;
    await res.body?.cancel().catch(() => {});
    return { status };
  });
}

async function checkSingleUrl({ url, group }) {
  if (
    (backendSuccesses.get(group) ?? 0) === 0 &&
    (backendTimeouts.get(group) ?? 0) >= HOST_TIMEOUT_CIRCUIT_BREAKER
  ) {
    return {
      url,
      ok: false,
      status: 0,
      errorKind: 'host_unreachable',
      error: `skipped after ${HOST_TIMEOUT_CIRCUIT_BREAKER} consecutive timeouts on backend "${group}" (possible cloud-IP block)`,
    };
  }

  let lastError = null;
  let lastErrorKind = 'network';
  let preferGet = false;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    if (attempt > 0) {
      const backoffMs = Math.round(1000 * 2 ** (attempt - 1) + Math.random() * 250);
      await sleep(backoffMs);
    }

    try {
      let res = await fetchWithMethod(url, preferGet ? 'GET' : 'HEAD', group);
      if (!preferGet && GET_FALLBACK_STATUSES.has(res.status)) {
        res = await fetchWithMethod(url, 'GET', group);
      }

      if (res.status >= 200 && res.status < 400) {
        backendSuccesses.set(group, (backendSuccesses.get(group) ?? 0) + 1);
        return { url, ok: true, status: res.status };
      }

      if (res.status === 403 && ANTI_BOT_ALLOWLIST.has(url)) {
        backendSuccesses.set(group, (backendSuccesses.get(group) ?? 0) + 1);
        return { url, ok: true, warn: true, status: res.status };
      }

      if (res.status === 429 || res.status >= 500) {
        lastError = new Error(`HTTP ${res.status}`);
        lastErrorKind = 'http';
        continue;
      }

      return { url, ok: false, status: res.status, errorKind: 'http', error: `HTTP ${res.status}` };
    } catch (err) {
      const kind = classifyError(err);
      lastError = err;
      lastErrorKind = kind;

      if (kind === 'socket') {
        preferGet = true;
      }

      if (kind === 'timeout' && attempt >= MAX_CONNECT_TIMEOUT_RETRIES) {
        break;
      }
    }
  }

  if (lastErrorKind === 'timeout' && (backendSuccesses.get(group) ?? 0) === 0) {
    backendTimeouts.set(group, (backendTimeouts.get(group) ?? 0) + 1);
  }

  return {
    url,
    ok: false,
    status: 0,
    errorKind: lastErrorKind,
    error: formatErrorDetail(lastError),
  };
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const current = cursor;
      cursor += 1;
      const item = items[current];
      results[item.index] = await worker(item);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => next());
  await Promise.all(workers);
  return results;
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const freshnessOnly = args.has('--freshness-only');
  const shouldCheckFreshness = freshnessOnly || args.has('--check-freshness');

  const sourceText = fs.readFileSync(REGISTRY_PATH, 'utf8');
  let exitCode = 0;

  if (shouldCheckFreshness) {
    const freshOk = checkFreshness(sourceText);
    if (!freshOk) {
      exitCode = 1;
    }
  }

  if (freshnessOnly) {
    process.exit(exitCode);
  }

  const urls = extractUrls(sourceText);
  if (urls.length === 0) {
    console.error('[urls] FAIL: No https:// URLs found in src/rules/registry.ts');
    process.exit(1);
  }

  console.log(`[urls] Checking ${urls.length} distinct URLs from src/rules/registry.ts...`);
  const orderedEntries = interleaveUrlsByBackend(urls);
  const results = await runPool(orderedEntries, MAX_CONCURRENCY, checkSingleUrl);

  let failures = 0;
  let httpFailures = 0;
  let transportFailures = 0;
  let circuitBrokenCount = 0;
  let warnings = 0;

  for (const result of results) {
    if (result.ok && result.warn) {
      warnings += 1;
      console.warn(`[WARN] ${result.status} (anti-bot allowlisted) ${result.url}`);
    } else if (result.ok) {
      console.log(`[OK]   ${result.status} ${result.url}`);
    } else {
      failures += 1;
      if (result.errorKind === 'http') {
        httpFailures += 1;
      } else {
        transportFailures += 1;
        if (result.errorKind === 'host_unreachable') {
          circuitBrokenCount += 1;
        }
      }
      console.error(`[FAIL] ${result.error} ${result.url}`);
    }
  }

  console.log(
    `[urls] Summary: ${results.length - failures} passed (${warnings} allowlisted warnings), ${failures} failed (${httpFailures} HTTP, ${transportFailures} network/timeout).`
  );

  if ((circuitBrokenCount > 0 || transportFailures > 0) && httpFailures === 0) {
    console.log(
      '[urls] Note: Transport/timeout failures from CI runners may reflect Belgian federal firewall/WAF filtering of US cloud IPs. Verify locally with: npm run check:urls'
    );
  }

  if (failures > 0) {
    exitCode = 1;
  }

  process.exit(exitCode);
}

main();
