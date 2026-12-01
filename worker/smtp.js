// Mail versturen via SMTP van de eigen mailbox op komnaardekerk.nu (Theory7), vanuit de Worker.
// Overgenomen uit Kerckh. (src/mail/smtp.ts, daar sinds okt. 2026 in productie met een Cloud86-mailbox):
// TLS op poort 465 via cloudflare:sockets, AUTH PLAIN, één bericht per verbinding.
// Afzender is altijd de mailbox zelf, zodat SPF en DKIM van komnaardekerk.nu kloppen.
// Het wachtwoord is een Cloudflare Secret (SMTP_WACHTWOORD) en staat nooit in Git.
//
// Zekerheid: een fout vóór het afsluiten van het bericht = niet verstuurd (een volgende host proberen mag).
// Een fout daarna = onzeker: niet opnieuw proberen, zodat er nooit dubbel wordt verstuurd.

const enc = new TextEncoder();
const TIMEOUT_MS = 20_000;

export class MailFout extends Error {
  constructor(bericht, onzeker = false) {
    super(bericht);
    this.onzeker = onzeker;
  }
}

function b64(tekst) {
  const bytes = enc.encode(tekst);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
const regels76 = (s) => s.replace(/.{1,76}/g, '$&\r\n');

// RFC 2047 voor kopregels met niet-ASCII-tekens, in stukken van hooguit 45 bytes.
export function kopWoord(s) {
  const tekst = String(s).replace(/[\r\n]+/g, ' ');
  if (/^[\x20-\x7e]*$/.test(tekst)) return tekst;
  const woorden = [];
  let stuk = '';
  for (const ch of tekst) {
    if (enc.encode(stuk + ch).length > 45) {
      woorden.push(`=?UTF-8?B?${b64(stuk)}?=`);
      stuk = '';
    }
    stuk += ch;
  }
  if (stuk) woorden.push(`=?UTF-8?B?${b64(stuk)}?=`);
  return woorden.join('\r\n ');
}

const ADRES = /^[^@\s<>"\r\n,;]+@[^@\s<>"\r\n,;]+$/;

function rfc5322(d) {
  const dagen = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const maanden = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const p = (n) => String(n).padStart(2, '0');
  return `${dagen[d.getUTCDay()]}, ${p(d.getUTCDate())} ${maanden[d.getUTCMonth()]} ${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())} +0000`;
}

// Platte-tekstbericht (MIME, UTF-8, base64). Regels altijd CRLF.
export function bouwBericht({ van, vanNaam = 'Kom naar de kerk.', aan, replyTo, onderwerp, tekst, id, datum = new Date() }) {
  const domein = van.split('@')[1];
  const kop = [
    `From: ${kopWoord(vanNaam)} <${van}>`,
    `To: <${aan}>`,
    replyTo ? `Reply-To: <${replyTo}>` : null,
    `Subject: ${kopWoord(onderwerp)}`,
    `Date: ${rfc5322(datum)}`,
    `Message-ID: <${String(id).replace(/[^\w.-]/g, '.').slice(0, 100)}@${domein}>`,
    'MIME-Version: 1.0',
    'Auto-Submitted: auto-generated',
    'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: base64'
  ].filter(Boolean);
  return `${kop.join('\r\n')}\r\n\r\n${regels76(b64(tekst.replace(/\r?\n/g, '\r\n')))}`;
}

// Leest SMTP-antwoorden, ook meerregelig ("250-..." tot "250 ...").
class Lezer {
  constructor(reader) {
    this.reader = reader;
    this.buf = '';
    this.dec = new TextDecoder();
  }
  async antwoord() {
    const regels = [];
    for (;;) {
      const nl = this.buf.indexOf('\n');
      if (nl >= 0) {
        const regel = this.buf.slice(0, nl).replace(/\r$/, '');
        this.buf = this.buf.slice(nl + 1);
        regels.push(regel);
        if (/^\d{3}( |$)/.test(regel)) return { code: Number(regel.slice(0, 3)), tekst: regels.join(' | ') };
        if (!/^\d{3}-/.test(regel)) throw new Error(`onverwacht antwoord: ${regel.slice(0, 80)}`);
        continue;
      }
      const { done, value } = await this.reader.read();
      if (done) throw new Error('de mailserver verbrak de verbinding');
      this.buf += this.dec.decode(value, { stream: true });
    }
  }
}

async function verstuurVia(host, config, bericht, verbind) {
  let socket;
  let afgesloten = false;
  const werk = (async () => {
    socket = await verbind({ host, port: config.poort });
    const lezer = new Lezer(socket.readable.getReader());
    const schrijver = socket.writable.getWriter();
    const stuur = (regel) => schrijver.write(enc.encode(regel));
    const verwacht = async (ok, stap) => {
      const r = await lezer.antwoord();
      if (!ok.includes(r.code)) throw new MailFout(`mailserver weigerde (${stap}): ${r.tekst.slice(0, 160)}`, afgesloten);
    };
    await verwacht([220], 'begroeting');
    await stuur(`EHLO ${config.van.split('@')[1]}\r\n`);
    await verwacht([250], 'EHLO');
    await stuur(`AUTH PLAIN ${b64(`\0${config.gebruiker}\0${config.wachtwoord}`)}\r\n`);
    await verwacht([235], 'inloggen');
    await stuur(`MAIL FROM:<${config.van}>\r\n`);
    await verwacht([250], 'afzender');
    await stuur(`RCPT TO:<${bericht.aan}>\r\n`);
    await verwacht([250, 251], 'ontvanger');
    await stuur('DATA\r\n');
    await verwacht([354], 'bericht');
    afgesloten = true;
    const data = bericht.raw.replace(/\r\n\./g, '\r\n..').replace(/^\./, '..');
    await stuur(`${data}\r\n.\r\n`);
    await verwacht([250], 'bericht afsluiten');
    try {
      await stuur('QUIT\r\n');
    } catch {}
  })();
  const tijd = new Promise((_, nee) => setTimeout(() => nee(new Error('geen antwoord binnen 20 seconden')), TIMEOUT_MS));
  try {
    await Promise.race([werk, tijd]);
  } catch (e) {
    if (e instanceof MailFout) throw e;
    throw new MailFout(`SMTP ${host}: ${e.message}`, afgesloten);
  } finally {
    try {
      await socket?.close();
    } catch {}
  }
}

// config: { hosts: [...], poort, gebruiker, wachtwoord, van }
// mail: { aan, replyTo?, onderwerp, tekst, id }
export async function verstuur(config, mail, { verbind, nu = new Date() } = {}) {
  if (!verbind) throw new MailFout('geen mailverbinding beschikbaar');
  if (!config?.wachtwoord) throw new MailFout('mail niet ingesteld (SMTP_WACHTWOORD ontbreekt)');
  if (!ADRES.test(mail.aan)) throw new MailFout('ongeldig ontvangersadres');
  if (mail.replyTo && !ADRES.test(mail.replyTo)) throw new MailFout('ongeldig antwoordadres');
  const raw = bouwBericht({ van: config.van, aan: mail.aan, replyTo: mail.replyTo, onderwerp: mail.onderwerp, tekst: mail.tekst, id: mail.id, datum: nu });
  let laatste;
  for (const host of config.hosts) {
    try {
      await verstuurVia(host, config, { aan: mail.aan, raw }, verbind);
      return { via: host };
    } catch (e) {
      laatste = e;
      if (e.onzeker) throw e; // misschien al verstuurd: niet opnieuw
    }
  }
  throw laatste;
}
