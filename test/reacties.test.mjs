// Reactieformulier voor kerken (/meedoen/), opslag, mail en beheer. Geen echte mail: nep-mailserver.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { valideer, isTestAdres, mailBevestiging } from '../worker/reacties.js';
import { verwerkReactie } from '../worker/meedoen.js';
import { behandelBeheer } from '../worker/beheer.js';
import { verstuur, bouwBericht } from '../worker/smtp.js';
import { INSTELLINGEN, KERKEN } from '../worker/instellingen.js';
import { nepReactiesNamespace, nepMailserver, leesBericht } from '../scripts/test-hulp.mjs';

const BASIS = 'https://komnaardekerk.nu';
const NU = Date.parse('2026-12-01T12:00:00Z');
const GOED = { kerk: 'sionkerk', naam: 'Jan Test', email: 'jan@example.nl', functie: 'scriba', vermelding: 'akkoord', betrokkenheid: ['opdehoogte'], opmerking: '', website: '', t: '' };

function omgeving({ wachtwoord = 'geheim', weiger = null } = {}) {
  const ns = nepReactiesNamespace();
  const mail = nepMailserver({ weiger });
  const env = { REACTIES: ns, SMTP_WACHTWOORD: wachtwoord };
  const deps = { kerken: KERKEN, instellingen: INSTELLINGEN, verbind: mail.verbind, nu: NU };
  return { ns, mail, env, deps };
}

function formulier(velden, { json = true, origin = BASIS, ip = '203.0.113.5', pad = '/api/reactie', cookie = null } = {}) {
  const body = new URLSearchParams();
  for (const [k, v] of Object.entries(velden)) for (const w of [].concat(v)) body.append(k, w);
  const headers = { 'Content-Type': 'application/x-www-form-urlencoded', 'CF-Connecting-IP': ip };
  if (json) headers.Accept = 'application/json';
  if (origin) headers.Origin = origin;
  if (cookie) headers.Cookie = cookie;
  return new Request(BASIS + pad, { method: 'POST', headers, body });
}

test('valideer: geldige reactie, verplichte velden en aanpassingen zonder toelichting', () => {
  const ids = KERKEN.map((k) => k.id);
  assert.equal(valideer(GOED, { kerkIds: ids }).ok, true);
  const leeg = valideer({ ...GOED, kerk: 'verzonnen', naam: '', email: 'x', vermelding: '' }, { kerkIds: ids });
  assert.deepEqual(Object.keys(leeg.fouten).sort(), ['email', 'kerk', 'naam', 'vermelding']);
  assert.ok(valideer({ ...GOED, vermelding: 'aanpassingen', opmerking: '' }, { kerkIds: ids }).fouten.opmerking);
  assert.equal(valideer({ ...GOED, vermelding: 'aanpassingen', opmerking: 'Andere tijd' }, { kerkIds: ids }).ok, true);
  // Onbekende betrokkenheid wordt genegeerd, dubbele samengevoegd.
  assert.deepEqual(valideer({ ...GOED, betrokkenheid: ['website', 'website', 'hack'] }, { kerkIds: ids }).gegevens.betrokkenheid, ['website']);
  // Honeypot en te snel invullen: stille bot-weigering.
  assert.equal(valideer({ ...GOED, website: 'spam' }, { kerkIds: ids }).bot, true);
  assert.equal(valideer({ ...GOED, t: String(NU - 500) }, { kerkIds: ids, nu: NU }).bot, true);
  assert.equal(isTestAdres('a@b.example.invalid'), true);
  assert.equal(isTestAdres('a@kerk.nl'), false);
});

test('reactie: opgeslagen, mail aan het initiatief en bevestiging aan de inzender', async () => {
  const { ns, mail, env, deps } = omgeving();
  const r = await verwerkReactie(formulier({ ...GOED, vermelding: 'aanpassingen', opmerking: 'Middagdienst is 16.30 uur', betrokkenheid: ['website', 'activiteiten'] }), env, deps);
  assert.equal(r.status, 200);
  const a = await r.json();
  assert.equal(a.ok, true);
  assert.equal(a.dubbel, false);
  const lijst = ns.opslag.lijst();
  assert.equal(lijst.length, 1);
  assert.equal(lijst[0].kerk, 'sionkerk');
  assert.deepEqual(lijst[0].betrokkenheid, ['website', 'activiteiten']);
  assert.match(lijst[0].mail_initiatief, /^verzonden/);
  assert.match(lijst[0].mail_bevestiging, /^verzonden/);

  assert.equal(mail.postvak.length, 2);
  const [aanInitiatief, bevestiging] = mail.postvak;
  assert.deepEqual(aanInitiatief.aan, ['denckh@komnaardekerk.nu']);
  assert.equal(aanInitiatief.van, 'denckh@komnaardekerk.nu');
  const m1 = leesBericht(aanInitiatief.data);
  assert.equal(m1.onderwerp, 'Reactie Sionkerk: Ja, met enkele aanpassingen');
  assert.match(m1.kop, /Reply-To: <jan@example\.nl>/);
  assert.match(m1.tekst, /Middagdienst is 16\.30 uur/);
  assert.match(m1.tekst, /Meedenken over de website; Gezamenlijke missionaire activiteiten/);
  assert.match(m1.tekst, /niet automatisch/);
  assert.deepEqual(bevestiging.aan, ['jan@example.nl']);
  const m2 = leesBericht(bevestiging.data);
  assert.equal(m2.onderwerp, 'Ontvangen: uw reactie voor Sionkerk');
  assert.match(m2.tekst, /financiële bijdragen/);
  // Geen vrije tekst van de inzender in de bevestiging (misbruik tegengaan).
  assert.doesNotMatch(m2.tekst, /Middagdienst|Jan Test/);
});

test('reactie: dubbele inzending wordt herkend en niet opnieuw gemaild', async () => {
  const { ns, mail, env, deps } = omgeving();
  await verwerkReactie(formulier(GOED), env, deps);
  const r = await verwerkReactie(formulier(GOED), env, { ...deps, nu: NU + 60_000 });
  assert.equal((await r.json()).dubbel, true);
  assert.equal(ns.opslag.lijst().length, 1);
  assert.equal(mail.postvak.length, 2);
  // Een andere keuze is wel een nieuwe reactie.
  await verwerkReactie(formulier({ ...GOED, vermelding: 'overleg' }), env, { ...deps, nu: NU + 120_000 });
  assert.equal(ns.opslag.lijst().length, 2);
});

test('reactie zonder JavaScript: doorsturen naar bedank- of foutpagina', async () => {
  const { env, deps } = omgeving();
  const goed = await verwerkReactie(formulier(GOED, { json: false }), env, deps);
  assert.equal(goed.status, 303);
  assert.equal(goed.headers.get('Location'), '/meedoen/bedankt/?kerk=sionkerk');
  const fout = await verwerkReactie(formulier({ ...GOED, naam: '' }, { json: false }), env, deps);
  assert.equal(fout.headers.get('Location'), '/meedoen/niet-gelukt/');
});

test('reactie: andere herkomst, bot, misbruikrem en onbekende kerk', async () => {
  const { ns, mail, env, deps } = omgeving();
  assert.equal((await verwerkReactie(formulier(GOED, { origin: 'https://kwaadaardig.example' }), env, deps)).status, 403);
  const bot = await verwerkReactie(formulier({ ...GOED, website: 'http://spam' }), env, deps);
  assert.equal(bot.status, 200);
  assert.equal(ns.opslag.lijst().length, 0);
  assert.equal((await verwerkReactie(formulier({ ...GOED, kerk: 'bestaat-niet' }), env, deps)).status, 422);
  for (let i = 0; i < 6; i++) await verwerkReactie(formulier({ ...GOED, opmerking: `r${i}` }, { ip: '198.51.100.7' }), env, deps);
  const teVeel = await verwerkReactie(formulier({ ...GOED, opmerking: 'zevende' }, { ip: '198.51.100.7' }), env, deps);
  assert.equal(teVeel.status, 429);
  assert.equal(ns.opslag.lijst().length, 6);
  // Bevestigingen: hooguit drie per adres per dag.
  assert.equal(mail.postvak.filter((m) => m.aan[0] === 'jan@example.nl').length, 3);
});

test('reactie: mail mislukt → reactie blijft bewaard met de fout erbij', async () => {
  const { ns, env, deps } = omgeving({ weiger: 'inloggen' });
  const r = await verwerkReactie(formulier(GOED), env, deps);
  assert.equal((await r.json()).ok, true);
  assert.match(ns.opslag.lijst()[0].mail_initiatief, /^mislukt: mailserver weigerde \(inloggen\)/);
  const zonder = omgeving({ wachtwoord: '' });
  await verwerkReactie(formulier(GOED), zonder.env, zonder.deps);
  assert.match(zonder.ns.opslag.lijst()[0].mail_initiatief, /SMTP_WACHTWOORD ontbreekt/);
});

test('testreactie (.invalid): [TEST] in het onderwerp, geen bevestiging, mailuitkomst in het antwoord', async () => {
  const { mail, env, deps } = omgeving();
  const r = await verwerkReactie(formulier({ ...GOED, email: 'controle@komnaardekerk.example.invalid' }), env, deps);
  const a = await r.json();
  assert.equal(a.test, true);
  assert.match(a.mail.initiatief, /^verzonden/);
  assert.equal(a.mail.bevestiging, 'niet verstuurd (testadres)');
  assert.equal(mail.postvak.length, 1);
  assert.match(leesBericht(mail.postvak[0].data).onderwerp, /^\[TEST\] /);
});

test('smtp: volgende host bij een verbindingsfout, geen kopregel-injectie', async () => {
  const mail = nepMailserver();
  let pogingen = 0;
  const verbind = async (o) => (++pogingen === 1 ? Promise.reject(new Error('cannot connect')) : mail.verbind(o));
  const config = { hosts: ['a.test', 'b.test'], poort: 465, gebruiker: 'x@komnaardekerk.nu', wachtwoord: 'g', van: 'x@komnaardekerk.nu' };
  const r = await verstuur(config, { aan: 'y@example.nl', onderwerp: 'Hoi\r\nBcc: z@kwaad.example', tekst: 'regel\n.\nnog', id: '1' }, { verbind });
  assert.equal(r.via, 'b.test');
  assert.doesNotMatch(mail.postvak[0].data, /\r\nBcc:/);
  await assert.rejects(verstuur(config, { aan: 'y@example.nl\r\nRCPT TO:<z@x>', onderwerp: 'x', tekst: 'x', id: '2' }, { verbind: mail.verbind }));
  const raw = bouwBericht({ van: 'x@komnaardekerk.nu', aan: 'y@example.nl', onderwerp: 'Reactie ’t Goy', tekst: 'é', id: 'a' });
  assert.match(raw, /Subject: =\?UTF-8\?B\?/);
});

test('bevestigingsmail noemt de keuze maar geen opmerking', () => {
  const b = mailBevestiging({ g: { ...GOED, betrokkenheid: [], opmerking: 'iets', vermelding: 'niet' }, kerkNaam: 'Pleinkerk', ontvangen: new Date(NU).toISOString(), mailAan: 'denckh@komnaardekerk.nu' });
  assert.match(b.tekst, /We willen voorlopig niet vermeld worden/);
  assert.match(b.tekst, /Opmerking:\s+ontvangen/);
});

// ---------- beheer ----------
async function inloggen(env, deps, mail, email = 'denckh@komnaardekerk.nu') {
  await behandelBeheer(formulier({ email }, { json: false, pad: '/beheer/inloggen' }), env, deps);
  const link = mail.postvak.map((m) => leesBericht(m.data).tekst.match(/https:\/\/\S+code=([\w-]+)/)).find(Boolean);
  if (!link) return null;
  const knop = await behandelBeheer(new Request(link[0]), env, deps);
  assert.match(await knop.text(), /Open het overzicht/);
  const sessie = await behandelBeheer(formulier({ code: link[1] }, { json: false, pad: '/beheer/sessie' }), env, deps);
  assert.equal(sessie.status, 303);
  const cookie = sessie.headers.get('Set-Cookie');
  assert.match(cookie, /^__Host-beheer=[\w-]+; Path=\/; Secure; HttpOnly; SameSite=Strict/);
  return { cookie: cookie.split(';')[0], code: link[1] };
}

test('beheer: zonder sessie alleen het inlogscherm, onbekend adres krijgt geen mail', async () => {
  const { mail, env, deps } = omgeving();
  await verwerkReactie(formulier({ ...GOED, opmerking: 'GEHEIM-12345' }), env, deps);
  mail.postvak.length = 0;
  const r = await behandelBeheer(new Request(BASIS + '/beheer/'), env, deps);
  const h = await r.text();
  assert.match(h, /Stuur mij een inloglink/);
  assert.doesNotMatch(h, /GEHEIM-12345|jan@example/);
  assert.match(r.headers.get('X-Robots-Tag'), /noindex/);
  assert.equal((await behandelBeheer(new Request(BASIS + '/beheer/reacties.csv'), env, deps)).status, 303);
  const onbekend = await behandelBeheer(formulier({ email: 'iemand@example.nl' }, { json: false, pad: '/beheer/inloggen' }), env, deps);
  assert.match(await onbekend.text(), /Als dit adres toegang heeft/);
  assert.equal(mail.postvak.length, 0);
});

test('beheer: inloggen met eenmalige link, overzicht per kerk, verwerken, verwijderen en CSV', async () => {
  const { mail, env, deps } = omgeving();
  await verwerkReactie(formulier({ ...GOED, vermelding: 'overleg', opmerking: 'Graag eerst een gesprek' }), env, deps);
  await verwerkReactie(formulier({ ...GOED, kerk: 'pleinkerk', email: 'test@x.example.invalid' }), env, deps);
  mail.postvak.length = 0;
  const { cookie, code } = await inloggen(env, deps, mail);
  // De link werkt maar één keer.
  const nogmaals = await behandelBeheer(formulier({ code }, { json: false, pad: '/beheer/sessie' }), env, deps);
  assert.match(await nogmaals.text(), /verlopen of al gebruikt/);

  const metCookie = (pad) => new Request(BASIS + pad, { headers: { Cookie: cookie } });
  const overzicht = await (await behandelBeheer(metCookie('/beheer/'), env, deps)).text();
  assert.match(overzicht, /Overleg gewenst: <strong>1<\/strong>/);
  assert.match(overzicht, new RegExp(`Nog geen reactie: <strong>${KERKEN.length - 1}</strong>`));
  assert.match(overzicht, /Graag eerst een gesprek/);
  assert.match(overzicht, /Testreacties \(1, tellen niet mee\)/);

  const id = overzicht.match(/name="id" value="([a-f0-9-]+)"/)[1];
  // POST zonder Origin (CSRF) wordt geweigerd.
  const zonderOrigin = await behandelBeheer(formulier({ id, actie: 'verwerkt' }, { json: false, origin: null, pad: '/beheer/reactie', cookie }), env, deps);
  assert.equal(zonderOrigin.status, 403);
  await behandelBeheer(formulier({ id, actie: 'verwerkt' }, { json: false, pad: '/beheer/reactie', cookie }), env, deps);
  assert.match(await (await behandelBeheer(metCookie('/beheer/'), env, deps)).text(), /verwerkt 1 december 2026/);

  const csv = await (await behandelBeheer(metCookie('/beheer/reacties.csv'), env, deps)).text();
  assert.match(csv, /"Sionkerk";"We willen graag eerst overleggen"/);

  await behandelBeheer(formulier({ id, actie: 'verwijder' }, { json: false, pad: '/beheer/reactie', cookie }), env, deps);
  assert.doesNotMatch(await (await behandelBeheer(metCookie('/beheer/'), env, deps)).text(), /Graag eerst een gesprek/);

  // Uitloggen beëindigt de sessie.
  await behandelBeheer(formulier({}, { json: false, pad: '/beheer/uitloggen', cookie }), env, deps);
  assert.match(await (await behandelBeheer(metCookie('/beheer/'), env, deps)).text(), /Stuur mij een inloglink/);
});

test('beheer: extra beheerder via het Secret BEHEER_EXTRA, sessie verloopt', async () => {
  const { mail, env, deps } = omgeving();
  env.BEHEER_EXTRA = ' gerard@example.nl ';
  const { cookie } = await inloggen(env, deps, mail, 'gerard@example.nl');
  const later = { ...deps, nu: NU + 9 * 3_600_000 };
  assert.match(await (await behandelBeheer(new Request(BASIS + '/beheer/', { headers: { Cookie: cookie } }), env, later)).text(), /Stuur mij een inloglink/);
});
