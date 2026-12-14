// מצב המלאי אינו משנה קבצים.
import { options, queueAt, stock, cliError } from './shared.mjs';
try {
  const { root } = options(process.argv.slice(2)); const queue = queueAt(root);
  console.log('שבוע | גיליון | פריט | מצב');
  for (const r of queue) console.log(`${r.week} | ${r.magazine ?? '—'} | ${r.advert ?? '—'} | ${r.released ? 'שוחרר ' + r.released : 'ממתין'}`);
  const { pending, warnings, ready, issues, items } = stock(root, queue);
  console.log(`שבועות בתור: ${pending.length}; שבועות עם מלאי: ${ready.length}; גיליונות במאגר: ${issues}; פריטי גלריה במאגר: ${items}`);
  for (const warning of warnings) console.log('אזהרה: ' + warning);
} catch (e) { cliError(e); }
