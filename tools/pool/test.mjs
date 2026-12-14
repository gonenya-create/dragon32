// בדיקות המאגר רצות רק בעותק זמני, עם תוכן מלאכותי שלנו.
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync, unlinkSync, copyFileSync, chmodSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync, execFileSync } from 'node:child_process';
import { copyTracked, files } from './shared.mjs';

export async function testPool(root, check) {
  const run = (script, args = [], ok = true, now = null) => {
    // שעון קבוע בתהליך הבדיקה בלבד; אין אפשרות לעקוף את השעון בכלי הפרסום.
    const clock = now ? ['--import', 'data:text/javascript;base64,' + Buffer.from(`const RealDate = Date; globalThis.Date = class extends RealDate { constructor(...args) { super(...(args.length ? args : [${JSON.stringify(now)}])); } static now() { return new RealDate(${JSON.stringify(now)}).getTime(); } };`).toString('base64')] : [];
    const p = spawnSync(process.execPath, [...clock, join(root, 'tools/pool', script), ...args], { encoding: 'utf8' });
    assert.equal(p.status === 0, ok, p.stdout + p.stderr);
    return p.stdout + p.stderr;
  };
  assert.equal(readFileSync(join(root, '.vercelignore'), 'utf8'), 'pool/\n');
  for (const f of files(root)) {
    if ((f.endsWith('.html') && !/^(pool|tools)\//.test(f)) || f === 'sitemap.xml') {
      assert.ok(!/(?:\/|&#47;|%2f)pool(?:\/|&#47;|%2f)/i.test(readFileSync(join(root, f), 'utf8')), f);
    }
  }
  check('המאגר מוסתר ואין אליו קישור בדפי האתר', true);
  run('status.mjs', ['--root', root]);
  check('כלי המצב רץ', true);
  const temp = mkdtempSync(join(tmpdir(), 'd32-pool-test-'));
  try {
    const preview = join(temp, 'preview');
    if (existsSync(join(root, '.git')) && !JSON.parse(readFileSync(join(root, 'pool/queue.json'), 'utf8')).some(r => r.released === null)) {
      run('preview.mjs', [preview]);
      assert.ok(existsSync(join(preview, 'index.html')));
      assert.ok(!existsSync(join(preview, '.git')) && !existsSync(join(preview, 'tools/node_modules')));
      run('preview.mjs', [preview], false);
      check('תצוגה מעתיקה קבצים במעקב בלבד ומסרבת לדרוס יעד קיים', true);
    }
    const site = join(temp, 'site');
    if (existsSync(join(root, '.git'))) copyTracked(root, site);
    else {
      mkdirSync(site);
      for (const f of files(root)) { mkdirSync(join(site, f, '..'), { recursive: true }); copyFileSync(join(root, f), join(site, f)); }
    }
    const put = (f, value) => { mkdirSync(join(site, f, '..'), { recursive: true }); writeFileSync(join(site, f), value); };
    const read = f => readFileSync(join(site, f), 'utf8');
    const snapshot = (base = site) => new Map(files(base).map(f => [f, readFileSync(join(base, f)).toString('base64')]));
    // גיליון חדש מסתמך על הגיליון הראשון ברשימה, כמו בפרסום רגיל.
    const prev = /href="\/magazine\/(du\d+)\/"/.exec(read('magazine/index.html'))[1];
    const { ADVERTS } = await import(pathToFileURL(join(root, 'tools/adverts/data.mjs')).href);
    const entry = structuredClone(ADVERTS[0]);
    entry.id = 'pool-fixture'; entry.images = ['pool-fixture.jpg'];
    entry.he.title = 'פריט בדיקה'; entry.en.title = 'Test item';
    const dir = 'pool/adverts/pool-fixture/';
    put(dir + 'entry.mjs', `export default ${JSON.stringify({ after: ADVERTS[0].id, entry })};\n`);
    // תמונת JPEG זעירה ואחידה, שאינה סריקה היסטורית.
    const jpeg = Buffer.from('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdAAB//9k=', 'base64');
    put(dir + 'pool-fixture.jpg', jpeg); put(dir + 'pool-fixture-card.jpg', jpeg);
    for (const [lang, prefix] of [['he', ''], ['en', 'en/']]) {
      put(`pool/magazine/du99/${lang}.html`, read(`${prefix}magazine/${prev}/index.html`).replaceAll(prev, 'du99'));
    }
    put('pool/magazine/du99/meta.json', JSON.stringify({ prev, index_he: '<li><a href="/magazine/du99/">בדיקה</a></li>', index_en: '<li><a href="/en/magazine/du99/">Test</a></li>' }));
    put('pool/queue.json', JSON.stringify([{ week: '2026-12-24', magazine: 'du99', advert: entry.id, released: null }, { week: '2026-12-31', magazine: null, advert: null, released: null }]));
    const futureState = snapshot();
    assert.match(run('release.mjs', ['--root', site, '--due'], true, '2026-12-14T10:00:00Z'), /אין.*(?:הגיע|מועד|לשחרור)/);
    assert.deepEqual(snapshot(), futureState);
    check('מצב due משאיר שבוע שנמצא בעוד עשרה ימים ללא שינוי', true);
    run('release.mjs', ['--root', site, '--due'], true, '2026-12-22T20:30:00Z');
    assert.deepEqual(snapshot(), futureState);
    assert.match(run('release.mjs', ['--root', site, '--due', '--dry'], true, '2026-12-22T22:30:00Z'), /ניסיון לשבוע 2026-12-24/);
    assert.deepEqual(snapshot(), futureState);
    assert.match(run('release.mjs', ['--root', site, '--due', '--dry'], true, '2026-12-24T05:00:00Z'), /ניסיון לשבוע 2026-12-24/);
    check('מצב due משתמש בחצות ירושלים ומשחרר ממחר או מהיום', true);
    const expectNoChange = () => { const state = snapshot(); run('release.mjs', ['--root', site], false); assert.deepEqual(snapshot(), state); };
    const itemSource = read(dir + 'entry.mjs');
    const htmlPath = 'pool/magazine/du99/en.html', htmlSource = read(htmlPath);
    put(htmlPath, '   '); expectNoChange();
    unlinkSync(join(site, htmlPath)); expectNoChange(); put(htmlPath, htmlSource);
    put(dir + 'entry.mjs', 'export default {'); expectNoChange(); put(dir + 'entry.mjs', itemSource);
    check('דף ריק, דף חסר ורשומת נתונים שאינה מתפענחת נדחים ללא שינוי', true);
    put(dir + 'entry.mjs', itemSource.replace(ADVERTS[0].id, 'missing-anchor'));
    expectNoChange(); put(dir + 'entry.mjs', itemSource);
    put('magazine/du99/index.html', 'already exists'); expectNoChange(); rmSync(join(site, 'magazine/du99'), { recursive: true });
    const metaSource = read('pool/magazine/du99/meta.json');
    put('pool/magazine/du99/meta.json', metaSource.replace(prev, 'du00')); expectNoChange(); put('pool/magazine/du99/meta.json', metaSource);
    check('מיקום חסר, יעד קיים וגיליון קודם חסר נדחים ללא שינוי', true);
    put('pool/magazine/du00/orphan.txt', 'orphan');
    const warning = run('status.mjs', ['--root', site]); assert.ok(warning.includes('pool/magazine/du00'));
    rmSync(join(site, 'pool/magazine/du00'), { recursive: true });
    const queuedImage = readFileSync(join(site, dir, 'pool-fixture.jpg'));
    rmSync(join(site, dir), { recursive: true });
    assert.ok(run('status.mjs', ['--root', site]).includes('חסרה תיקייה'));
    put(dir + 'entry.mjs', itemSource); put(dir + 'pool-fixture.jpg', queuedImage); put(dir + 'pool-fixture-card.jpg', jpeg);
    check('כלי המצב מדווח על תיקייה יתומה ועל תיקייה חסרה', true);
    const before = snapshot();
    run('release.mjs', ['--root', site, '--dry']);
    assert.deepEqual(snapshot(), before);
    check('מצב ניסיון אינו משנה אף קובץ', true);
    unlinkSync(join(site, dir, 'pool-fixture-card.jpg'));
    const broken = snapshot();
    run('release.mjs', ['--root', site], false);
    assert.deepEqual(snapshot(), broken);
    put(dir + 'pool-fixture-card.jpg', jpeg);
    const buildSource = read('tools/adverts/build.mjs');
    put('tools/adverts/build.mjs', buildSource + '\nwriteFileSync(join(ROOT, "en/adverts/pool-fixture/index.html"), " ");\n');
    expectNoChange(); put('tools/adverts/build.mjs', buildSource);
    check('דף גלריה ריק שנוצר בבנייה נדחה לפני שינוי האתר', true);
    // כשל בבנייה לאחר הכנת הגיליון חייב גם הוא להשאיר הכול כפי שהיה.
    put('tools/adverts/build.mjs', read('tools/adverts/build.mjs') + '\nthrow new Error("fixture failure");\n');
    const failedBuild = snapshot();
    run('release.mjs', ['--root', site], false);
    assert.deepEqual(snapshot(), failedBuild);
    put('tools/adverts/build.mjs', readFileSync(join(root, 'tools/adverts/build.mjs')));
    check('קלט חסר וכשל בבנייה נעצרים ללא שינוי', true);
    chmodSync(join(site, 'sitemap.xml'), 0o444);
    try { expectNoChange(); } finally { chmodSync(join(site, 'sitemap.xml'), 0o644); }
    check('שגיאת כתיבה משחזרת את השינויים שכבר הוחלו', true);
    run('release.mjs', ['--root', site, '--due'], true, '2027-01-01T05:00:00Z');
    for (const prefix of ['', 'en/']) {
      assert.ok(existsSync(join(site, `${prefix}magazine/du99/index.html`)));
      assert.ok(read(`${prefix}magazine/${prev}/index.html`).includes(`href="/${prefix}magazine/du99/"`));
      assert.ok(read(`${prefix}magazine/index.html`).includes(`href="/${prefix}magazine/du99/"`));
      assert.ok(read('sitemap.xml').includes(`/${prefix}magazine/du99/`));
      assert.ok(read('tools/dragon-test.mjs').includes(`'/${prefix}magazine/du99/'`));
      assert.ok(read(`${prefix}adverts/index.html`).includes(`href="/${prefix}adverts/${entry.id}/"`));
      const pager = read(`${prefix}adverts/${entry.id}/index.html`).split('<nav class="scan-pager"')[1];
      for (const neighbor of [ADVERTS[0], ADVERTS[1]]) {
        assert.ok(pager.includes(`/${prefix}adverts/${neighbor.id}/`));
        assert.ok(read(`${prefix}adverts/${neighbor.id}/index.html`).split('<nav class="scan-pager"')[1].includes(`/${prefix}adverts/${entry.id}/`));
      }
      assert.ok(read('sitemap.xml').includes(`/${prefix}adverts/${entry.id}/`));
    }
    assert.ok(existsSync(join(site, 'assets/scans/img/pool-fixture.jpg')));
    assert.ok(!existsSync(join(site, dir)));
    assert.ok(!existsSync(join(site, 'pool/magazine/du99')));
    const queue = JSON.parse(read('pool/queue.json'));
    assert.match(queue[0].released, /^\d{4}-\d{2}-\d{2}$/); assert.equal(queue[1].released, null);
    assert.equal(queue[0].released, '2027-01-01');
    check('מצב due משחרר שורה שמועדה עבר ושומר את תאריך ירושלים', true);
    // תור נוסף עם גיליון שמסתמך על הראשון, ופריט שמתווסף לסוף.
    const second = structuredClone(entry); second.id = 'pool-second'; second.images = ['pool-second.jpg'];
    // מחזירים את השבוע הראשון למצב לפני שחרור כדי לבדוק תצוגה של כל הרצף.
    for (const f of files(site)) rmSync(join(site, f));
    for (const [f, bytes] of before) put(f, Buffer.from(bytes, 'base64'));
    const secondDir = 'pool/adverts/pool-second/';
    put(secondDir + 'entry.mjs', `export default ${JSON.stringify({ after: null, entry: second })};\n`);
    put(secondDir + 'pool-second.jpg', jpeg); put(secondDir + 'pool-second-card.jpg', jpeg);
    for (const lang of ['he', 'en']) put(`pool/magazine/du100/${lang}.html`, read(`pool/magazine/du99/${lang}.html`).replaceAll('du99', 'du100'));
    put('pool/magazine/du100/meta.json', JSON.stringify({ prev: 'du99', index_he: '<li><a href="/magazine/du100/">בדיקה</a></li>', index_en: '<li><a href="/en/magazine/du100/">Test</a></li>' }));
    const previewQueue = JSON.parse(read('pool/queue.json')); previewQueue[1].magazine = 'du100'; previewQueue[1].advert = 'pool-second';
    put('pool/queue.json', JSON.stringify(previewQueue));
    execFileSync('git', ['init', '-q'], { cwd: site });
    execFileSync('git', ['add', '.'], { cwd: site });
    put('untracked-fixture.txt', 'must stay out');
    const allOut = join(temp, 'all-preview'); const originalState = snapshot();
    execFileSync(process.execPath, [join(site, 'tools/pool/preview.mjs'), allOut], { encoding: 'utf8' });
    assert.deepEqual(snapshot(), originalState);
    assert.ok(!existsSync(join(allOut, 'untracked-fixture.txt')));
    assert.ok(JSON.parse(readFileSync(join(allOut, 'pool/queue.json'), 'utf8')).every(r => r.released));
    assert.ok(readFileSync(join(allOut, 'magazine/du99/index.html'), 'utf8').includes('/magazine/du100/'));
    assert.ok(!existsSync(join(allOut, secondDir)) && !existsSync(join(allOut, 'pool/magazine/du100')));
    const finalData = await import(pathToFileURL(join(allOut, 'tools/adverts/data.mjs')).href);
    assert.equal(finalData.ADVERTS.at(-1).id, 'pool-second');
    check('תצוגת כל התור: שני שבועות ברצף, הוספה לסוף, ללא שינוי המקור', true);
    const dueSite = copyTracked(site, join(temp, 'due-site'));
    run('release.mjs', ['--root', dueSite, '--due'], true, '2027-01-01T05:00:00Z');
    const dueQueue = JSON.parse(readFileSync(join(dueSite, 'pool/queue.json'), 'utf8'));
    assert.equal(dueQueue[0].released, '2027-01-01');
    assert.equal(dueQueue[1].released, null);
    assert.ok(existsSync(join(dueSite, secondDir)) && existsSync(join(dueSite, 'pool/magazine/du100')));
    assert.ok(!existsSync(join(dueSite, dir)) && !existsSync(join(dueSite, 'pool/magazine/du99')));
    check('שתי שורות מלאות שמועדן הגיע: מצב due משחרר בדיוק אחת', true);
    writeFileSync(join(dueSite, 'pool/queue.json'), '[]\n');
    const emptyQueueState = snapshot(dueSite);
    assert.match(run('release.mjs', ['--root', dueSite, '--due']), /אין שורה/);
    assert.deepEqual(snapshot(dueSite), emptyQueueState);
    check('תור ריק במצב due מסיים בהצלחה ללא שינוי', true);
    const workflow = readFileSync(join(root, '.github/workflows/pool-release.yml'), 'utf8');
    assert.match(workflow, /cron: ['"]0 5 \* \* 3['"]/);
    assert.match(workflow, /contents: write/);
    assert.match(workflow, /node tools\/pool\/release\.mjs --due/);
    assert.match(workflow, /workflow_dispatch:/);
    assert.match(workflow, /group: pool-release/);
    assert.match(workflow, /cancel-in-progress: false/);
    check('התהליך השבועי כולל תזמון, הרשאת כתיבה, הרצה ידנית ומניעת חפיפה', true);
    check('שחרור מלא: שתי שפות, שכנים, רשימות, מפה וניקוי; רק שורה אחת שוחררה', true);
  } finally { rmSync(temp, { recursive: true, force: true }); }
}
