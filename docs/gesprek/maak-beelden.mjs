// Maakt de screenshots voor de kennismakingsnotitie vanaf de live site.
// Gebruik: node docs/gesprek/maak-beelden.mjs   (vanuit de repository-root)
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let playwright;
try { playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright'); }
catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium } = playwright;
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const MAP = path.join(path.dirname(fileURLToPath(import.meta.url)), 'beeld');
const BASIS = process.env.BASIS_URL || 'https://komnaardekerk.nu';

const b = await chromium.launch();
const desk = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, reducedMotion: 'reduce', locale: 'nl-NL' });
const mob = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce', locale: 'nl-NL' });

async function open(ctx, url) {
  const pg = await ctx.newPage();
  await pg.goto(BASIS + url, { waitUntil: 'networkidle' });
  await pg.waitForTimeout(700);
  return pg;
}
const jpg = (naam) => ({ path: path.join(MAP, naam + '.jpg'), type: 'jpeg', quality: 82 });

// 1. Homepage, eerste scherm (computer en telefoon)
let pg = await open(desk, '/'); await pg.screenshot(jpg('home-computer')); await pg.close();
pg = await open(mob, '/'); await pg.screenshot(jpg('home-telefoon')); await pg.close();

// 2. Kerkenkaart: de twee kaarten van de homepage
let el, bb;
pg = await open(desk, '/');
const kaarten = await pg.locator('#kaart svg.kerkenkaart-beeld').all();
for (const [i, naam] of [[0, 'kaart-houten'], [1, 'kaart-dorpen']]) {
  await kaarten[i].scrollIntoViewIfNeeded(); await pg.waitForTimeout(500);
  await kaarten[i].screenshot(jpg(naam));
}
await pg.close();

// 3. Kerkpagina op de telefoon
pg = await open(mob, '/kerken/sionkerk/'); await pg.screenshot(jpg('kerkpagina')); await pg.close();

// 4. Zondagochtend: tijdlijn met getekende kerkzaal
pg = await open(desk, '/');
el = await pg.$('#ochtend'); bb = await el.boundingBox();
await pg.evaluate(() => document.querySelector('#ochtend').scrollIntoView());
await pg.mouse.wheel(0, 700); await pg.waitForTimeout(1200);
// uitsnede: de getekende kerkzaal
await (await pg.$('.ochtend-scene')).screenshot(jpg('zondagochtend-zaal'));
await pg.close();

// 5. Wat houdt je bezig? (bovenste deel)
pg = await open(mob, '/');
el = await pg.$('#gevoel'); await el.scrollIntoViewIfNeeded(); await pg.waitForTimeout(400);
await el.screenshot(jpg('gevoel'));
await pg.close();

// 6. Ontdek het geloof
pg = await open(desk, '/ontdek-het-geloof/'); await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(500);
await pg.screenshot(jpg('ontdek')); await pg.close();

// 7. Activiteiten
pg = await open(desk, '/activiteiten/'); await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(500);
// alleen de kop en de eerste titel: geen bedragen (zoals toegangsprijzen) in de notitie
await pg.screenshot({ ...jpg('activiteiten'), clip: { x: 0, y: 0, width: 1280, height: 630 } }); await pg.close();

pg = await open(desk, '/versie.json');
const versie = JSON.parse(await pg.evaluate(() => document.body.innerText)); await pg.close();
console.log('Screenshots gemaakt van', BASIS, 'versie', versie.commit || '?', 'op', new Date().toISOString());
await b.close();
