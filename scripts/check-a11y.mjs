/**
 * Accessibility check of the built site: opens every page of the last build in a browser,
 * at desktop and phone width, and runs axe-core's WCAG 2.2 A and AA rules on it.
 *
 *   npm run build && npm run check:a11y
 *   npm run check:a11y -- /um-okkur        only pages whose address contains "/um-okkur"
 *
 * Fails (exit code 1) on:
 *   - any WCAG A or AA rule axe can test (contrast, names, labels, ARIA, language …)
 *   - a page that scrolls sideways on a 320px wide screen (WCAG 1.4.10)
 * Lists without failing: axe's "best practice" rules, such as skipped heading levels.
 *
 * An automated check finds roughly half of what can go wrong. It does not replace going
 * through the pages with a keyboard and a screen reader, or testing with disabled users.
 *
 * Needs a Chromium for Playwright: `npx playwright install chromium`, or set CHROMIUM_PATH
 * to a browser that is already installed.
 */
import { createReadStream, existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, '.vercel/output/static');
const filter = process.argv[2];
const WIDTHS = [1280, 320];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

/**
 * Known barriers that are published in the accessibility statement and must not hide new ones.
 * Each entry: the axe rule, a test for the failing element (axe's node result), and why it is accepted.
 */
const KNOWN_BARRIERS = [];

if (!existsSync(SITE)) {
  console.error('No build found. Run "npm run build" first.');
  process.exit(1);
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.pdf': 'application/pdf' };
const server = createServer((req, res) => {
  let file = path.join(SITE, decodeURIComponent((req.url ?? '/').split('?')[0]));
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!file.startsWith(SITE) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(0, resolve));
const origin = `http://localhost:${server.address().port}`;

const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = path.join(dir, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
const pages = walk(SITE)
  .map((p) => '/' + path.relative(SITE, p).replace(/\\/g, '/').replace(/index\.html$/, ''))
  .filter((p) => !filter || p.includes(filter))
  .sort();

const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const failures = new Map();
const notes = new Map();
const accepted = new Map();
const add = (map, key, line) => map.set(key, [...(map.get(key) ?? []), line]);

for (const width of WIDTHS) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  // Pages are checked as built: nothing is fetched from other websites (embedded players, analytics).
  await context.route((url) => url.origin !== origin, (route) => route.abort());
  for (const page of pages) {
    const tab = await context.newPage();
    await tab.goto(origin + page, { waitUntil: 'load' });
    await tab.waitForTimeout(200);
    if (width === 320) {
      const scrollWidth = await tab.evaluate(() => document.documentElement.scrollWidth);
      if (scrollWidth > width + 1) add(failures, 'sideways scrolling at 320px (WCAG 1.4.10)', `${page}  (content is ${scrollWidth}px wide)`);
    }
    await tab.evaluate(axe);
    const { violations } = await tab.evaluate((tags) => globalThis.axe.run(document, { runOnly: { type: 'tag', values: tags } }), TAGS);
    for (const violation of violations) {
      const bestPractice = !violation.tags.some((tag) => tag.startsWith('wcag'));
      for (const node of violation.nodes) {
        const line = `${page} @${width}  ${node.target.join(' ')}`;
        const known = KNOWN_BARRIERS.find((k) => k.rule === violation.id && k.test(node));
        if (known) add(accepted, `${violation.id}: ${known.why}`, line);
        else add(bestPractice ? notes : failures, `${violation.id}: ${violation.help}`, line);
      }
    }
    await tab.close();
  }
  await context.close();
}
await browser.close();
server.close();

const print = (title, map, limit) => {
  if (!map.size) return;
  console.log(`\n${title}`);
  for (const [key, lines] of map) {
    console.log(`\n  ${key}  (${lines.length})`);
    for (const line of lines.slice(0, limit)) console.log(`    ${line}`);
    if (lines.length > limit) console.log(`    … and ${lines.length - limit} more`);
  }
};
print('Known barriers (published in the accessibility statement):', accepted, 3);
print('Worth a look (does not fail the check):', notes, 8);
print('Failures:', failures, 40);
const count = [...failures.values()].reduce((n, lines) => n + lines.length, 0);
console.log(`\n${pages.length} pages checked at ${WIDTHS.join(' and ')}px: ${count} failure(s)`);
process.exit(count ? 1 : 0);
