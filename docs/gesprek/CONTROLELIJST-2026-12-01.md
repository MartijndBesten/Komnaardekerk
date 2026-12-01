# Interne controlelijst bij de kennismakingsnotitie (1 december 2026)

Alleen voor intern gebruik. Hoort bij `Kom-naar-de-kerk-kennismaking-december-2026.pdf`. Geen persoonsgegevens van derden.

**Gecontroleerde versie:** live https://komnaardekerk.nu meldt commit `4fbd132` (gebouwd 30-11-2026 10:42 UTC). `main` staat op `41384a7`; het verschil zit alleen in documentatie en de broncontrole-staat (`monitor/staat.json`), niet in `src/`, `content/` of `dist/`. De notitie beschrijft dus de nieuwste site.

**Hoe gecontroleerd (1-12-2026, vanuit de cloudsessie):** alle externe links op de 14 live kerkpagina’s opgehaald; per kerk de website, de agenda en de eerste bronnen gelezen en de reguliere diensttijden uit `content/kerken.json` daarin teruggezocht; screenshots van de live site op 1280 px en 390 px bekeken.

Legenda: **Hoog** = vóór het delen van de PDF oplossen · **Middel** = vóór de lancering · **Laag** = bij gelegenheid.

## 1. Vóór het delen van de PDF

| | Punt | Wat te doen |
|---|---|---|
| **Hoog** | **info@ en denckh@komnaardekerk.nu zijn niet getest.** De PDF noemt beide. Of de mailboxen of doorstuuradressen bestaan, kon ik niet zien; mailpoorten (IMAP/SMTP) zijn vanuit de cloudsessie dicht. | Zelf een testmail naar beide adressen sturen vanaf een ander adres (bv. telefoon) en terugmailen; spammap van de ontvanger nakijken. Zie V-025. |
| **Hoog** | **DMARC-record ontbreekt** voor komnaardekerk.nu. MX → `mail.komnaardekerk.nu` (Theory7, server web0100.theory7.net), SPF `-all` met `filter.theory7.net`, DKIM-sleutel (selector `x`, 2048 bit) zijn wel aanwezig (openbare DNS, 30-11). Zonder DMARC is de kans op de spammap bij Gmail/Outlook groter. | DNS-wijziging bij Cloudflare, alleen met akkoord van Martijn. Voorstel om mee te beginnen: TXT `_dmarc` = `v=DMARC1; p=none; rua=mailto:<eigen adres>` en na twee weken naar `p=quarantine`. |
| **Hoog** | Omschrijving van de adressen is mijn invulling: **info@** ‘vragen, reacties en meedenken over het initiatief’, **denckh@** ‘correcties, aanvullingen en technische vragen over de website’ (centraal beheer). Martijn corrigeerde op 1-12 dat het adres denckh@ is, niet denk@. | Bevestigen of aanpassen in `kennismaking.html` en de PDF opnieuw maken. |
| Middel | De PDF nodigt de kerken uit de geloofsteksten mee te lezen (V-023) en zegt dat beheer en het verwerken van wijzigingen centraal gebeuren. Wie dat doet, staat er bewust niet in (V-002). | Afstemmen vóór er afspraken met kerken komen. |
| Middel | **Website wijkt af van de PDF:** Over ons zegt ‘Katholieke, protestantse, reformatorische en evangelische christenen belijden samen:’. De PDF noemt dezelfde inhoud nu ‘de christelijke geloofsgrondslag van dit initiatief’. | Overwegen dezelfde formulering op de site te gebruiken (websitewijziging, aparte opdracht). |

## 2. Kerken: websites, verwijzingen en gegevens

Alle 14 kerkwebsites werken; elke link op de site leidt naar de juiste kerk (paginatitel gecontroleerd). Livestreams (YouTube, kerkdienstgemist.nl) en kaartlinks (OpenStreetMap) werken. De wekelijkse broncontrole haalde op 30-11 alle 63 bronnen op.

| # | Kerk | Website en verwijzing | Diensttijden 1-12 | Aandachtspunten |
|---|---|---|---|---|
| 1 | Sionkerk | hervormdhouten.nl ✓ | 09.30, 16.15 bevestigd | Geen foto. ‘Eet je mee’: site zegt ‘oktober t/m mei’, datumlijst begon 16 september (kerk zelf). |
| 2 | Pleinkerk | hhghouten.nl ✓ | 10.00, 18.30 bevestigd; ‘soms 09.30’ klopt (6 dec 09.30) | **Postcode**: kerk zegt 3991 ED, BAG zegt 3991 DL; site volgt BAG. Navragen bij de kerk. |
| 3 | Opstandingskerk | protestantsegemeentehouten.nl ✓ | 10.00 + vesper, stilteviering, peuterviering, advent: bevestigd | Kinderpagina’s van de kerk zelf zijn verouderd (‘beide diensten’). Geen foto. |
| 4 | De Lichtboog | delichtboog.nl ✓ | 09.30, 11.30 bevestigd | Zomertijd op eigen site tegenstrijdig (10.00 of 10.30); staat daarom niet op onze site. |
| 5 | Het Kruispunt | ngkhetkruispunt.nl ✓ | 10.00, 16.30 bevestigd | Nieuwsberichten op eigen site deels oud. |
| 6 | Eskol-kerk | eskol-kerk.nl ✓ | 10.00 bevestigd; tweede dienst wisselend | — |
| 7 | EGH | evangeliegemeentehouten.nl ✓ | 10.00 en bidstond woensdag 20.00 bevestigd | Geen aparte agenda-link; plaats van de bidstond onbekend. |
| 8 | O.L.V. Houten | pj23.nl/kerken/houten ✓ | 11.00, di/wo/za (wisselend) bevestigd | Parochie sluit vóór 2030 vijf van acht kerken; welke (naast Schalkwijk) niet bekend. |
| 9 | De Rivier | derivierhouten.nl ✓ | 10.30 bevestigd | **Actualiteit onzeker**: nieuwsberichten zonder jaartal; een bericht noemt Glazeniersgilde als plek. Dat is ook het adres van Maranatha (Glazeniersgilde 18). Navragen of De Rivier nog op Zeilschip 6 (Anguli) samenkomt. Kerkverband en livestream ontbreken. |
| 10 | Maranatha Gemeente | maranathagemeentehouten.nl ✓ | 10.00 bevestigd | Weinig gegevens: geen zelfomschrijving, kerkverband, kinderwerk, toegankelijkheid, contactroute. |
| 11 | H. Michaëlkerk Schalkwijk | pj23.nl/kerken/schalkwijk ✓ | wisselend (09.30 / za 19.00) bevestigd | Geen agenda-link; **kerk wordt vóór 2030 aan de eredienst onttrokken** (parochiebestuur). Volgen. |
| 12 | O.L.V. ’t Goy | pj23.nl/kerken/t-goy ✓ | wisselend (09.30) bevestigd | Geen agenda-link. |
| 13 | Hervormd Schalkwijk en ’t Goy | kerkenschalkwijk-tullentwaal.nl | **niet zelf gecontroleerd** | Site weigert de cloudomgeving (‘Access Denied … IP blacklisted’, 401) voor deze pagina en het preekrooster. Voor gewone bezoekers waarschijnlijk geen probleem. **Met de hand nakijken**: 10.00 uur en de gezamenlijke diensten. Weinig gegevens (zoals Maranatha). |
| 14 | Hervormd Tull en ’t Waal en Honswijk | kerkenschalkwijk-tullentwaal.nl ✓ (pagina laadde) | **niet bevestigd** (tijd niet in de geladen tekst gevonden; rooster geweigerd) | Idem: met de hand nakijken; weinig gegevens. |

**Voor alle kerken**
- Status in `content/kerken.json`: alle 14 `kandidaat`, geen toestemming, geen contactpersoon voor nieuwe bezoekers (V-001, V-021). De PDF zegt dit expliciet.
- Foto’s: alleen Pleinkerk en O.L.V. Houten (Wikimedia, CC BY-SA). Echte foto’s alleen met toestemming (V-007/V-019).
- Laatste inhoudelijke controle per kerk: 14-11 (11 kerken) en 27-11 (3 kerken). De broncontrole signaleert wijzigingen, maar past gegevens niet aan.
- Niet op de site, nog te verifiëren: Sudanese Gospel Mission (geen bezoekadres of rooster gevonden).

## 3. Overige aandachtspunten

| | Punt |
|---|---|
| Middel | **Mattheüs 11:28** staat live als eigen weergave (`bijbel.weergave: parafrase`, ‘vrij weergegeven’). `CLAUDE.md` beschrijft de letterlijke NBV21-tekst als vaste afspraak. Keuze en NBG-toestemming: V-003. De PDF beschrijft de huidige stand (eigen weergave met link naar debijbel.nl). |
| Middel | **Verantwoordelijke en contact** staan niet op de site (V-002); de privacyverklaring noemt geen verwerkingsverantwoordelijke. Nodig zodra info@/denckh@ op de site komen. |
| Middel | **Bezoekersstatistieken**: de site laadt geen tellerscript (Cloudflare Web Analytics wordt bewust tegengehouden). ‘Totalen per dag’ komen uit de standaard verkeersoverzichten van Cloudflare voor het domein. Niet gecontroleerd of Martijn die cijfers al bekijkt. |
| Middel | Rechten Onze Vader (V-022) en meeleesronde geloofsteksten (V-023) staan open. |
| Laag | ‘Toegankelijk ontworpen’ (PDF): automatische toegankelijkheidstests (axe) zijn groen op alle pagina’s; Safari, Firefox en een echte schermlezer zijn niet getest. |
| Laag | Geplande wekelijkse broncontrole van maandag 30-11 is niet gestart (GitHub); handmatige runs wel geslaagd. Controle op 7-12. |

## 4. Wat in de PDF bewust niet staat

Geen kosten of financiële afspraken, geen ontwikkelgeschiedenis, geen technische opbouw, geen eerdere tekstversies. Namen van kerken alleen als vermelding, met de zin dat vermelding geen instemming betekent.

## 5. PDF opnieuw maken

```bash
node docs/gesprek/maak-beelden.mjs        # verse screenshots van https://komnaardekerk.nu
node docs/gesprek/maak-pdf.mjs            # kennismaking.html -> PDF (controleert dat elke pagina op A4 past)
```
