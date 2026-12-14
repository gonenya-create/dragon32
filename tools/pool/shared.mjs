// עזרים לכלי המאגר. אין תלות בחבילות נוספות.
import { readdirSync, lstatSync, readFileSync, mkdirSync, copyFileSync, existsSync, realpathSync, rmSync } from 'node:fs';
import { resolve, join, dirname, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const ensure = (ok, message) => { if (!ok) throw new Error(message); };
export const read = file => readFileSync(file, 'utf8');
export const idOK = id => typeof id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
export const issueOK = id => typeof id === 'string' && /^du\d{2,}$/.test(id);
export function options(args, dryAllowed = false, dueAllowed = false) {
  let root = ROOT, dry = false, due = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--root' && args[i + 1] && !args[i + 1].startsWith('--')) root = resolve(args[++i]);
    else if (args[i] === '--dry' && dryAllowed) dry = true;
    else if (args[i] === '--due' && dueAllowed) due = true;
    else throw new Error(`אפשרות לא מוכרת או חסרה: ${args[i]}`);
  }
  return { root: realpathSync(root), dry, due };
}
export function queueAt(root) {
  const queue = JSON.parse(read(join(root, 'pool/queue.json')));
  ensure(Array.isArray(queue), 'התור חייב להיות מערך');
  const seen = new Set(); let week = '';
  const dateOK = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;
  for (const row of queue) {
    ensure(row && dateOK(row.week) && row.week > week, 'תאריכי השבועות חייבים להיות תקינים, שונים ובסדר עולה'); week = row.week;
    ensure(row.released === null || dateOK(row.released), 'תאריך שחרור לא תקין');
    for (const [kind, valid] of [['magazine', issueOK], ['advert', idOK]]) {
      ensure(row[kind] === null || valid(row[kind]), `מזהה לא תקין: ${kind}`);
      if (row[kind] !== null) { const key = kind + '/' + row[kind]; ensure(!seen.has(key), `פריט כפול בתור: ${key}`); seen.add(key); }
    }
  }
  return queue;
}
export function safePath(root, sub) {
  let p = root;
  for (const segment of sub.split('/').filter(Boolean)) {
    ensure(segment !== '..' && segment !== '.', `נתיב לא תקין: ${sub}`);
    p = join(p, segment);
    if (existsSync(p)) ensure(!lstatSync(p).isSymbolicLink(), `קישור סמלי אינו מותר: ${p}`);
  }
  return p;
}
export function files(root, sub = '') {
  const path = safePath(root, sub); const stat = lstatSync(path);
  ensure(!stat.isSymbolicLink(), `קישור סמלי אינו מותר: ${path}`);
  if (stat.isFile()) return [sub];
  ensure(stat.isDirectory(), `סוג קובץ לא צפוי: ${path}`);
  return readdirSync(path).filter(n => !['.git', 'node_modules'].includes(n)).flatMap(n => files(root, join(sub, n)));
}
export function copyTracked(root, out) {
  root = realpathSync(root); out = resolve(out);
  // יעד חדש בלבד: כך לא דורסים אתר או תיקיית עבודה.
  ensure(!existsSync(out), `תיקיית היעד כבר קיימת: ${out}`);
  const parent = realpathSync(dirname(out)); const destination = join(parent, out.split('/').at(-1));
  const rel = relative(root, destination);
  ensure(isAbsolute(rel) || rel === '..' || rel.startsWith('../'), 'עותק התצוגה חייב להיות מחוץ לתיקיית המקור');
  const names = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }).split('\0').filter(Boolean);
  // בודקים את כולם לפני יצירת היעד, לרבות תיקיות ביניים.
  for (const name of names) {
    ensure(!isAbsolute(name) && !name.split('/').includes('..'), 'נתיב לא תקין מ־Git');
    let p = root;
    for (const segment of name.split('/')) { p = join(p, segment); ensure(!lstatSync(p).isSymbolicLink(), `קישור סמלי אינו מותר: ${name}`); }
  }
  mkdirSync(destination);
  try {
    for (const name of names) { const target = join(destination, name); mkdirSync(dirname(target), { recursive: true }); copyFileSync(join(root, name), target); }
  } catch (error) { rmSync(destination, { recursive: true, force: true }); throw error; }
  return destination;
}
export function stock(root, queue) {
  const pending = queue.filter(r => r.released === null);
  const warnings = [], available = {};
  for (const [kind, key] of [['magazine', 'magazine'], ['adverts', 'advert']]) {
    const dir = safePath(root, `pool/${kind}`);
    const folders = existsSync(dir) ? readdirSync(dir).filter(id => lstatSync(safePath(root, `pool/${kind}/${id}`)).isDirectory()) : [];
    available[key] = folders;
    const wanted = pending.map(r => r[key]).filter(Boolean);
    for (const id of folders) if (!wanted.includes(id)) warnings.push(`תיקייה ללא שורה ממתינה: pool/${kind}/${id}`);
    for (const id of wanted) if (!folders.includes(id)) warnings.push(`חסרה תיקייה לשורה ממתינה: pool/${kind}/${id}`);
  }
  const ready = pending.filter(r => (r.magazine || r.advert) && ['magazine', 'advert'].every(key => r[key] === null || available[key].includes(r[key])));
  return { pending, warnings, ready, issues: available.magazine.length, items: available.advert.length };
}
export function cliError(error) { console.error(`שגיאה: ${error.message}`); process.exitCode = 1; }
