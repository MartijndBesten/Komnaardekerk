// Opslag van de reacties, inlogcodes, sessies en misbruiktellers in één Durable Object met SQLite
// (Workers Free-plan, geen extra resource of kosten; zie worker/bundel.js → class Reacties).
// Deze klasse bevat alleen de logica en krijgt een `sql`-object met dezelfde vorm als ctx.storage.sql
// (exec(query, ...params) → { toArray() }). Lokaal en in tests: scripts/sqlite-shim.mjs (node:sqlite).

const DAG = 86_400_000;
export const BEWAARTERMIJN_DAGEN = 730; // reacties worden na twee jaar automatisch verwijderd (privacyverklaring)

export class ReactieOpslag {
  constructor(sql) {
    this.sql = sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS reacties (
      id TEXT PRIMARY KEY, ontvangen TEXT NOT NULL, kerk TEXT NOT NULL, naam TEXT NOT NULL, email TEXT NOT NULL,
      functie TEXT NOT NULL DEFAULT '', vermelding TEXT NOT NULL, betrokkenheid TEXT NOT NULL DEFAULT '',
      opmerking TEXT NOT NULL DEFAULT '', vingerafdruk TEXT NOT NULL, test INTEGER NOT NULL DEFAULT 0,
      mail_initiatief TEXT NOT NULL DEFAULT 'wacht', mail_bevestiging TEXT NOT NULL DEFAULT 'wacht', verwerkt TEXT)`);
    this.sql.exec('CREATE INDEX IF NOT EXISTS reacties_kerk ON reacties (kerk, ontvangen)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS tellers (sleutel TEXT PRIMARY KEY, start INTEGER NOT NULL, aantal INTEGER NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS inlogcodes (hash TEXT PRIMARY KEY, email TEXT NOT NULL, verloopt INTEGER NOT NULL, gebruikt INTEGER NOT NULL DEFAULT 0)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS sessies (hash TEXT PRIMARY KEY, email TEXT NOT NULL, verloopt INTEGER NOT NULL)');
  }

  rijen(query, ...params) {
    return this.sql.exec(query, ...params).toArray();
  }

  opruimen(nu) {
    this.sql.exec('DELETE FROM inlogcodes WHERE verloopt < ?', nu - DAG);
    this.sql.exec('DELETE FROM sessies WHERE verloopt < ?', nu);
    this.sql.exec('DELETE FROM tellers WHERE start < ?', nu - 2 * DAG);
    this.sql.exec('DELETE FROM reacties WHERE ontvangen < ?', new Date(nu - BEWAARTERMIJN_DAGEN * DAG).toISOString());
  }

  // Vaste-vensterteller. Geeft false als de limiet in dit venster al bereikt is.
  tel(sleutel, vensterMs, max, nu = Date.now()) {
    const r = this.rijen('SELECT start, aantal FROM tellers WHERE sleutel = ?', sleutel)[0];
    if (!r || nu - r.start >= vensterMs) {
      this.sql.exec('INSERT OR REPLACE INTO tellers (sleutel, start, aantal) VALUES (?, ?, 1)', sleutel, nu);
      return true;
    }
    if (r.aantal >= max) return false;
    this.sql.exec('UPDATE tellers SET aantal = aantal + 1 WHERE sleutel = ?', sleutel);
    return true;
  }

  // Bewaart een reactie, tenzij dezelfde reactie (vingerafdruk) de afgelopen 24 uur al binnenkwam.
  bewaar(r, nu = Date.now()) {
    this.opruimen(nu);
    const sinds = new Date(nu - DAG).toISOString();
    const eerder = this.rijen('SELECT id, ontvangen FROM reacties WHERE vingerafdruk = ? AND ontvangen >= ? LIMIT 1', r.vingerafdruk, sinds)[0];
    if (eerder) return { dubbel: true, id: eerder.id, ontvangen: eerder.ontvangen };
    const ontvangen = new Date(nu).toISOString();
    this.sql.exec(
      'INSERT INTO reacties (id, ontvangen, kerk, naam, email, functie, vermelding, betrokkenheid, opmerking, vingerafdruk, test) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      r.id, ontvangen, r.kerk, r.naam, r.email, r.functie || '', r.vermelding, (r.betrokkenheid || []).join(','), r.opmerking || '', r.vingerafdruk, r.test ? 1 : 0
    );
    return { dubbel: false, id: r.id, ontvangen };
  }

  zetMail(id, soort, status) {
    const kolom = soort === 'bevestiging' ? 'mail_bevestiging' : 'mail_initiatief';
    this.sql.exec(`UPDATE reacties SET ${kolom} = ? WHERE id = ?`, String(status).slice(0, 200), id);
  }

  lijst() {
    return this.rijen('SELECT * FROM reacties ORDER BY ontvangen DESC').map((r) => ({
      ...r,
      test: !!r.test,
      betrokkenheid: r.betrokkenheid ? r.betrokkenheid.split(',') : []
    }));
  }

  markeer(id, verwerkt, nu = Date.now()) {
    this.sql.exec('UPDATE reacties SET verwerkt = ? WHERE id = ?', verwerkt ? new Date(nu).toISOString() : null, id);
  }

  verwijder(id) {
    this.sql.exec('DELETE FROM reacties WHERE id = ?', id);
  }

  // ---------- inloggen (alleen hashes van codes en sessies worden bewaard) ----------
  bewaarInlogcode(hash, email, verloopt) {
    this.sql.exec('INSERT OR REPLACE INTO inlogcodes (hash, email, verloopt, gebruikt) VALUES (?, ?, ?, 0)', hash, email, verloopt);
  }

  // Eenmalig: geeft het e-mailadres terug en markeert de code als gebruikt.
  gebruikInlogcode(hash, nu = Date.now()) {
    const r = this.rijen('SELECT email, verloopt, gebruikt FROM inlogcodes WHERE hash = ?', hash)[0];
    if (!r || r.gebruikt || r.verloopt < nu) return null;
    this.sql.exec('UPDATE inlogcodes SET gebruikt = 1 WHERE hash = ?', hash);
    return r.email;
  }

  bewaarSessie(hash, email, verloopt) {
    this.sql.exec('INSERT OR REPLACE INTO sessies (hash, email, verloopt) VALUES (?, ?, ?)', hash, email, verloopt);
  }

  sessie(hash, nu = Date.now()) {
    const r = this.rijen('SELECT email, verloopt FROM sessies WHERE hash = ?', hash)[0];
    return r && r.verloopt >= nu ? r.email : null;
  }

  beeindigSessie(hash) {
    this.sql.exec('DELETE FROM sessies WHERE hash = ?', hash);
  }
}
