// POST /api/reactie: reactie van een kerk op haar vermelding (formulier op /meedoen/).
// Volgorde: controleren → misbruikrem → opslaan (bron van waarheid) → mail aan het initiatief en
// ontvangstbevestiging aan de inzender. Mislukt de mail, dan blijft de reactie bewaard en zichtbaar in /beheer/.

import { valideer, vingerafdruk, mailAanInitiatief, mailBevestiging } from './reacties.js';
import { verstuur } from './smtp.js';

const KOP = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Robots-Tag': 'noindex'
};

export const PADEN = { bedankt: '/meedoen/bedankt/', mislukt: '/meedoen/niet-gelukt/' };

export function mailConfig(env, instellingen) {
  return {
    hosts: (env.SMTP_HOSTS || instellingen.smtpHosts.join(',')).split(',').map((h) => h.trim()).filter(Boolean),
    poort: Number(env.SMTP_POORT || instellingen.smtpPoort || 465),
    gebruiker: env.SMTP_GEBRUIKER || instellingen.afzender,
    wachtwoord: env.SMTP_WACHTWOORD || '',
    van: instellingen.afzender
  };
}

export function opslagVan(env) {
  if (!env.REACTIES) return null;
  return env.REACTIES.get(env.REACTIES.idFromName('reacties'));
}

export async function sha256(tekst) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(tekst));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function antwoord(request, status, body, naar) {
  if ((request.headers.get('Accept') || '').includes('application/json')) {
    return new Response(JSON.stringify(body), { status, headers: { ...KOP, 'Content-Type': 'application/json; charset=utf-8' } });
  }
  // Zonder JavaScript: naar een gewone pagina (bij de bedankpagina met de kerk erbij).
  return new Response(null, { status: 303, headers: { ...KOP, Location: naar } });
}

async function leesFormulier(request) {
  const type = request.headers.get('Content-Type') || '';
  if (!type.includes('application/x-www-form-urlencoded') && !type.includes('multipart/form-data')) throw new Error('type');
  const fd = await request.formData();
  const uit = {};
  for (const [k, v] of fd.entries()) {
    const w = typeof v === 'string' ? v : '';
    if (k === 'betrokkenheid') (uit.betrokkenheid ||= []).push(w);
    else uit[k] = w;
  }
  return uit;
}

// deps: { kerken, instellingen, verbind?, nu?, wacht? (ctx.waitUntil) }
export async function verwerkReactie(request, env, deps) {
  const { kerken, instellingen, verbind, nu = Date.now(), wacht = null } = deps;
  const url = new URL(request.url);
  if (request.method !== 'POST') return new Response('Methode niet toegestaan', { status: 405, headers: { ...KOP, Allow: 'POST' } });
  const opslag = opslagVan(env);
  if (instellingen.status !== 'aan' || !opslag) {
    return antwoord(request, 503, { ok: false, melding: 'Het formulier is op dit moment niet beschikbaar.' }, PADEN.mislukt);
  }
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin) return antwoord(request, 403, { ok: false, melding: 'Niet toegestaan.' }, PADEN.mislukt);
  if (Number(request.headers.get('Content-Length') || 0) > 16_384) return antwoord(request, 413, { ok: false, melding: 'Uw bericht is te lang.' }, PADEN.mislukt);

  let invoer;
  try {
    invoer = await leesFormulier(request);
  } catch {
    return antwoord(request, 400, { ok: false, melding: 'Onbekend formaat.' }, PADEN.mislukt);
  }
  const uitslag = valideer(invoer, { kerkIds: kerken.map((k) => k.id), nu });
  if (uitslag.bot) return antwoord(request, 200, { ok: true }, PADEN.bedankt); // stil weigeren
  if (!uitslag.ok) {
    return antwoord(request, 422, { ok: false, melding: Object.values(uitslag.fouten)[0], fouten: uitslag.fouten }, PADEN.mislukt);
  }
  const g = uitslag.gegevens;

  // Misbruikrem: per IP (gehasht, alleen kort bewaard) en voor het hele formulier.
  const ip = await sha256(`ip:${request.headers.get('CF-Connecting-IP') || 'onbekend'}`);
  const tellers = [
    [`ip10m:${ip}`, 10 * 60_000, 6],
    [`ipdag:${ip}`, 86_400_000, 25],
    ['totaal:dag', 86_400_000, 300]
  ];
  for (const [sleutel, venster, max] of tellers) {
    if (!(await opslag.tel(sleutel, venster, max, nu))) {
      return antwoord(request, 429, { ok: false, melding: 'Er kwamen even te veel reacties binnen. Probeer het over een kwartier nog eens.' }, PADEN.mislukt);
    }
  }

  const kerk = kerken.find((k) => k.id === g.kerk);
  const id = crypto.randomUUID();
  const bewaard = await opslag.bewaar({ ...g, id, vingerafdruk: await vingerafdruk(g) }, nu);
  const klaar = { ok: true, dubbel: bewaard.dubbel, kerk: kerk.naam, ontvangen: bewaard.ontvangen, test: g.test };
  const bedanktUrl = `${PADEN.bedankt}?kerk=${encodeURIComponent(kerk.id)}${bewaard.dubbel ? '&dubbel=1' : ''}`;
  if (bewaard.dubbel) return antwoord(request, 200, klaar, bedanktUrl);

  const config = mailConfig(env, instellingen);
  const mails = (async () => {
    const uit = {};
    const m = mailAanInitiatief({ g, kerkNaam: kerk.naam, ontvangen: bewaard.ontvangen, id, beheerUrl: `${url.origin}/beheer/` });
    try {
      const r = await verstuur(config, { aan: instellingen.mailAan, replyTo: g.email, onderwerp: m.onderwerp, tekst: m.tekst, id: `reactie-${id}` }, { verbind, nu: new Date(nu) });
      uit.initiatief = `verzonden ${new Date(nu).toISOString()} via ${r.via}`;
    } catch (e) {
      uit.initiatief = `mislukt: ${e.message}`;
      console.error('reactie: mail aan initiatief mislukt', id, e.message);
    }
    // Bevestiging: niet bij testadressen en hooguit drie per adres per dag.
    if (g.test) uit.bevestiging = 'niet verstuurd (testadres)';
    else if (!(await opslag.tel(`bevestiging:${await sha256(g.email)}`, 86_400_000, 3, nu))) uit.bevestiging = 'niet verstuurd (limiet per adres)';
    else {
      const b = mailBevestiging({ g, kerkNaam: kerk.naam, ontvangen: bewaard.ontvangen, mailAan: instellingen.mailAan });
      try {
        const r = await verstuur(config, { aan: g.email, onderwerp: b.onderwerp, tekst: b.tekst, id: `bevestiging-${id}` }, { verbind, nu: new Date(nu) });
        uit.bevestiging = `verzonden ${new Date(nu).toISOString()} via ${r.via}`;
      } catch (e) {
        uit.bevestiging = `mislukt: ${e.message}`;
        console.error('reactie: bevestiging mislukt', id, e.message);
      }
    }
    await opslag.zetMail(id, 'initiatief', uit.initiatief);
    await opslag.zetMail(id, 'bevestiging', uit.bevestiging);
    return uit;
  })();

  // Testreacties wachten op de mail, zodat de controle na uitrol de uitkomst ziet. Echte reacties niet.
  if (g.test || !wacht) {
    const uit = await mails;
    if (g.test) klaar.mail = uit;
  } else wacht(mails);
  return antwoord(request, 200, klaar, bedanktUrl);
}
