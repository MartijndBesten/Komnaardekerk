// Reacties van kerken op hun vermelding (/meedoen/): keuzes, validatie en mailteksten.
// Pure logica zonder opslag of netwerk; getest met node --test (test/reacties.test.mjs).
// Opdracht Martijn 1-12-2026: kerken laten hun gegevens controleren, geven aan of ze akkoord zijn met hun
// vermelding en of ze verder betrokken willen zijn. Niets wordt automatisch op de site verwerkt.

export const VERMELDING = {
  akkoord: { label: 'Ja, akkoord', status: 'Akkoord' },
  aanpassingen: { label: 'Ja, met enkele aanpassingen', status: 'Aanpassingen gewenst' },
  overleg: { label: 'We willen graag eerst overleggen', status: 'Overleg gewenst' },
  niet: { label: 'We willen voorlopig niet vermeld worden', status: 'Geen deelname' }
};

export const BETROKKENHEID = {
  website: 'Meedenken over de website',
  activiteiten: 'Gezamenlijke missionaire activiteiten',
  opdehoogte: 'Op de hoogte blijven'
};

export const MAX = { naam: 80, email: 120, functie: 80, opmerking: 2000, kerk: 60 };

// Testreacties (acceptatietest en controle na uitrol): alleen adressen op een .invalid-domein (RFC 2606).
// Ze tellen niet mee in het overzicht per kerk en krijgen geen bevestigingsmail.
export const isTestAdres = (email) => /@([a-z0-9-]+\.)*invalid$/i.test(email || '');

function schoon(v, max) {
  return String(v ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);
}
const eenRegel = (v, max) => schoon(String(v ?? '').replace(/[\r\n]+/g, ' '), max);

const EMAIL = /^[^\s@<>"(),;:]+@[^\s@<>"(),;:]+\.[^\s@<>"(),;:]{2,}$/;

// invoer: object uit FormData; meerdere 'betrokkenheid'-waarden als array.
export function valideer(invoer, { kerkIds = [], nu = Date.now() } = {}) {
  const fouten = {};
  // Honeypot en minimale invultijd (alleen als JavaScript het tijdveld vulde): stille weigering.
  if (schoon(invoer.website, 200)) return { ok: false, bot: true, fouten };
  if (invoer.t) {
    const t = Number(invoer.t);
    if (!Number.isFinite(t) || nu - t < 2500 || nu - t > 1000 * 60 * 60 * 24 * 7) return { ok: false, bot: true, fouten };
  }

  const kerk = schoon(invoer.kerk, MAX.kerk);
  const naam = eenRegel(invoer.naam, MAX.naam);
  const email = eenRegel(invoer.email, MAX.email).replace(/\s/g, '').toLowerCase();
  const functie = eenRegel(invoer.functie, MAX.functie);
  const vermelding = schoon(invoer.vermelding, 20);
  const ruweBetrokkenheid = Array.isArray(invoer.betrokkenheid) ? invoer.betrokkenheid : invoer.betrokkenheid ? [invoer.betrokkenheid] : [];
  const betrokkenheid = [...new Set(ruweBetrokkenheid.map((b) => schoon(b, 20)))].filter((b) => BETROKKENHEID[b]);
  const opmerking = schoon(String(invoer.opmerking ?? '').replace(/\r\n?/g, '\n'), MAX.opmerking);

  if (!kerkIds.includes(kerk)) fouten.kerk = 'Kies uw kerk.';
  if (!naam) fouten.naam = 'Vul uw naam in.';
  if (!email) fouten.email = 'Vul uw e-mailadres in.';
  else if (!EMAIL.test(email)) fouten.email = 'Dit e-mailadres lijkt niet te kloppen.';
  if (!VERMELDING[vermelding]) fouten.vermelding = 'Kies of u akkoord bent met de vermelding.';
  if (vermelding === 'aanpassingen' && !opmerking) fouten.opmerking = 'Schrijf kort welke aanpassingen u wilt.';
  if (ruweBetrokkenheid.length > Object.keys(BETROKKENHEID).length) fouten.betrokkenheid = 'Onbekende keuze.';

  if (Object.keys(fouten).length) return { ok: false, bot: false, fouten };
  return { ok: true, gegevens: { kerk, naam, email, functie, vermelding, betrokkenheid, opmerking, test: isTestAdres(email) } };
}

// Zelfde kerk, adres en inhoud = dezelfde reactie (dubbel verzonden of twee keer op de knop gedrukt).
export async function vingerafdruk(g) {
  const tekst = [g.kerk, g.email, g.vermelding, [...g.betrokkenheid].sort().join(','), g.opmerking.replace(/\s+/g, ' ').trim().toLowerCase()].join('|');
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(tekst));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const DATUM_NL = new Intl.DateTimeFormat('nl-NL', { timeZone: 'Europe/Amsterdam', dateStyle: 'long', timeStyle: 'short' });
export const datumNl = (iso) => DATUM_NL.format(new Date(iso));

// Melding aan het initiatief (denckh@komnaardekerk.nu). Antwoorden gaan via Reply-To naar de inzender.
export function mailAanInitiatief({ g, kerkNaam, ontvangen, id, beheerUrl, dubbelVan = null }) {
  const onderwerp = `${g.test ? '[TEST] ' : ''}Reactie ${kerkNaam}: ${VERMELDING[g.vermelding].label}`;
  const tekst = [
    `Nieuwe reactie via komnaardekerk.nu/meedoen${g.test ? ' (TESTREACTIE: telt niet mee in het overzicht)' : ''}`,
    '',
    `Kerk:            ${kerkNaam}`,
    `Vermelding:      ${VERMELDING[g.vermelding].label}`,
    `Betrokkenheid:   ${g.betrokkenheid.length ? g.betrokkenheid.map((b) => BETROKKENHEID[b]).join('; ') : '-'}`,
    '',
    `Naam:            ${g.naam}`,
    `Functie:         ${g.functie || '-'}`,
    `E-mail:          ${g.email}`,
    `Ontvangen:       ${datumNl(ontvangen)}`,
    '',
    'Opmerkingen, correcties en aanvullingen:',
    g.opmerking || '-',
    '',
    '--',
    'Wijzigingen worden niet automatisch op de site verwerkt: beoordeel ze eerst.',
    'De inzender is niet gecontroleerd. Twijfel je of iemand namens de kerk spreekt? Vraag het na.',
    `Overzicht per kerk: ${beheerUrl}`,
    `Reactie-ID: ${id}`
  ].join('\n');
  return { onderwerp, tekst, replyTo: g.email };
}

// Ontvangstbevestiging aan de inzender. Bewust zonder vrije tekst van de inzender (naam, opmerking):
// zo kan het formulier niet worden misbruikt om andermans adres teksten te sturen.
export function mailBevestiging({ g, kerkNaam, ontvangen, mailAan }) {
  const onderwerp = `Ontvangen: uw reactie voor ${kerkNaam}`;
  const tekst = [
    'Goedendag,',
    '',
    `Hartelijk dank voor uw reactie namens ${kerkNaam} op komnaardekerk.nu. We hebben deze goed ontvangen.`,
    '',
    `Uw keuze:        ${VERMELDING[g.vermelding].label}`,
    `Betrokkenheid:   ${g.betrokkenheid.length ? g.betrokkenheid.map((b) => BETROKKENHEID[b]).join('; ') : 'geen keuze'}`,
    `Opmerking:       ${g.opmerking ? 'ontvangen' : 'geen'}`,
    `Ontvangen op:    ${datumNl(ontvangen)}`,
    '',
    'Wat gebeurt er nu? Iemand van het initiatief leest uw reactie. Correcties en aanvullingen',
    'worden pas na controle op de website verwerkt. Heeft u om overleg gevraagd, dan nemen we',
    'contact met u op.',
    '',
    'Instemmen met de vermelding betekent niet dat uw kerk zich verbindt aan financiële bijdragen',
    'of aan toekomstige activiteiten.',
    '',
    `Vragen of iets aanvullen? Beantwoord deze mail, of schrijf naar ${mailAan}.`,
    '',
    'Hartelijke groet,',
    'Kom naar de kerk.',
    'https://komnaardekerk.nu',
    '',
    '--',
    'U ontvangt deze mail omdat dit adres is ingevuld op komnaardekerk.nu/meedoen.',
    'Heeft u dat niet zelf gedaan? Dan kunt u deze mail negeren.'
  ].join('\n');
  return { onderwerp, tekst };
}

export function mailInloglink({ link, minuten }) {
  return {
    onderwerp: 'Inloglink beheer Kom naar de kerk.',
    tekst: [
      'Hiermee opent u het overzicht van de reacties van de kerken:',
      '',
      link,
      '',
      `De link werkt één keer en is ${minuten} minuten geldig.`,
      'Heeft u niet om deze link gevraagd? Dan kunt u deze mail negeren.'
    ].join('\n')
  };
}
