#!/usr/bin/env node
/* What the website takes from the app. The app is another repository (samgestudio-dev/pococash); APP is its folder on this computer:
     node tools/from-app.mjs APP           copies the app's pieces into from-app/ again, takes the four phone pictures in img/ again (Chrome), then checks
     node tools/from-app.mjs APP --check   only checks: the pieces, the amounts, the days, the choice of payments, the late fee and the company facts are the app's, no other amount is there, and every file the page uses is
     node tools/from-app.mjs --check       without the app: only that every file the page uses is there, and no words that may not be
   It can't see: the times (2 hours, 5 minutes, 8 AM to 8 PM), and whether a fact that stands twice is right in both places. Look at those yourself
   The app changes a lot, so run it when a colour, a logo, the SEC card, a number, the company or one of the four screens below changes there. No packages needed. */
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), HERE = path.join(SITE, 'from-app'), only = process.argv.includes('--check'), given = process.argv.slice(2).find(a => a !== '--check'), APP = given && path.resolve(given);
const read = f => fs.readFileSync(path.join(SITE, f), 'utf8'), html = read('index.html'), stop = m => { console.error(m); process.exit(1); };
if (!APP && !only) stop('Give the folder of the app: node tools/from-app.mjs ../pococash');
if (APP && !fs.existsSync(path.join(APP, 'app/data.js'))) stop(APP + ' is not the app: it has no app/data.js');

/* the app's files the page uses: the ones its own files name, and the symbol the SEC card asks for by itself. Next to a library or the font its licence */
const PIECES = [...new Set([...html.matchAll(/\b(?:src|srcset|href)="from-app\/([^"#?]+)/g), ...read('site.css').matchAll(/url\('from-app\/([^']+)'/g), ...read('site.js').matchAll(/'((?:vendor|shared)\/[^']+)'/g)].map(m => m[1])
  .concat('shared/cs-ui/assets/brand/pococash-symbol-white.svg'))].sort();
const licences = root => [...new Set(PIECES.filter(f => /^(vendor|assets\/fonts)\//.test(f)).map(f => path.dirname(f)))].flatMap(d => fs.readdirSync(path.join(root, d)).filter(f => /^(LICENSE|OFL)/.test(f)).map(f => d + '/' + f));

/* bare(text, 'css' | 'js'): the same file without its comments. Strings, templates and regular expressions are copied as they are */
function bare(s, kind) {
  const js = kind === 'js', deep = []; let out = '', i = 0, depth = 0;
  const quoted = q => { const from = i++; while (i < s.length && s[i] !== q) i += s[i] === '\\' ? 2 : 1; return s.slice(from, ++i); };
  const template = () => { const from = i; while (i < s.length) { if (s[i] === '\\') { i += 2; continue; } if (s[i] === '`') { i++; return s.slice(from, i); } if (s[i] === '$' && s[i + 1] === '{') { i += 2; deep.push(depth++); return s.slice(from, i); } i++; } return s.slice(from); };
  const pattern = () => { const from = i++; let set = false; while (i < s.length && (set || s[i] !== '/')) { if (s[i] === '[') set = true; else if (s[i] === ']') set = false; i += s[i] === '\\' ? 2 : 1; } i++; return s.slice(from, i); };
  while (i < s.length) {
    const c = s[i], d = s[i + 1];
    if (c === '/' && d === '*') { i = s.indexOf('*/', i + 2) + 2; if (/\S$/.test(out) && /\S/.test(s[i] || '')) out += ' '; continue; }
    if (js && c === '/' && d === '/') { while (i < s.length && s[i] !== '\n') i++; continue; }
    if (c === '"' || c === "'") { out += quoted(c); continue; }
    if (js && c === '`') { i++; out += '`' + template(); continue; }
    if (js && c === '/' && /(^|[=(,:[!&|?{};+\-*%<>~^\n]|\breturn|\btypeof|\bcase|=>)$/.test(out.trimEnd())) { out += pattern(); continue; }
    if (c === '{') depth++;
    if (c === '}') { depth--; if (js && deep.length && deep[deep.length - 1] === depth) { deep.pop(); i++; out += '}' + template(); continue; } }
    out += c; i++;
  }
  return out.replace(/[ \t]+$/gm, '').replace(/\n{2,}/g, '\n').replace(/^\n/, '');
}
/* what of a file goes into from-app/: a library, the font and a picture as they are, the app's own scripts and styles without their comments, which are notes for its makers */
const own = f => /\.(js|css)$/.test(f) && !f.startsWith('vendor/'), copy = f => { const b = fs.readFileSync(path.join(APP, f)); return own(f) ? Buffer.from('/* From the PocoCash app, brought here by tools/from-app.mjs: change it there */\n' + bare(b.toString('utf8'), path.extname(f).slice(1))) : b; };

function pieces() {
  for (const f of PIECES) if (!fs.existsSync(path.join(APP, f))) stop(`${f} is not in the app any more: the page still asks for it`);
  fs.rmSync(HERE, { recursive: true, force: true }); const all = [...PIECES, ...licences(APP)];
  for (const f of all) { fs.mkdirSync(path.dirname(path.join(HERE, f)), { recursive: true }); fs.writeFileSync(path.join(HERE, f), copy(f)); }
  console.log(`from-app/  ${all.length} files`);
}

/* Never a screen with what a loan costs, a payment amount or "credit limit", and none that says the whole amount is paid out (the app's PRODUCT.md, CLAUDE.md): look at each new picture. H cuts them just
   above Home's "For you", an empty banner; the last number is where a picture starts: "choose" just under "Disbursement amount". On "money" the page's own piece lies over the amount (site.css: s-live--way) */
const W = 360, H = 540, SCREENS = [
  ['apply', 'user=new&page=kyc-id', "APP.set({kyc:{idType:'PhilSys National ID',front:true,back:true}})"],
  ['answer', 'user=approved&tab=home', ''],
  ['choose', 'user=approved&page=borrow', '', 88],
  ['money', 'user=approved&loan=sending&tab=home', '']];

async function pictures() {
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json', '.ico': 'image/x-icon' };
  const server = http.createServer((q, r) => {
    const f = path.join(APP, decodeURIComponent(q.url.split('?')[0])), file = f.startsWith(APP) && fs.existsSync(f) && fs.statSync(f).isDirectory() ? path.join(f, 'index.html') : f;
    if (!file.startsWith(APP) || !fs.existsSync(file)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(r);
  });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  const bin = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(f => f && fs.existsSync(f)); if (!bin) throw new Error('Chrome is not there: give its path in CHROME');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-')), p = spawn(bin, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + dir, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  try {
    const url = await new Promise((ok, no) => { let s = ''; p.stderr.on('data', d => { s += d; const m = /DevTools listening on (ws:\S+)/.exec(s); if (m) ok(m[1]); }); setTimeout(() => no(new Error('Chrome did not start')), 20000).unref(); });
    const ws = new WebSocket(url), wait = new Map(); let id = 0, session; await new Promise(ok => { ws.onopen = ok; });
    ws.onmessage = e => { const m = JSON.parse(e.data), w = wait.get(m.id); if (w) { wait.delete(m.id); m.error ? w[1](new Error(m.error.message)) : w[0](m.result); } };
    const send = (method, params = {}) => new Promise((ok, no) => { wait.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params, sessionId: session })); }), sleep = ms => new Promise(ok => setTimeout(ok, ms));
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' }); session = (await send('Target.attachToTarget', { targetId, flatten: true })).sessionId;
    await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: W, height: 780, deviceScaleFactor: 2, mobile: true });
    fs.mkdirSync(path.join(SITE, 'img'), { recursive: true });
    for (const [name, query, js, y = 0] of SCREENS) {
      await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/app/?tune=0&fast=1&open=later&theme=light&lang=en&${query}` }); await sleep(2500);
      if (js) { const r = await send('Runtime.evaluate', { expression: js + ';0' }); if (r.exceptionDetails) throw new Error(name + ': ' + r.exceptionDetails.exception.description); await sleep(1200); }
      const r = await send('Page.captureScreenshot', { format: 'webp', quality: 84, clip: { x: 0, y, width: W, height: H, scale: 1 } }), b = Buffer.from(r.data, 'base64');
      fs.writeFileSync(path.join(SITE, 'img', name + '.webp'), b); console.log(`img/${name}.webp  ${Math.round(b.length / 1024)} KB`);
    }
    ws.close();
  } finally { server.close(); await new Promise(ok => { p.once('exit', ok); p.kill(); }); fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
}

function check() {
  const bad = [], script = read('site.js');
  const text = html.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<i class="s-digit" style="--d:(\d+)[^>]*><\/i>/g, (_, d) => d % 10).replace(/\b(?:content|alt|aria-label)="([^"]*)"/g, '>$1<')   /* the headline's digits are drawn; and what a search engine or a screen reader gets counts too */
    .replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
  if (APP) {
    /* data.js writes some of its texts with the app's strings, so those come first, in a window with nothing in it */
    const w = vm.createContext({ URLSearchParams, location: { search: '' }, navigator: {}, document: { documentElement: {} } }); w.window = w.parent = w;
    for (const f of ['shared/strings/i18n.js', 'shared/strings/en.js', 'app/data.js']) vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), w);
    const D = w.CSD, C = D.COMPANY, peso = n => '₱' + n.toLocaleString('en-US'), want = (what, x, where = text) => { if (!where.includes(x)) bad.push(`${what} is “${x}” in the app, and the site doesn't have it`); };
    want('the most one can borrow', peso(D.LIMIT)); want('the least', peso(D.MIN)); want('the step', peso(D.STEP)); want('the term', D.TERM_DAYS + ' days'); want('the days between two payments', `every ${D.EVERY} days`);
    want('the choice of payments', `${D.TERM_N[0]}, ${D.TERM_N[1]} or ${D.TERM_N[2]} payments`);
    want('the company', C.name); want('the SEC registration', C.sec); want('the certificate', C.ca); want('the address', C.address); want('the BIR number', C.rsn); want('the SEC list', C.secUrl, html); want('the BIR page', C.birUrl.replace(/&/g, '&amp;'), html);
    want('the late fee', w.CS_I18N.tx('help.theresNoLateFeeFirst').replace(/\s+/g, ' '));
    /* the ring of payments */
    want('the ring', `EVERY = ${D.EVERY},`, script); for (const n of D.TERM_N) want('a choice of the ring', `name="n" value="${n}"`, html);
    /* no other peso amount than these three: never an example of what a loan costs */
    const ok = [D.LIMIT, D.MIN, D.STEP].map(peso); for (const m of text.match(/₱\s?[\d,.]*\d/g) || []) if (!ok.includes(m)) bad.push(`${m} is a peso amount that is not in the list: the site shows no example of what a loan costs`);
    for (const f of [...PIECES, ...licences(APP)]) { const a = path.join(APP, f), b = path.join(HERE, f); if (fs.existsSync(b) && (!fs.existsSync(a) || !copy(f).equals(fs.readFileSync(b)))) bad.push(`from-app/${f} is not the app's any more: run this without --check, then look at the page`); }
  }
  for (const m of text.match(/\brepay\w*|\bcredit (?:limit|line)|\bavailable credit/gi) || []) bad.push(`“${m}”: the app's PRODUCT.md says not to`);
  for (const m of html.matchAll(/\b(?:src|srcset|href)="([^"#?]+)/g)) if (!/^[a-z]+:/i.test(m[1]) && !fs.existsSync(path.resolve(SITE, m[1]))) bad.push(`${m[1]} is not there`);
  const clips = +(/data-clips="(\d+)"/.exec(html) || [])[1] || bad.push('the film has no data-clips: how many pieces it is in');   // each piece of the film, for both shapes and in both weights
  for (const m of html.matchAll(/\bdata-(?:film|phone)="([^"]+)"/g)) for (let i = 1; i <= clips; i++) for (const f of [`${m[1]}-${i}.mp4`, `${m[1]}-${i}-light.mp4`]) if (!fs.existsSync(path.resolve(SITE, f))) bad.push(`${f} is not there`);
  for (const f of PIECES) if (!fs.existsSync(path.join(HERE, f))) bad.push(`from-app/${f} is not there`);
  if (bad.length) { console.error([...new Set(bad)].map(x => 'ERROR ' + x).join('\n')); process.exitCode = 1; }
  else console.log(APP ? 'The amounts, days, company facts and files are right. Look at the times yourself.' : 'Every file is there. The numbers were not checked: that needs the app’s folder.');
}

if (!only) { pieces(); await pictures(); }
check();
