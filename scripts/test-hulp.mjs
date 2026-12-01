// Hulpmiddelen voor lokale tests en de testserver: SQLite-opslag zoals in de Durable Object
// (node:sqlite met dezelfde exec-vorm als ctx.storage.sql) en een nep-mailserver die SMTP spreekt.
// Er gaat nooit echte mail weg.

import { DatabaseSync } from 'node:sqlite';
import { ReactieOpslag } from '../worker/opslag.js';

export function sqliteShim(db = new DatabaseSync(':memory:')) {
  return {
    exec(query, ...params) {
      const st = db.prepare(query);
      const leest = /^\s*(SELECT|WITH|PRAGMA)\b/i.test(query) || /\bRETURNING\b/i.test(query);
      const rijen = leest ? st.all(...params) : (st.run(...params), []);
      return { toArray: () => rijen, one: () => rijen[0] };
    }
  };
}

// env.REACTIES zoals de Durable Object-namespace: idFromName/get → de opslag zelf (methoden zijn async via RPC).
export function nepReactiesNamespace() {
  const opslag = new ReactieOpslag(sqliteShim());
  return { opslag, idFromName: () => 'reacties', get: () => opslag };
}

// Nep-SMTP: accepteert alles (of weigert bij `weiger`), bewaart berichten in `postvak`.
export function nepMailserver({ weiger = null } = {}) {
  const postvak = [];
  const verbonden = [];
  const verbind = async ({ host, port }) => {
    verbonden.push(`${host}:${port}`);
    if (weiger === 'verbinding') throw new Error('cannot connect');
    const enc = new TextEncoder();
    const dec = new TextDecoder();
    let ctrl;
    const readable = new ReadableStream({ start: (c) => { ctrl = c; ctrl.enqueue(enc.encode('220 nep ESMTP\r\n')); } });
    let modus = 'cmd';
    let buf = '';
    let huidig = { van: null, aan: [], data: '' };
    const zeg = (r) => ctrl.enqueue(enc.encode(r + '\r\n'));
    const writable = new WritableStream({
      write(chunk) {
        buf += dec.decode(chunk);
        for (;;) {
          if (modus === 'data') {
            const eind = buf.indexOf('\r\n.\r\n');
            if (eind < 0) return;
            huidig.data = buf.slice(0, eind);
            buf = buf.slice(eind + 5);
            postvak.push({ ...huidig, host });
            huidig = { van: null, aan: [], data: '' };
            modus = 'cmd';
            zeg('250 OK queued');
            continue;
          }
          const nl = buf.indexOf('\r\n');
          if (nl < 0) return;
          const regel = buf.slice(0, nl);
          buf = buf.slice(nl + 2);
          if (/^EHLO/i.test(regel)) zeg('250-nep\r\n250 AUTH PLAIN');
          else if (/^AUTH PLAIN/i.test(regel)) zeg(weiger === 'inloggen' ? '535 Authentication failed' : '235 OK');
          else if (/^MAIL FROM:<(.*)>/i.test(regel)) { huidig.van = regel.match(/<(.*)>/)[1]; zeg('250 OK'); }
          else if (/^RCPT TO:<(.*)>/i.test(regel)) { huidig.aan.push(regel.match(/<(.*)>/)[1]); zeg('250 OK'); }
          else if (/^DATA/i.test(regel)) { modus = 'data'; zeg('354 Go'); }
          else if (/^QUIT/i.test(regel)) { zeg('221 Bye'); }
          else zeg('500 ?');
        }
      }
    });
    return { readable, writable, close: async () => { try { ctrl.close(); } catch {} } };
  };
  return { postvak, verbonden, verbind };
}

// Leest het onderwerp en de tekst uit een opgeslagen bericht (base64, UTF-8).
export function leesBericht(raw) {
  const [kop, ...rest] = raw.split('\r\n\r\n');
  const onderwerpRuw = (kop.match(/^Subject: (.*(?:\r\n .*)*)/m) || [])[1] || '';
  const onderwerp = onderwerpRuw.split('\r\n ').map((w) => { const m = w.match(/^=\?UTF-8\?B\?(.*)\?=$/); return m ? Buffer.from(m[1], 'base64').toString('utf8') : w; }).join('');
  const tekst = Buffer.from(rest.join('\r\n\r\n').replace(/\s+/g, ''), 'base64').toString('utf8');
  return { kop, onderwerp, tekst };
}
