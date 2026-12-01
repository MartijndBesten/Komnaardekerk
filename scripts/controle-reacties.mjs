#!/usr/bin/env node
// Controle na uitrol van het reactieformulier voor kerken (alleen lezen, plus één testreactie op verzoek).
//
//   node scripts/controle-reacties.mjs https://komnaardekerk.nu            pagina's, noindex, /versie.json
//   node scripts/controle-reacties.mjs https://komnaardekerk.nu --testmail  ook één testreactie versturen
//
// De testreactie gebruikt een adres op .invalid: telt niet mee in het overzicht, krijgt geen bevestiging,
// en komt bij denckh@komnaardekerk.nu binnen met [TEST] in het onderwerp. Het antwoord toont of de mailserver
// het bericht aannam. Verwijder testreacties daarna in /beheer/ (sectie 'Testreacties').

const basis = (process.argv[2] || 'https://komnaardekerk.nu').replace(/\/$/, '');
const testmail = process.argv.includes('--testmail');
let fout = 0;
const ok = (waar, tekst) => {
  console.log(`${waar ? '✓' : '✗'} ${tekst}`);
  if (!waar) fout++;
};

const versie = await (await fetch(`${basis}/versie.json`)).json();
ok(versie.reacties?.formulier === true, `formulier actief (versie ${versie.commit})`);
ok(versie.reacties?.mailIngesteld === true, 'mail ingesteld (Secret SMTP_WACHTWOORD)');
for (const pad of ['/meedoen/', '/meedoen/sionkerk/', '/meedoen/bedankt/']) {
  const r = await fetch(basis + pad);
  ok(r.status === 200 && /noindex/.test(r.headers.get('x-robots-tag') || ''), `${pad}: ${r.status}, noindex`);
}
const sitemap = await (await fetch(`${basis}/sitemap.xml`)).text();
ok(!/meedoen/.test(sitemap), 'meedoen staat niet in de sitemap');
const beheer = await fetch(`${basis}/beheer/`);
const beheerHtml = await beheer.text();
ok(beheer.status === 200 && /Stuur mij een inloglink/.test(beheerHtml) && !/@(?!komnaardekerk)[\w.-]+\.\w+/.test(beheerHtml.replace(/denckh@komnaardekerk\.nu/g, '')), '/beheer/ toont zonder inloggen alleen het inlogscherm');

if (testmail) {
  const body = new URLSearchParams({ kerk: 'sionkerk', naam: 'Controle na uitrol', email: 'controle@komnaardekerk.example.invalid', vermelding: 'akkoord', opmerking: `Automatische controle ${new Date().toISOString()}` });
  const r = await fetch(`${basis}/api/reactie`, { method: 'POST', headers: { Accept: 'application/json', Origin: basis, 'Content-Type': 'application/x-www-form-urlencoded' }, body });
  const a = await r.json();
  console.log('  antwoord:', JSON.stringify(a));
  ok(a.ok && a.test, 'testreactie opgeslagen');
  ok(/^verzonden/.test(a.mail?.initiatief || ''), `mail aan het initiatief: ${a.mail?.initiatief || a.melding}`);
}
process.exit(fout ? 1 : 0);
