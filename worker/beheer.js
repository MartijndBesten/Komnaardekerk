// /beheer/: beveiligd overzicht van de reacties per kerk. Alleen voor de adressen in
// content/site.json → reacties.beheerders (plus eventueel het Cloudflare Secret BEHEER_EXTRA, kommagescheiden,
// zodat persoonlijke adressen niet in Git staan). Inloggen zonder wachtwoord: een eenmalige link per mail
// (20 minuten geldig). De link opent eerst een knop (POST), zodat linkscanners van mailprogramma's hem niet opgebruiken.
// Sessie: cookie __Host-beheer (HttpOnly, Secure, SameSite=Strict), 8 uur. Alleen hashes van codes en sessies
// worden bewaard. Geen JavaScript op deze pagina's.

import { esc } from '../src/lib/html.mjs';
import { VERMELDING, BETROKKENHEID, datumNl, mailInloglink } from './reacties.js';
import { verstuur } from './smtp.js';
import { mailConfig, opslagVan, sha256 } from './meedoen.js';

const CODE_MINUTEN = 20;
const SESSIE_UREN = 8;
const COOKIE = '__Host-beheer';

const KOP = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  // same-origin: geen verwijzer naar buiten, maar wel een echte Origin bij formulieren (no-referrer geeft 'Origin: null').
  'Referrer-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'",
  'Strict-Transport-Security': 'max-age=31536000'
};

// Volgorde in het overzicht: eerst wat aandacht vraagt.
export const STATUSSEN = [
  ['aanpassingen', 'Aanpassingen gewenst'],
  ['overleg', 'Overleg gewenst'],
  ['niet', 'Geen deelname'],
  ['akkoord', 'Akkoord'],
  ['geen', 'Nog geen reactie']
];

function willekeurig() {
  const b = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function beheerders(env, instellingen) {
  return [...instellingen.beheerders, ...String(env.BEHEER_EXTRA || '').split(',')].map((a) => a.trim().toLowerCase()).filter(Boolean);
}

function cookieWaarde(request) {
  const m = (request.headers.get('Cookie') || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=([A-Za-z0-9_-]+)`));
  return m ? m[1] : null;
}

function pagina(titel, inhoud, { status = 200, kop = {} } = {}) {
  const body = `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(titel)} · Beheer · Kom naar de kerk.</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/css/site.css">
</head>
<body class="beheer">
<header class="beheer-kop">
  <a href="/"><img src="/merk/logo/logo-horizontaal.svg" width="240" height="35" alt="Kom naar de kerk. Naar de website"></a>
  <span class="beheer-label">Beheer</span>
</header>
<main id="inhoud" class="beheer-main">
${inhoud}
</main>
</body>
</html>`;
  return new Response(body, { status, headers: { ...KOP, ...kop } });
}

const terug = (naar) => new Response(null, { status: 303, headers: { ...KOP, Location: naar } });

function inlogScherm({ melding = '', mailIngesteld = true } = {}) {
  return pagina('Inloggen', `
<h1 class="kop-2">Reacties van de kerken</h1>
<p>Dit overzicht is alleen voor de mensen achter het initiatief. U krijgt een inloglink per mail.</p>
${mailIngesteld ? '' : '<p class="beheer-let-op">De mailverzending is nog niet ingesteld. Daarom kan er nu geen inloglink worden verstuurd.</p>'}
${melding ? `<p class="beheer-melding" role="status">${melding}</p>` : ''}
<form class="beheer-inlog" method="post" action="/beheer/inloggen">
  <div class="veld">
    <label for="email">Uw e-mailadres</label>
    <input id="email" name="email" type="email" autocomplete="email" required maxlength="120">
  </div>
  <p><button class="knop knop--vol" type="submit">Stuur mij een inloglink</button></p>
</form>`);
}

async function huidigeSessie(request, opslag, nu) {
  const waarde = cookieWaarde(request);
  if (!waarde) return null;
  return opslag.sessie(await sha256(`sessie:${waarde}`), nu);
}

function kerkStatus(kerken, reacties) {
  const echt = reacties.filter((r) => !r.test);
  return kerken.map((k) => {
    const eigen = echt.filter((r) => r.kerk === k.id); // nieuwste eerst
    return { kerk: k, laatste: eigen[0] || null, eerder: eigen.slice(1), status: eigen[0]?.vermelding || 'geen' };
  });
}

// 'verzonden 2026-…Z via host' → 'verzonden'; fouten en 'wacht' blijven volledig zichtbaar.
const mailStatus = (s) => (/^verzonden/.test(s || '') ? 'verzonden' : s === 'wacht' ? 'wordt verstuurd' : s || '–');

function reactieBlok(r, { open = true } = {}) {
  const betrokken = r.betrokkenheid.length ? r.betrokkenheid.map((b) => esc(BETROKKENHEID[b] || b)).join(' · ') : 'Geen keuze';
  return `<div class="beheer-reactie">
  <p class="beheer-reactie-kop"><strong>${esc(VERMELDING[r.vermelding]?.label || r.vermelding)}</strong> · <time datetime="${esc(r.ontvangen)}">${esc(datumNl(r.ontvangen))}</time>${r.verwerkt ? ` · <span class="beheer-verwerkt">verwerkt ${esc(datumNl(r.verwerkt))}</span>` : ''}</p>
  <dl class="beheer-gegevens">
    <div><dt>Contactpersoon</dt><dd>${esc(r.naam)}${r.functie ? `, ${esc(r.functie)}` : ''} · <a href="mailto:${esc(r.email)}">${esc(r.email)}</a></dd></div>
    <div><dt>Betrokkenheid</dt><dd>${betrokken}</dd></div>
    <div><dt>Opmerkingen</dt><dd class="beheer-opmerking">${r.opmerking ? esc(r.opmerking) : '–'}</dd></div>
    <div><dt>Mail</dt><dd class="klein">aan het initiatief ${esc(mailStatus(r.mail_initiatief))} · bevestiging ${esc(mailStatus(r.mail_bevestiging))}</dd></div>
  </dl>
  ${open ? `<div class="beheer-acties">
    <form method="post" action="/beheer/reactie"><input type="hidden" name="id" value="${esc(r.id)}"><input type="hidden" name="actie" value="${r.verwerkt ? 'onverwerkt' : 'verwerkt'}"><button class="knop" type="submit">${r.verwerkt ? 'Toch niet verwerkt' : 'Markeer als verwerkt'}</button></form>
    <details class="beheer-verwijder"><summary>Verwijderen</summary>
      <form method="post" action="/beheer/reactie"><input type="hidden" name="id" value="${esc(r.id)}"><input type="hidden" name="actie" value="verwijder"><p class="klein">Verwijdert deze reactie met de persoonsgegevens definitief.</p><button class="knop" type="submit">Definitief verwijderen</button></form>
    </details>
  </div>` : ''}
</div>`;
}

function overzicht(kerken, reacties, email) {
  const rijen = kerkStatus(kerken, reacties);
  const tel = Object.fromEntries(STATUSSEN.map(([s]) => [s, rijen.filter((r) => r.status === s).length]));
  const volgorde = Object.fromEntries(STATUSSEN.map(([s], i) => [s, i]));
  rijen.sort((a, b) => volgorde[a.status] - volgorde[b.status] || (b.laatste?.ontvangen || '').localeCompare(a.laatste?.ontvangen || '') || a.kerk.naam.localeCompare(b.kerk.naam, 'nl'));
  const tests = reacties.filter((r) => r.test);
  const label = Object.fromEntries(STATUSSEN);
  return pagina('Overzicht', `
<div class="beheer-balk">
  <h1 class="kop-2">Reacties van de kerken</h1>
  <form method="post" action="/beheer/uitloggen"><span class="klein">${esc(email)}</span> <button class="tekstknop" type="submit">Uitloggen</button></form>
</div>
<p>Per kerk de nieuwste reactie. Correcties en aanvullingen worden niet automatisch op de site verwerkt: beoordeel ze eerst en markeer ze daarna als verwerkt. De inzender is niet gecontroleerd; twijfelt u of iemand namens de kerk spreekt, vraag het dan na.</p>
<ul class="beheer-tellers">
  ${STATUSSEN.map(([s, l]) => `<li class="beheer-status beheer-status--${s}">${esc(l)}: <strong>${tel[s]}</strong></li>`).join('\n  ')}
</ul>
<p><a class="pijllink" href="/beheer/reacties.csv">Download alle reacties (CSV)</a></p>
<ol class="beheer-kerken">
${rijen.filter((r) => r.laatste).map((r) => `<li class="beheer-kerk" id="kerk-${esc(r.kerk.id)}">
  <div class="beheer-kerk-kop">
    <h2 class="kop-4">${esc(r.kerk.naam)} <span class="klein">${esc(r.kerk.plaats)}</span></h2>
    <span class="beheer-status beheer-status--${r.status}">${esc(label[r.status])}</span>
  </div>
  ${r.laatste ? reactieBlok(r.laatste) : '<p class="klein">Nog geen reactie ontvangen.</p>'}
  ${r.eerder.length ? `<details class="beheer-eerder"><summary>Eerdere reacties (${r.eerder.length})</summary>${r.eerder.map((x) => reactieBlok(x)).join('')}</details>` : ''}
  <p class="klein"><a href="/kerken/${esc(r.kerk.id)}/">Kerkpagina</a> · <a href="/meedoen/${esc(r.kerk.id)}/">Reactielink van deze kerk</a></p>
</li>`).join('\n')}
</ol>
${tel.geen ? `<section class="beheer-kerk" aria-labelledby="geen-kop">
  <h2 class="kop-4" id="geen-kop">Nog geen reactie (${tel.geen})</h2>
  <ul class="beheer-geen">
    ${rijen.filter((r) => !r.laatste).map((r) => `<li>${esc(r.kerk.naam)} <span class="klein">· <a href="/meedoen/${esc(r.kerk.id)}/">reactielink</a></span></li>`).join('\n    ')}
  </ul>
</section>` : ''}
${tests.length ? `<details class="beheer-eerder"><summary>Testreacties (${tests.length}, tellen niet mee)</summary>${tests.map((x) => `<p class="klein">${esc(kerken.find((k) => k.id === x.kerk)?.naam || x.kerk)}</p>${reactieBlok(x)}`).join('')}</details>` : ''}
`);
}

function csv(kerken, reacties) {
  const naam = Object.fromEntries(kerken.map((k) => [k.id, k.naam]));
  const cel = (v) => `"${String(v ?? '').replace(/"/g, '""').replace(/^([=+\-@])/, "'$1")}"`;
  const kop = ['ontvangen', 'kerk', 'vermelding', 'betrokkenheid', 'naam', 'functie', 'email', 'opmerking', 'verwerkt', 'test'];
  const regels = reacties.map((r) => [r.ontvangen, naam[r.kerk] || r.kerk, VERMELDING[r.vermelding]?.label || r.vermelding, r.betrokkenheid.map((b) => BETROKKENHEID[b] || b).join('; '), r.naam, r.functie, r.email, r.opmerking, r.verwerkt || '', r.test ? 'ja' : ''].map(cel).join(';'));
  return `﻿${[kop.map(cel).join(';'), ...regels].join('\r\n')}\r\n`;
}

async function leesVelden(request) {
  try {
    const fd = await request.formData();
    return Object.fromEntries([...fd.entries()].map(([k, v]) => [k, typeof v === 'string' ? v.slice(0, 500) : '']));
  } catch {
    return {};
  }
}

// deps: { kerken, instellingen, verbind?, nu? }
export async function behandelBeheer(request, env, deps) {
  const { kerken, instellingen, verbind, nu = Date.now() } = deps;
  const url = new URL(request.url);
  const pad = url.pathname.replace(/\/+$/, '/') ;
  const opslag = opslagVan(env);
  if (!opslag) return pagina('Niet beschikbaar', '<h1 class="kop-2">Beheer is niet beschikbaar</h1><p>De opslag is niet ingesteld.</p>', { status: 503 });
  const config = mailConfig(env, instellingen);

  if (request.method === 'POST') {
    const origin = request.headers.get('Origin');
    if (!origin || origin !== url.origin) return pagina('Niet toegestaan', '<h1 class="kop-2">Niet toegestaan</h1>', { status: 403 });
  } else if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Methode niet toegestaan', { status: 405, headers: { ...KOP, Allow: 'GET, POST' } });
  }

  // ---------- inloggen ----------
  if (pad === '/beheer/inloggen' || pad === '/beheer/inloggen/') {
    if (request.method === 'GET') {
      const code = (url.searchParams.get('code') || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60);
      if (!code) return terug('/beheer/');
      return pagina('Inloggen', `
<h1 class="kop-2">Inloggen</h1>
<p>Klik op de knop om het overzicht te openen.</p>
<form method="post" action="/beheer/sessie"><input type="hidden" name="code" value="${esc(code)}"><p><button class="knop knop--vol" type="submit">Open het overzicht</button></p></form>`);
    }
    const velden = await leesVelden(request);
    const email = String(velden.email || '').trim().toLowerCase();
    const ip = await sha256(`ip:${request.headers.get('CF-Connecting-IP') || 'onbekend'}`);
    const algemeen = 'Als dit adres toegang heeft, is er nu een inloglink naartoe gestuurd. Kijk ook in de map met ongewenste mail.';
    if (!(await opslag.tel(`login-ip:${ip}`, 3_600_000, 6, nu))) return inlogScherm({ melding: 'Te veel pogingen. Probeer het over een uur opnieuw.', mailIngesteld: !!config.wachtwoord });
    if (beheerders(env, instellingen).includes(email) && (await opslag.tel(`login-adres:${await sha256(email)}`, 3_600_000, 5, nu))) {
      const code = willekeurig();
      await opslag.bewaarInlogcode(await sha256(`code:${code}`), email, nu + CODE_MINUTEN * 60_000);
      const m = mailInloglink({ link: `${url.origin}/beheer/inloggen?code=${code}`, minuten: CODE_MINUTEN });
      try {
        await verstuur(config, { aan: email, onderwerp: m.onderwerp, tekst: m.tekst, id: `inlog-${crypto.randomUUID()}` }, { verbind, nu: new Date(nu) });
      } catch (e) {
        console.error('beheer: inloglink niet verstuurd', e.message);
      }
    }
    return inlogScherm({ melding: algemeen, mailIngesteld: !!config.wachtwoord });
  }

  if (pad === '/beheer/sessie' || pad === '/beheer/sessie/') {
    if (request.method !== 'POST') return terug('/beheer/');
    const velden = await leesVelden(request);
    const code = String(velden.code || '').replace(/[^A-Za-z0-9_-]/g, '');
    const email = code ? await opslag.gebruikInlogcode(await sha256(`code:${code}`), nu) : null;
    if (!email || !beheerders(env, instellingen).includes(email)) {
      return inlogScherm({ melding: 'Deze inloglink is verlopen of al gebruikt. Vraag hieronder een nieuwe aan.', mailIngesteld: !!config.wachtwoord });
    }
    const sessie = willekeurig();
    await opslag.bewaarSessie(await sha256(`sessie:${sessie}`), email, nu + SESSIE_UREN * 3_600_000);
    return new Response(null, {
      status: 303,
      headers: { ...KOP, Location: '/beheer/', 'Set-Cookie': `${COOKIE}=${sessie}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=${SESSIE_UREN * 3600}` }
    });
  }

  // ---------- alles hieronder alleen met een geldige sessie ----------
  const email = await huidigeSessie(request, opslag, nu);
  if (!email || !beheerders(env, instellingen).includes(email)) {
    if (pad === '/beheer/') return inlogScherm({ mailIngesteld: !!config.wachtwoord });
    return terug('/beheer/');
  }

  if (pad === '/beheer/uitloggen' || pad === '/beheer/uitloggen/') {
    const waarde = cookieWaarde(request);
    if (waarde) await opslag.beeindigSessie(await sha256(`sessie:${waarde}`));
    return new Response(null, { status: 303, headers: { ...KOP, Location: '/beheer/', 'Set-Cookie': `${COOKIE}=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0` } });
  }

  if (pad === '/beheer/reactie' || pad === '/beheer/reactie/') {
    if (request.method !== 'POST') return terug('/beheer/');
    const velden = await leesVelden(request);
    const id = String(velden.id || '').replace(/[^a-f0-9-]/g, '');
    if (id && velden.actie === 'verwerkt') await opslag.markeer(id, true, nu);
    else if (id && velden.actie === 'onverwerkt') await opslag.markeer(id, false, nu);
    else if (id && velden.actie === 'verwijder') await opslag.verwijder(id);
    return terug('/beheer/');
  }

  if (pad === '/beheer/reacties.csv') {
    const lijst = await opslag.lijst();
    const datum = new Date(nu).toISOString().slice(0, 10);
    return new Response(csv(kerken, lijst), {
      headers: { ...KOP, 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="reacties-kerken-${datum}.csv"` }
    });
  }

  if (pad === '/beheer/') return overzicht(kerken, await opslag.lijst(), email);
  return terug('/beheer/');
}
