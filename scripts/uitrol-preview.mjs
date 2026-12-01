#!/usr/bin/env node
// Rolt de Worker-bundel (.uitrol/komnaardekerk.mjs) uit en koppelt de domeinen.
// Werkt vanuit een Claude Code-cloudsessie: de proxy zet de Cloudflare-sleutel in elk verzoek.
// Lokaal of in CI: CLOUDFLARE_API_TOKEN=<token> node scripts/uitrol-preview.mjs ...
//
//   node scripts/bundel.mjs
//   node scripts/uitrol-preview.mjs komnaardekerk.nu www.komnaardekerk.nu komnaardekerk.martijndenbesten.com
//
// Het eerste domein is het hoofddomein. Per domein: staat de zone actief in dit Cloudflare-account,
// dan wordt het domein (zo nodig) aan deze Worker gekoppeld; Cloudflare maakt dan zelf het DNS-record
// en het certificaat. Staat de zone er (nog) niet, dan wordt dat domein overgeslagen en blijft de
// rest werken. Een domein dat aan een andere Worker hangt, wordt nooit overgenomen.
// Is het hoofddomein actief, dan krijgt de Worker HOOFDDOMEIN_ACTIEF=ja en sturen de oude
// adressen met 301 door (zie content/site.json → omleiden). Schrijft de controle-URL naar
// .uitrol/controle-url (hoofddomein als dat actief is, anders het eerste werkende domein).
// Account- en zone-ID's worden opgezocht, niet opgeslagen.

import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const naamArg = args.find((a) => a.startsWith('--worker='));
const naam = naamArg ? naamArg.slice(9) : 'komnaardekerk-preview';
const hosts = args.filter((a) => !a.startsWith('--'));
if (!hosts.length) {
  console.error('Gebruik: node scripts/uitrol-preview.mjs <hoofddomein> [meer domeinen…] [--worker=naam]');
  process.exit(1);
}
const API = 'https://api.cloudflare.com/client/v4';
const token = process.env.CLOUDFLARE_API_TOKEN || 'proxy';
if (process.env.CI && !process.env.CLOUDFLARE_API_TOKEN) throw new Error("CLOUDFLARE_API_TOKEN ontbreekt");

function cf(methode, pad, { json, form, ruw = false } = {}) {
  const args = ['-sS', '-X', methode, `${API}${pad}`, '-H', `Authorization: Bearer ${token}`];
  if (json) args.push('-H', 'Content-Type: application/json', '--data', JSON.stringify(json));
  for (const f of form || []) args.push('-F', f);
  const uit = execFileSync('curl', args, { maxBuffer: 64 * 1024 * 1024 }).toString();
  if (ruw) return uit;
  const d = JSON.parse(uit);
  if (!d.success) throw new Error(`${methode} ${pad.replace(/[0-9a-f]{32}/g, '…')}: ${JSON.stringify(d.errors)}`);
  return d.result;
}

// Zones en bestaande koppelingen opzoeken.
const zones = new Map();
for (const host of hosts) {
  const zoneNaam = host.split('.').slice(-2).join('.');
  if (!zones.has(zoneNaam)) zones.set(zoneNaam, cf('GET', `/zones?name=${zoneNaam}`)[0] || null);
}
const eerste = [...zones.values()].find(Boolean);
if (!eerste) throw new Error('geen van de zones staat in dit Cloudflare-account');
const A = eerste.account.id;
const domeinen = cf('GET', `/accounts/${A}/workers/domains`);
const plan = hosts.map((host) => {
  const zone = zones.get(host.split('.').slice(-2).join('.'));
  const bestaand = domeinen.find((d) => d.hostname === host);
  if (bestaand && bestaand.service !== naam) throw new Error(`${host} hangt al aan Worker '${bestaand.service}'. Gestopt; niets gewijzigd.`);
  const status = !zone ? 'zone ontbreekt' : zone.status !== 'active' ? `zone ${zone.status}` : bestaand ? 'gekoppeld' : 'koppelen';
  return { host, zone, status };
});
for (const p of plan) console.log(`${p.host}: ${p.status}`);
const werkend = plan.filter((p) => p.status === 'gekoppeld' || p.status === 'koppelen');
if (!werkend.length) throw new Error('geen enkel domein kan aan de Worker worden gekoppeld. Uitrol gestopt.');
// Pas doorsturen als het hoofddomein al bij een eerdere uitrol is gekoppeld (dan staat het certificaat).
const hoofdActief = plan[0].status === 'gekoppeld';

// Herstelpunt: huidige versie van deze Worker bewaren (alleen als die bestaat).
const scripts = cf('GET', `/accounts/${A}/workers/scripts`);
if (scripts.some((s) => s.id === naam)) {
  const vorige = cf('GET', `/accounts/${A}/workers/scripts/${naam}/content/v2`, { ruw: true });
  await writeFile(path.join(ROOT, '.uitrol', 'vorige-versie.multipart'), vorige);
  console.log(`herstelpunt: .uitrol/vorige-versie.multipart (${(vorige.length / 1024).toFixed(0)} kB)`);
} else {
  console.log(`nieuwe Worker '${naam}'`);
}

const bundelPad = path.join(ROOT, '.uitrol', 'komnaardekerk.mjs');
await readFile(bundelPad); // bestaat
// Reacties van kerken (/meedoen/): SQLite-Durable Object 'Reacties' in dezelfde Worker (Free-plan, geen extra resource).
// De migratie 'v1' maakt de klasse één keer aan; daarna niet opnieuw meesturen.
const MIGRATIE = 'v1';
const huidigeMigratie = scripts.find((s) => s.id === naam)?.migration_tag || null;
const metadata = {
  main_module: 'komnaardekerk.mjs',
  compatibility_date: '2026-11-01',
  bindings: [
    { type: 'plain_text', name: 'CONTACT_AAN', text: 'nee' },
    { type: 'plain_text', name: 'HOOFDDOMEIN_ACTIEF', text: hoofdActief ? 'ja' : 'nee' },
    { type: 'durable_object_namespace', name: 'REACTIES', class_name: 'Reacties' }
  ],
  // Secrets (SMTP_WACHTWOORD, BEHEER_EXTRA) worden in het Cloudflare-dashboard gezet en blijven bij elke uitrol staan.
  keep_bindings: ['secret_text'],
  ...(huidigeMigratie === MIGRATIE ? {} : { migrations: { new_tag: MIGRATIE, new_sqlite_classes: ['Reacties'] } })
};
console.log(`Durable Object Reacties: ${huidigeMigratie === MIGRATIE ? 'bestaat al (migratie v1)' : 'wordt aangemaakt (migratie v1)'}`);
const metaPad = path.join(ROOT, '.uitrol', 'metadata.json');
await writeFile(metaPad, JSON.stringify(metadata));
const upload = () => cf('PUT', `/accounts/${A}/workers/scripts/${naam}`, {
  form: [`metadata=<${metaPad};type=application/json`, `komnaardekerk.mjs=@${bundelPad};type=application/javascript+module;filename=komnaardekerk.mjs`]
});
try {
  upload();
} catch (e) {
  // Bestond de migratie toch al (tag niet in de lijst), dan opnieuw zonder migratie.
  if (!metadata.migrations || !/migration|tag/i.test(e.message)) throw e;
  console.log(`migratie al toegepast volgens Cloudflare (${e.message.slice(0, 160)}); opnieuw zonder migratie`);
  delete metadata.migrations;
  await writeFile(metaPad, JSON.stringify(metadata));
  upload();
}
console.log('✓ script geüpload');

cf('POST', `/accounts/${A}/workers/scripts/${naam}/subdomain`, { json: { enabled: false } });
console.log('✓ workers.dev-adres uit (alleen het eigen domein)');

for (const p of werkend) {
  if (p.status === 'koppelen') {
    cf('PUT', `/accounts/${A}/workers/domains`, { json: { hostname: p.host, service: naam, zone_id: p.zone.id, environment: 'production' } });
    console.log(`✓ gekoppeld: https://${p.host} (DNS-record en certificaat door Cloudflare)`);
  } else console.log(`✓ was al gekoppeld: https://${p.host}`);
}
console.log(`hoofddomein ${plan[0].host}: ${hoofdActief ? 'actief; oude adressen sturen door (301)' : plan[0].status === 'koppelen' ? 'nu gekoppeld; doorsturen volgt bij de volgende uitrol (na het certificaat)' : 'nog niet actief'}`);
const controle = hoofdActief ? plan[0].host : (plan.find((p) => p.status === 'gekoppeld') || werkend[0]).host;
await writeFile(path.join(ROOT, '.uitrol', 'controle-url'), `https://${controle}\n`);
console.log('Controleer: https://' + controle + '/versie.json');
