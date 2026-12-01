# Reactie- en bevestigingspagina voor de kerken (/meedoen/)

Opdracht Martijn, 1 december 2026. Aanleiding: Gerard benadert namens het gezamenlijke missionaire initiatief de kerken in Houten en krijgt weinig reactie. Hij wil een link kunnen doorsturen waarmee een kerk in een à twee minuten reageert.

## Wat er al was

- Een contactformulier voor **bezoekers** (`/samen-naar-de-kerk/`, `/api/contact`), dat sinds 30-11 uit staat (`site.contact.status: "uit"`, fail-closed). Dat is wat Gerard waarschijnlijk eerder zag; het is voor bezoekers, niet voor kerken.
- Een papieren veldenlijst ‘Gegevens en toestemming per kerk’ in `docs/KERKEN-UITNODIGEN.md` en de kerkvragen in `docs/FEEDBACK.md`. Nooit als webformulier gebouwd.
- Hergebruikt: de formulieropmaak, honeypot, tijdcontrole en Origin-controle van het contactformulier; de SMTP-verzending uit Kerckh. (`src/mail/smtp.ts`, daar in productie); de kerkgegevens uit `content/kerken.json`.

## Hoe het werkt

| Onderdeel | Waar |
|---|---|
| Algemene link | https://komnaardekerk.nu/meedoen/ (kerk kiezen) |
| Link per kerk | https://komnaardekerk.nu/meedoen/&lt;kerk&gt;/ (kerk vooraf gekozen, gegevens direct zichtbaar) |
| Vragen | kerk · akkoord met vermelding (4 keuzes) · opmerkingen/correcties (verplicht bij ‘met aanpassingen’) · vrijblijvende betrokkenheid (3 vinkjes) · naam, e-mail, functie (optioneel) |
| Verwerking | `POST /api/reactie` → `worker/meedoen.js` → opslag in de Durable Object `Reacties` (SQLite, Free-plan) → mail aan denckh@komnaardekerk.nu (Reply-To = inzender) en een ontvangstbevestiging aan de inzender |
| Beheer | https://komnaardekerk.nu/beheer/ — per kerk de status (nog geen reactie, akkoord, aanpassingen gewenst, overleg gewenst, geen deelname), datum, contactpersoon, opmerkingen, ‘markeer als verwerkt’, verwijderen, CSV-export |
| Instellingen | `content/site.json` → `reacties` |

**Inloggen in het beheer:** geen wachtwoord. Vul een beheeradres in, u krijgt een eenmalige link per mail (20 minuten geldig, één keer bruikbaar; eerst een knop zodat virusscanners in mailprogramma’s de link niet opgebruiken). Sessie 8 uur, cookie alleen voor het beheer. Beheeradressen: `reacties.beheerders` (nu alleen denckh@komnaardekerk.nu). Persoonlijke adressen (bijvoorbeeld van Gerard) niet in Git, maar als Cloudflare Secret `BEHEER_EXTRA` (kommagescheiden).

**Bewust zo gekozen**
- Opslag is de bron van waarheid; mail is de melding. Lukt de mail niet, dan staat de reactie toch in het beheer, met de foutmelding erbij.
- Niets wordt automatisch op de site verwerkt. Correcties beoordeelt een mens; daarna ‘markeer als verwerkt’.
- Geen openbare lijst: de pagina’s tonen geen status van andere kerken; `/meedoen/` staat niet in menu of sitemap en heeft altijd noindex.
- De bevestigingsmail bevat geen vrije tekst van de inzender (naam, opmerking). Zo kan niemand het formulier gebruiken om andermans adres een eigen tekst te sturen.
- Misbruikrem: honeypot, minimale invultijd, Origin-controle, per IP 6 per 10 minuten en 25 per dag, 300 per dag in totaal, bevestiging hooguit 3 per adres per dag. Dezelfde reactie binnen 24 uur wordt herkend en niet dubbel opgeslagen of gemaild.
- De inzender wordt niet geverifieerd (bewust geen account). Het beheer en de mail zeggen dat erbij: twijfel → navragen.
- Bewaartermijn: reacties worden na twee jaar automatisch verwijderd (privacyverklaring, `#reacties-kerken`).
- Testreacties: elk adres op `.invalid` (bijv. `controle@komnaardekerk.example.invalid`) telt niet mee, krijgt geen bevestiging en komt binnen met `[TEST]`.

## Eenmalig instellen (Martijn)

Mailverzending gebruikt de mailbox **denckh@komnaardekerk.nu** bij Theory7 (SMTP, poort 465, eerst `mail.komnaardekerk.nu`, daarna `web0100.theory7.net`). Het wachtwoord kan alleen de eigenaar invullen:

1. Controleer bij Theory7 dat denckh@komnaardekerk.nu een echte mailbox is (geen doorsturing) en noteer het wachtwoord (zie ook V-025, V-026).
2. Cloudflare-dashboard → Workers & Pages → `komnaardekerk-preview` → Settings → Variables and Secrets → Add → type **Secret**, naam `SMTP_WACHTWOORD`, waarde = dat wachtwoord → Deploy.
3. Optioneel: Secret `BEHEER_EXTRA` met het mailadres van Gerard, als hij het overzicht ook moet kunnen zien.

Secrets blijven bij elke uitrol staan (`keep_bindings` in `scripts/uitrol-preview.mjs`).

**Controle daarna:** `node scripts/controle-reacties.mjs https://komnaardekerk.nu --testmail` → verwacht ‘mail aan het initiatief: verzonden’; de testmail staat dan in denckh@ met `[TEST]` in het onderwerp. Verwijder de testreactie daarna in `/beheer/` (sectie ‘Testreacties’).

## Bericht voor Gerard om door te sturen

Stuur elke kerk bij voorkeur haar **eigen link** (kerk staat dan al klaar). De algemene link is voor doorsturen binnen een kerk of als een kerk ontbreekt.

> **Onderwerp:** Kom naar de kerk: klopt de vermelding van uw kerk?
>
> Beste [naam],
>
> Met een aantal christenen uit Houten werken we aan Kom naar de kerk.: een website die inwoners van Houten en de dorpen eromheen uitnodigt om kennis te maken met Jezus Christus, het christelijk geloof en de kerken hier. Met respect voor de verschillen tussen de kerken.
>
> Uw kerk staat al op de site, met gegevens van uw eigen website. Wilt u laten weten of dat zo goed is? Dat kan hier, in een à twee minuten, ook op uw telefoon. Een account of wachtwoord is niet nodig:
>
> [link van de kerk, zie de lijst hieronder]
>
> U kunt aangeven of u akkoord bent, iets wilt laten aanpassen, eerst wilt overleggen of liever (nog) niet vermeld wordt. Ook kunt u laten weten of u verder wilt meedenken. Instemmen met de vermelding betekent niet dat uw kerk zich verbindt aan financiële bijdragen of aan toekomstige activiteiten.
>
> Mocht u liever eerst even bellen of mailen, dan hoor ik dat graag.
>
> Hartelijke groet,
> Gerard
> namens Kom naar de kerk.

**Algemene link:** https://komnaardekerk.nu/meedoen/

**Link per kerk**

| Kerk | Plaats | Link |
|---|---|---|
| Sionkerk | Houten | https://komnaardekerk.nu/meedoen/sionkerk/ |
| Pleinkerk | Houten | https://komnaardekerk.nu/meedoen/pleinkerk/ |
| Opstandingskerk | Houten | https://komnaardekerk.nu/meedoen/opstandingskerk/ |
| De Lichtboog | Houten | https://komnaardekerk.nu/meedoen/de-lichtboog/ |
| Het Kruispunt | Houten | https://komnaardekerk.nu/meedoen/het-kruispunt/ |
| Eskol-kerk | Houten | https://komnaardekerk.nu/meedoen/eskol-kerk/ |
| Evangelie Gemeente Houten (EGH) | Houten | https://komnaardekerk.nu/meedoen/evangelie-gemeente-houten/ |
| O.L.V. ten Hemelopneming Houten | Houten | https://komnaardekerk.nu/meedoen/olv-houten/ |
| De Rivier Houten | Houten | https://komnaardekerk.nu/meedoen/de-rivier/ |
| H. Michaëlkerk Schalkwijk | Schalkwijk | https://komnaardekerk.nu/meedoen/h-michael-schalkwijk/ |
| O.L.V. ten Hemelopneming ’t Goy | ’t Goy | https://komnaardekerk.nu/meedoen/olv-t-goy/ |
| Maranatha Gemeente Houten | Houten | https://komnaardekerk.nu/meedoen/maranatha-gemeente-houten/ |
| Hervormde gemeente Schalkwijk en ’t Goy | Schalkwijk | https://komnaardekerk.nu/meedoen/hervormd-schalkwijk/ |
| Hervormde gemeente Tull en ’t Waal en Honswijk | Tull en ’t Waal | https://komnaardekerk.nu/meedoen/t-waal-en-honswijk/ |

Praktisch: de drie katholieke kerken (O.L.V. Houten, H. Michaël Schalkwijk, O.L.V. ’t Goy) horen bij één parochie (H. Paus Johannes XXIII); stuur de parochie één mail met de drie links. De twee hervormde gemeenten in Schalkwijk en Tull en ’t Waal delen een website; ook daar kan één mail met beide links.

## Testen

- Unit: `node --test test/reacties.test.mjs` (validatie, opslag, dubbel, misbruikrem, mail en bevestiging, SMTP-uitwijkhost en kopregelinjectie, beheer: inloggen, eenmalige link, CSRF, verwerken, verwijderen, CSV, sessieverloop).
- Browser: `node scripts/test-browser.mjs` (telefoon met kerklink, desktop met algemene link, zonder JavaScript, beheer op de telefoon met axe; `/meedoen/` op 6 breedtes met axe).
- Echte runtime: de bundel is lokaal in workerd (wrangler dev) gedraaid met de Durable Object: opslaan, dubbel herkennen en beheer werken. De SMTP-verbinding zelf is alleen live te testen (zie ‘Controle daarna’).
