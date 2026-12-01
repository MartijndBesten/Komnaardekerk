// Zet kennismaking.html om naar een A4-PDF en maakt per pagina een PNG voor de visuele controle.
// Gebruik (vanuit de repository-root):
//   node docs/gesprek/maak-beelden.mjs   # eerst: actuele screenshots van de live site
//   node docs/gesprek/maak-pdf.mjs [controlemap]
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
const require = createRequire(import.meta.url);
let playwright;
try { playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright'); }
catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }

const MAP = path.dirname(fileURLToPath(import.meta.url));
const BRON = path.join(MAP, 'kennismaking.html');
const UIT = path.join(MAP, 'Kom-naar-de-kerk-kennismaking-december-2026.pdf');
const CONTROLE = process.argv[2];

const b = await playwright.chromium.launch();
const pg = await b.newPage();
await pg.goto(pathToFileURL(BRON).href, { waitUntil: 'networkidle' });
await pg.evaluate(() => document.fonts.ready);

// Controle: elke pagina moet binnen A4 blijven (geen inhoud die over de rand loopt).
const overloop = await pg.$$eval('.pagina', (ps) => ps.map((p, i) => {
  const voet = p.querySelector('.voet');
  const blokken = [...p.children].filter((c) => c !== voet);
  const onderkant = Math.max(...blokken.map((c) => c.getBoundingClientRect().bottom));
  return { pagina: i + 1, ruimteBovenVoet: Math.round(voet.getBoundingClientRect().top - onderkant), past: p.scrollHeight <= p.clientHeight + 1 };
}));
console.table(overloop);
if (overloop.some((o) => !o.past || o.ruimteBovenVoet < 0)) { console.error('Inhoud past niet op de pagina.'); process.exitCode = 1; }

await pg.emulateMedia({ media: 'print' });
await pg.pdf({ path: UIT, format: 'A4', printBackground: true, preferCSSPageSize: true });
console.log('PDF:', UIT);

if (CONTROLE) {
  const pagina = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1.5 });
  await pagina.goto(pathToFileURL(BRON).href, { waitUntil: 'networkidle' });
  await pagina.emulateMedia({ media: 'print' });
  const ps = await pagina.$$('.pagina');
  for (let i = 0; i < ps.length; i++) await ps[i].screenshot({ path: path.join(CONTROLE, `pagina-${i + 1}.png`) });
  console.log('Controlebeelden in', CONTROLE);
}
await b.close();
