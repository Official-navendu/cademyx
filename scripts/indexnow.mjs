#!/usr/bin/env node
/**
 * IndexNow submitter for cademyx.com (Bing, Yandex, Seznam, Naver and other
 * IndexNow engines; Google does not use IndexNow).
 *
 * Run it AFTER a deployment is live:
 *   npm run indexnow               submit new, changed and removed URLs
 *   npm run indexnow -- --dry-run  show what would be submitted, send nothing
 *   npm run indexnow -- --all      resubmit every sitemap URL (use sparingly)
 *   npm run indexnow -- --site https://cademyx.com
 *
 * How it decides what to send:
 *   - Reads the live sitemap.xml.
 *   - Fetches each URL and hashes its <title>, meta description and the visible
 *     text of <body>. A URL is sent only if it is new or its hash changed since
 *     the last successful submission (state in .indexnow/state.json).
 *   - URLs that were submitted before but are no longer in the sitemap are sent
 *     once as removals, but only if they now return 404 or 410.
 *   - Before sending, checks that https://<host>/<key>.txt serves the key.
 *
 * Every request and response is appended to .indexnow/log.jsonl.
 * A 200/202 response means the URLs were RECEIVED, not that they are indexed.
 *
 * Key: INDEXNOW_KEY env var, or the 32-hex-character <key>.txt file in public/.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STATE_DIR = path.join(ROOT, '.indexnow');
const STATE_FILE = path.join(STATE_DIR, 'state.json');
const LOG_FILE = path.join(STATE_DIR, 'log.jsonl');
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const UA = 'CademyX-IndexNow/1.0';
const BATCH = 10000;

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const DRY_RUN = flag('--dry-run');
const FORCE_ALL = flag('--all');
const SITE = opt('--site', process.env.NEXT_PUBLIC_SITE_URL || 'https://cademyx.com').replace(/\/+$/, '');
const HOST = new URL(SITE).host;

function findKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  const files = fs.readdirSync(path.join(ROOT, 'public')).filter((f) => /^[a-f0-9]{32}\.txt$/i.test(f));
  for (const f of files) {
    const content = fs.readFileSync(path.join(ROOT, 'public', f), 'utf8').trim();
    if (content === f.replace(/\.txt$/, '')) return content;
  }
  throw new Error('No IndexNow key: set INDEXNOW_KEY or add public/<key>.txt containing the key.');
}

function log(entry) {
  fs.mkdirSync(STATE_DIR, { recursive: true });
  fs.appendFileSync(LOG_FILE, JSON.stringify({ at: new Date().toISOString(), ...entry }) + '\n');
}

function loadState() {
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
  } catch {
    return { site: SITE, urls: {} };
  }
}

function saveState(state) {
  fs.mkdirSync(STATE_DIR, { recursive: true });
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");

function contentHash(html) {
  const title = html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  // Whole <body>, not just <main>: on streamed routes <main> holds only the
  // loading fallback and the real content follows the footer.
  const bodyHtml = html.slice(html.indexOf('<body'));
  const text = bodyHtml
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<template[\s\S]*?<\/template>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return crypto.createHash('sha256').update([decode(title), decode(desc), decode(text)].join('\n')).digest('hex');
}

async function get(url) {
  return fetch(url, { headers: { 'user-agent': UA, accept: 'text/html,application/xml,text/plain' }, redirect: 'manual' });
}

async function main() {
  const key = findKey();
  const keyLocation = `${SITE}/${key}.txt`;
  console.log(`IndexNow for ${SITE}${DRY_RUN ? ' (dry run)' : ''}`);

  // 1. Key file must be live, or every engine will reject the submission.
  const keyRes = await get(keyLocation);
  const keyBody = keyRes.ok ? (await keyRes.text()).trim() : '';
  if (keyBody !== key) {
    const msg = `Key file check failed: ${keyLocation} returned HTTP ${keyRes.status}. Deploy first, then rerun.`;
    log({ type: 'key-check', ok: false, keyLocation, status: keyRes.status });
    if (!DRY_RUN) throw new Error(msg);
    console.warn(`WARNING: ${msg}`);
  } else {
    console.log(`Key file OK: ${keyLocation}`);
  }

  // 2. Current sitemap URLs.
  const smRes = await get(`${SITE}/sitemap.xml`);
  if (!smRes.ok) throw new Error(`sitemap.xml returned HTTP ${smRes.status}`);
  const sitemapUrls = [...(await smRes.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const foreign = sitemapUrls.filter((u) => new URL(u).host !== HOST);
  if (foreign.length) throw new Error(`Sitemap contains URLs for another host, e.g. ${foreign[0]}`);
  console.log(`Sitemap: ${sitemapUrls.length} URLs`);

  // 3. Hash each URL and compare with the last successful submission.
  const state = loadState();
  const nextHashes = {};
  const toSubmit = [];
  const skipped = [];
  for (const url of sitemapUrls) {
    const res = await get(url);
    if (res.status !== 200) {
      console.warn(`  skip ${url}: HTTP ${res.status} (sitemap URLs should return 200)`);
      skipped.push(url);
      continue;
    }
    const hash = contentHash(await res.text());
    nextHashes[url] = hash;
    if (FORCE_ALL || state.urls[url]?.hash !== hash) toSubmit.push(url);
  }

  // 4. Removed URLs: previously submitted, no longer in sitemap, now 404/410.
  const removed = [];
  for (const url of Object.keys(state.urls)) {
    if (sitemapUrls.includes(url)) continue;
    const res = await get(url);
    if (res.status === 404 || res.status === 410) removed.push(url);
    else console.warn(`  ${url} left the sitemap but returns HTTP ${res.status}; not submitted as removed`);
  }

  const urlList = [...toSubmit, ...removed];
  console.log(`Changed or new: ${toSubmit.length} · Removed: ${removed.length} · Unchanged: ${sitemapUrls.length - toSubmit.length - skipped.length}`);
  if (!urlList.length) {
    console.log('Nothing to submit.');
    log({ type: 'run', dryRun: DRY_RUN, submitted: 0 });
    return;
  }

  if (DRY_RUN) {
    urlList.forEach((u) => console.log(`  would submit ${u}${removed.includes(u) ? ' (removed)' : ''}`));
    log({ type: 'run', dryRun: true, wouldSubmit: urlList.length });
    return;
  }

  // 5. Submit in batches; only record state for accepted batches.
  for (let i = 0; i < urlList.length; i += BATCH) {
    const batch = urlList.slice(i, i + BATCH);
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8', 'user-agent': UA },
      body: JSON.stringify({ host: HOST, key, keyLocation, urlList: batch }),
    });
    const body = (await res.text()).slice(0, 500);
    log({ type: 'submit', endpoint: ENDPOINT, status: res.status, count: batch.length, urls: batch, response: body });
    console.log(`POST ${ENDPOINT}: HTTP ${res.status} for ${batch.length} URLs${body ? ` · ${body}` : ''}`);
    if (res.status !== 200 && res.status !== 202) {
      console.error('Submission not accepted (400 bad request, 403 key invalid, 422 URL/host mismatch, 429 too many requests). State not updated.');
      process.exitCode = 1;
      continue;
    }
    const now = new Date().toISOString();
    for (const url of batch) {
      if (removed.includes(url)) delete state.urls[url];
      else state.urls[url] = { hash: nextHashes[url], submittedAt: now };
    }
  }
  state.site = SITE;
  saveState(state);
  console.log('Accepted means received by IndexNow, not indexed. Check Bing Webmaster Tools for crawl and index status.');
}

main().catch((err) => {
  log({ type: 'error', message: err.message });
  console.error(err.message);
  process.exitCode = 1;
});
