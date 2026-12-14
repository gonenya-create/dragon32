// כל התור משתחרר בעותק חדש בלבד. המקור אינו משתנה.
import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, ensure, copyTracked, queueAt, cliError } from './shared.mjs';
let out;
try {
  ensure(process.argv.length === 3, 'שימוש: node tools/pool/preview.mjs <outdir>');
  out = copyTracked(ROOT, process.argv[2]);
  while (queueAt(out).some(r => r.released === null)) {
    execFileSync(process.execPath, [join(ROOT, 'tools/pool/release.mjs'), '--root', out], { stdio: 'inherit' });
  }
  console.log(`עותק התצוגה מוכן: ${out}`);
} catch (e) { if (out) rmSync(out, { recursive: true, force: true }); cliError(e); }
