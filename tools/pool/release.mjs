// מכינים הכול בנפרד. רק אחרי שכל הבדיקות והבנייה הצליחו מחילים את ההפרש.
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync, rmdirSync, readdirSync, lstatSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { options, queueAt, stock, files, read, ensure, issueOK, cliError } from './shared.mjs';

const areas = ['pool', 'adverts', 'en/adverts', 'magazine', 'en/magazine', 'tools/adverts', 'tools/dragon-test.mjs', 'sitemap.xml'];
const once = (text, needle, replacement, label) => {
  ensure(text.split(needle).length === 2, `ציפינו למקום אחד בלבד: ${label}`);
  return text.replace(needle, () => replacement);
};
// שומר סגנון JavaScript קיים: הזחה, מפתחות ללא מירכאות ומחרוזות יחידות.
function literal(value, level = 1) {
  const pad = n => '  '.repeat(n);
  if (typeof value === 'string') return "'" + value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r/g, '\\r').replace(/\n/g, '\\n').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029') + "'";
  if (value === null || typeof value === 'number' || typeof value === 'boolean') return JSON.stringify(value);
  if (Array.isArray(value)) return value.every(v => typeof v === 'string') ? '[' + value.map(v => literal(v, level)).join(', ') + ']' : '[\n' + value.map(v => pad(level + 1) + literal(v, level + 1)).join(',\n') + '\n' + pad(level) + ']';
  ensure(value && typeof value === 'object', 'ערך לא נתמך ברשומה');
  return '{\n' + Object.entries(value).map(([k, v]) => { ensure(/^[a-zA-Z]+$/.test(k), 'שם שדה לא צפוי'); return pad(level + 1) + k + ': ' + literal(v, level + 1); }).join(',\n') + '\n' + pad(level) + '}';
}
function mapURL(text, group, id) {
  const url = `https://dragon1982.com/${group}/${id}/`;
  ensure(!text.includes(url), `הכתובת כבר במפת האתר: ${url}`);
  const lines = [...text.matchAll(new RegExp(`^  <url><loc>https://dragon1982\\.com/${group}/[^<]+</loc></url>$`, 'gm'))];
  ensure(lines.length, `קבוצת כתובות חסרה: ${group}`);
  const last = lines.at(-1);
  return text.slice(0, last.index + last[0].length) + `\n  <url><loc>${url}</loc></url>` + text.slice(last.index + last[0].length);
}
function validateEntry(entry, id) {
  ensure(entry && entry.id === id && ['ad', 'brochure', 'leaflet', 'prices'].includes(entry.kind), 'רשומת גלריה לא תקינה');
  ensure(['scan', 'archive', 'ia'].includes(entry.source), 'מקור גלריה לא תקין');
  ensure(typeof entry.archive === 'string' && /^https?:\/\//.test(entry.archive), 'חסר קישור למקור');
  ensure(typeof entry.original === 'string', 'חסרה כותרת מקור');
  ensure(entry.year === null || (typeof entry.year?.he === 'string' && typeof entry.year?.en === 'string'), 'שנה לא תקינה');
  ensure(Array.isArray(entry.images) && entry.images.length === 1 && entry.images[0] === `${id}.jpg`, 'נדרשת תמונה אחת בשם המזהה');
  for (const lang of ['he', 'en']) {
    const v = entry[lang];
    ensure(v && typeof v.title === 'string' && typeof v[lang === 'he' ? 'summary' : 'context'] === 'string', `טקסט חסר בשפה ${lang}`);
    ensure(Array.isArray(v.facts) && v.facts.every(pair => Array.isArray(pair) && pair.length === 2 && pair.every(s => typeof s === 'string')), 'עובדות לא תקינות');
  }
  ensure(Array.isArray(entry.he.translation) && entry.he.translation.every(s => typeof s === 'string'), 'תרגום חסר');
}

export async function release(root, dry = false, due = false) {
  const queue = queueAt(root); const row = queue.find(r => r.released === null);
  if (!row) { console.log('אין שורה ממתינה לשחרור.'); return; }
  const now = new Date();
  const jerusalem = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem', year: 'numeric', month: '2-digit', day: '2-digit' });
  const parts = Object.fromEntries(jerusalem.formatToParts(now).map(p => [p.type, p.value]));
  const today = `${parts.year}-${parts.month}-${parts.day}`;
  // מוסיפים יום לתאריך האזרחי, בלי תלות באזור הזמן של השרת או במעבר שעון.
  const tomorrow = new Date(Date.parse(`${today}T00:00:00Z`) + 86400000).toISOString().slice(0, 10);
  if (due && row.week > tomorrow) { console.log(`אין שורה שמועד שחרורה הגיע. השבוע הבא בתור: ${row.week} (היום בירושלים: ${today}).`); return; }
  const temp = mkdtempSync(join(tmpdir(), 'd32-pool-release-'));
  const readAt = p => read(join(temp, p));
  const put = (p, body) => { mkdirSync(dirname(join(temp, p)), { recursive: true }); writeFileSync(join(temp, p), body); };
  const removed = [];
  try {
    for (const area of areas) {
      files(root, area); // דוחה קישורים סמליים לפני ההעתקה
      mkdirSync(dirname(join(temp, area)), { recursive: true });
      cpSync(join(root, area), join(temp, area), { recursive: true });
    }
    let sitemap = readAt('sitemap.xml');
    if (row.magazine) {
      const id = row.magazine, dir = `pool/magazine/${id}`;
      const meta = JSON.parse(readAt(`${dir}/meta.json`));
      ensure(issueOK(meta.prev) && meta.prev !== id, 'מזהה הגיליון הקודם לא תקין');
      for (const [lang, prefix, next] of [['he', '', 'הגיליון הבא'], ['en', 'en/', 'Next issue']]) {
        const page = `${prefix}magazine/${id}/index.html`;
        ensure(!existsSync(join(root, `${prefix}magazine/${id}`)), `היעד כבר קיים: ${page}`);
        const html = readAt(`${dir}/${lang}.html`);
        ensure(/<!doctype html>/i.test(html) && html.includes(`<html lang="${lang}"`) && !html.includes(`>${next}</a>`), `דף לא תקין או קישור לגיליון הבא: ${lang}`);
        put(page, html);
        const prevPath = `${prefix}magazine/${meta.prev}/index.html`, prev = readAt(prevPath);
        ensure(!prev.includes(`>${next}</a>`), 'לגיליון הקודם כבר יש קישור קדימה');
        const anchor = ` · <a href="/${prefix}story/">`;
        put(prevPath, once(prev, anchor, ` · <a href="/${prefix}magazine/${id}/">${next}</a>` + anchor, prevPath));
        const indexPath = `${prefix}magazine/index.html`, index = readAt(indexPath), li = meta[`index_${lang}`];
        ensure(typeof li === 'string' && /^<li>[^]*<\/li>$/.test(li) && li.includes(`href="/${prefix}magazine/${id}/"`) && (li.match(/<li>/g) || []).length === 1, 'רשומת אינדקס לא תקינה');
        ensure(!index.includes(`/${prefix}magazine/${id}/`), 'הגיליון כבר באינדקס');
        ensure(index.includes(`<ul class="issues">\n<li><a href="/${prefix}magazine/${meta.prev}/"`), 'הגיליון הקודם אינו הראשון באינדקס');
        put(indexPath, once(index, '<ul class="issues">\n', '<ul class="issues">\n' + li + '\n', indexPath));
        sitemap = mapURL(sitemap, `${prefix}magazine`, id);
        const testPath = 'tools/dragon-test.mjs', test = readAt(testPath), old = `'/${prefix}magazine/${meta.prev}/'`;
        ensure(!test.includes(`'/${prefix}magazine/${id}/'`), 'הגיליון כבר ברשימת הבדיקה');
        put(testPath, once(test, old, old + `, '/${prefix}magazine/${id}/'`, testPath));
      }
      removed.push(dir);
    }
    if (row.advert) {
      const id = row.advert, dir = `pool/adverts/${id}`;
      const { default: item } = await import(pathToFileURL(join(temp, dir, 'entry.mjs')).href);
      validateEntry(item?.entry, id);
      const dataPath = 'tools/adverts/data.mjs', data = readAt(dataPath);
      const { ADVERTS } = await import(pathToFileURL(join(temp, dataPath)).href);
      ensure(!ADVERTS.some(a => a.id === id), `מזהה כבר קיים: ${id}`);
      const at = item.after === null ? ADVERTS.length : ADVERTS.findIndex(a => a.id === item.after) + 1;
      ensure(at > 0 || (item.after === null && ADVERTS.length === 0), `מזהה המיקום חסר: ${item.after}`);
      for (const prefix of ['', 'en/']) ensure(!existsSync(join(root, `${prefix}adverts/${id}`)), `דף גלריה כבר קיים: ${prefix}${id}`);
      const block = '  ' + literal(item.entry);
      if (at === ADVERTS.length) put(dataPath, once(data, '\n  }\n];', '\n  },\n' + block + '\n];', dataPath));
      else {
        // גבולות הרשומות מזוהים לפי ההזחה הקיימת; הטקסט המקורי נשאר כמות שהוא.
        const starts = [...data.matchAll(/^  \{\n/gm)];
        ensure(starts.length === ADVERTS.length, 'מבנה מערך הגלריה השתנה');
        const offset = starts[at].index;
        put(dataPath, data.slice(0, offset) + block + ',\n' + data.slice(offset));
      }
      for (const image of [`${id}.jpg`, `${id}-card.jpg`]) {
        const target = `assets/scans/img/${image}`;
        ensure(!existsSync(join(root, target)), `התמונה כבר קיימת: ${target}`);
        const source = join(temp, dir, image); const bytes = readFileSync(source);
        ensure(bytes.length >= 4 && bytes[0] === 255 && bytes[1] === 216 && bytes.at(-2) === 255 && bytes.at(-1) === 217, `תמונת JPEG לא תקינה: ${image}`);
        put(target, bytes);
      }
      execFileSync(process.execPath, [join(temp, 'tools/adverts/build.mjs')], { encoding: 'utf8', stdio: 'pipe' });
      for (const [lang, prefix] of [['he', ''], ['en', 'en/']]) {
        const html = readAt(`${prefix}adverts/${id}/index.html`);
        ensure(html.trim() && /<!doctype html>/i.test(html) && html.includes(`<html lang="${lang}"`), `דף גלריה שנבנה אינו תקין: ${lang}`);
        sitemap = mapURL(sitemap, `${prefix}adverts`, id);
      }
      removed.push(dir);
    }
    put('sitemap.xml', sitemap);
    // במצב האוטומטי שומרים תאריך ירושלים; מצב ידני שומר את ההתנהגות המקומית הקיימת.
    row.released = due ? today : `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    put('pool/queue.json', JSON.stringify(queue, null, 2) + '\n');
    for (const dir of removed) rmSync(join(temp, dir), { recursive: true });
    const before = new Set(areas.flatMap(area => files(root, area)));
    const after = new Set(files(temp));
    const changes = [];
    for (const path of new Set([...before, ...after])) {
      const original = existsSync(join(root, path)) ? readFileSync(join(root, path)) : null;
      const updated = after.has(path) ? readFileSync(join(temp, path)) : null;
      if (original === null || updated === null || !original.equals(updated)) {
        if (updated !== null && path.endsWith('.html')) ensure(updated.toString('utf8').trim(), `דף לפרסום ריק: ${path}`);
        changes.push({ path, original, updated });
      }
    }
    // בודקים גם את תיקיית התמונות, שלא נכללה בהעתקה הזמנית.
    if (row.advert) files(root, 'assets/scans/img');
    console.log(`${dry ? 'ניסיון לשבוע' : 'שחרור לשבוע'} ${row.week}: גיליון ${row.magazine ?? '—'}, פריט ${row.advert ?? '—'}`);
    for (const c of changes) console.log(`${c.updated === null ? 'מחיקה' : c.original === null ? 'יצירה' : 'עדכון'}: ${c.path}`);
    for (const dir of removed) console.log(`הסרת תיקייה: ${dir}/`);
    if (!dry) {
      const applied = [], created = [];
      const makeParent = p => { if (existsSync(p)) { ensure(lstatSync(p).isDirectory() && !lstatSync(p).isSymbolicLink(), `תיקיית יעד לא תקינה: ${p}`); return; } makeParent(dirname(p)); mkdirSync(p); created.push(p); };
      try {
        for (const c of changes) {
          const p = join(root, c.path); makeParent(dirname(p)); applied.push(c);
          if (c.updated === null) rmSync(p); else writeFileSync(p, c.updated);
        }
        for (const dir of removed) {
          // כל הקבצים נמחקו דרך רשימת השינויים, ולכן ניתן למחוק רק תיקיות ריקות.
          const empty = p => { for (const n of readdirSync(p)) empty(join(p, n)); rmdirSync(p); };
          empty(join(root, dir));
        }
      } catch (error) {
        for (const c of applied.reverse()) { const p = join(root, c.path); if (c.original === null) rmSync(p, { force: true }); else if (!existsSync(p) || !readFileSync(p).equals(c.original)) { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, c.original); } }
        for (const p of created.reverse()) if (existsSync(p) && !readdirSync(p).length) rmdirSync(p);
        throw error;
      }
    }
    const { issues, items } = stock(temp, queue);
    console.log(`${dry ? 'לא שונה דבר. לאחר השחרור יישארו' : 'השחרור הוכן מקומית. נשארו'}: ${issues} גיליונות, ${items} פריטי גלריה. הפרסום באתר מתבצע כשהשינויים מגיעים ל־main.`);
  } finally { rmSync(temp, { recursive: true, force: true }); }
}
try { const { root, dry, due } = options(process.argv.slice(2), true, true); await release(root, dry, due); } catch (e) { cliError(e); }
