# HANDOFF

status: ontwikkelfase afgesloten (30-11-2026). Definitieve versie voor de feedbackronde staat live op https://komnaardekerk.nu met noindex. Wijzigingen alleen na concrete feedback of geconstateerde fouten.
next_actor: martijn
updated: 2026-12-01 (Claude Code-cloudsessie, laatste redactieronde kennismakingsnotitie)

## Laatste redactieronde kennismakingsnotitie (2026-12-01, middag)

**Opdracht Martijn:** zeven inhoudelijke punten; vormgeving, screenshots, structuur en vier pagina’s behouden. Tussendoor: ‘het is denckh@ en geen denk@’.

**Aangepast in `docs/gesprek/kennismaking.html` en de PDF (zelfde bestandsnaam):**
1. Initiatief: ‘Het initiatief is in Houten ontstaan’; nog niet alle genoemde kerken zijn formeel betrokken of hebben ingestemd; we gaan graag in gesprek (p. 1 en 3).
2. P. 3: ‘De christelijke geloofsgrondslag van dit initiatief’, inhoud ongewijzigd, met ‘geen verklaring namens de genoemde kerken’.
3. AI: alleen hulpmiddel (onderzoek, ontwikkeling, informatieverwerking, tekstvoorstellen); mensen beoordelen alles vóór publicatie; verantwoordelijkheid bij de mensen achter het initiatief; kerken uitgenodigd mee te lezen. Gecontroleerd: de automatische weekrun wijzigt alleen `monitor/staat.json`, nooit inhoud.
4. Beheer: beoordelen, verwerken en technisch beheer centraal; kerken hoeven geen extra website of beheeromgeving bij te houden. Geen namen of termijnen genoemd.
5. ‘Wat we in deze eerste fase vragen’: vijf stappen.
6. Geen bedragen: activiteiten-screenshot afgesneden boven de regel met de toegangsprijs van het kerstconcert.
7. **denckh@komnaardekerk.nu** (niet denk@) overal; info@ = vragen, reacties en meedenken; denckh@ = correcties, aanvullingen en technische vragen (eigen invulling, V-025). Adressen en komnaardekerk.nu zijn klikbaar in de PDF.

**Gecontroleerd:** live nog steeds `4fbd132`; nieuwe screenshots pixelgelijk aan de vorige; PDF 4 × A4, elke pagina past (meting in `maak-pdf.mjs`), alle pagina’s gerasterd en bekeken; tekst bevat geen ‘denk@’, ‘€’ of ‘Samen belijden’; links: https://komnaardekerk.nu/, mailto:info@, mailto:denckh@; paginanummers 1/4 t/m 4/4.

**Open:** V-025 (adressen testen vóór verzending), DMARC. Suggestie (websitewijziging, aparte opdracht): Over ons dezelfde formulering ‘geloofsgrondslag van dit initiatief’ geven.

## Kennismakingsnotitie voor Gerard en de kerken (2026-12-01)

**Opdracht Martijn:** kort, visueel PDF-document (max. 4 A4) over de actuele site voor een gesprek met Gerard en later de kerken, plus een interne controlelijst. Website niet wijzigen.

**Gedaan**
- Eerst gecontroleerd: live `4fbd132` = `main` (`41384a7`) qua website (verschil alleen docs en broncontrole-staat).
- `docs/gesprek/Kom-naar-de-kerk-kennismaking-december-2026.pdf` (4 A4, huisstijl, logo, actuele screenshots): aanleiding en doel, doelgroep, zes onderdelen van de site, tabel met 14 kerken (‘vermelding ≠ instemming’), ruimte voor verschillen, wat christenen verbindt, automatische controle vs. menselijke controle, AI als hulpmiddel, privacy en totalen, info@/denckh@, ideeën voor gezamenlijke activiteiten. Geen financiën, ontwikkelgeschiedenis of techniek.
- Bron en scripts: `docs/gesprek/kennismaking.html`, `maak-beelden.mjs` (screenshots van de live site), `maak-pdf.mjs` (PDF + controle dat elke pagina op A4 past), `beeld/`.
- Kerkcontrole 1-12: alle 14 websites en alle links op de kerkpagina’s werken; reguliere diensttijden bij 12 kerken op de eigen site teruggevonden. De site van de hervormde gemeenten Schalkwijk/Tull en ’t Waal weigert de cloudomgeving (IP-blokkade): handmatig nakijken.
- Interne lijst: `docs/gesprek/CONTROLELIJST-2026-12-01.md` (per kerk, mail, overige punten).
- Visueel gecontroleerd: PDF gerasterd en alle pagina’s bekeken; fonts ingebed; 4 pagina’s A4.
- Cloudomgeving: nieuwe persoonlijke omgeving ‘Komnaardekerk’ met alleen komnaardekerk.nu, DNS-over-HTTPS, mail.komnaardekerk.nu, de kerkwebsites, YouTube, kerkdienstgemist.nl, OpenStreetMap en denckh.nl.

**E-mail (onderbroken controle van 30-11):** openbare DNS: MX → mail.komnaardekerk.nu (Theory7, web0100.theory7.net), SPF `-all` en DKIM (selector `x`) aanwezig, **DMARC ontbreekt**. Mailboxen, IMAP/SMTP en echte verzending zijn niet getest: de cloudsessie kan geen mailpoorten bereiken en heeft geen Theory7-toegang. Niets gewijzigd.

**Open:** **V-025** (bestaan info@ en denckh@, wie leest ze; testmail sturen vóór het delen van de PDF), DMARC toevoegen (DNS, akkoord Martijn), V-002, V-003, V-022, V-023.

**Volgende stap:** Martijn test info@ en denckh@, bevestigt de omschrijving van denckh@ en loopt de punten ‘Hoog’ in de controlelijst na; daarna kan de PDF naar Gerard.

## Definitieve technische status (30-11-2026)

| Onderdeel | Status (gecontroleerd 30-11-2026) |
|---|---|
| Code | Alles in `main` van `MartijndBesten/Komnaardekerk`: PR #1 t/m #16 gemerged; geen tak met werk dat niet in `main` staat. |
| Centraal register | Workbench-PR #190 gemerged (`register/projecten.json`, `PROJECTEN.md`, `bibliotheek/START_HIER.md`): eigen repo, komnaardekerk.nu, ontwikkelfase afgesloten. Workbench-PR’s #147/#148 (oude broncontrole in de workbench) zijn vervangen door de broncontrole in deze repo en kunnen dicht. |
| Hosting | Cloudflare Worker `komnaardekerk-preview` (Free-plan), custom domains komnaardekerk.nu, www.komnaardekerk.nu, komnaardekerk.martijndenbesten.com. |
| Domein en DNS | komnaardekerk.nu bij Theory7; nameservers `kayden`/`sloan.ns.cloudflare.com`; zone actief (Free). |
| SSL | Google Trust Services, komnaardekerk.nu + www geldig tot 27-02-2027, oud subdomein tot 06-02-2027; verlengt automatisch via Cloudflare. HSTS aan. |
| Omleidingen | www → apex 301 (pad en query blijven); oud subdomein → komnaardekerk.nu 301; onbekende pagina 404. |
| Zoekmachines | `indexeren: false` → `X-Robots-Tag: noindex` en robots-meta op elke pagina. Aanzetten bij de lancering (README → Uitrollen). |
| Tests | build `--check`, unit 28/28, browser 36/36 (ook live). |
| Kerkagenda | Workflow ‘Wekelijkse kerkagenda’ actief, cron maandag 07:17 UTC. Alle handmatige runs geslaagd (laatste 30-11, met bijgewerkte gegevens en uitrol). **Let op:** de eerste geplande run (maandag 30-11) is niet gestart; de workflow is geldig en ‘active’, oorzaak ligt bij GitHub (geplande runs kunnen bij drukte vervallen). Deze week is de controle wel gedaan via de handmatige runs. Controle op 7-12 ingepland. Of een geplande run ook zelf uitrolt, hangt af van de repositoryvariabele `KNDK_AUTOMATISCHE_PREVIEW=ja` (niet uitleesbaar vanuit de sessie; zie Settings → Secrets and variables → Actions → Variables). |
| GitHub Actions-budget | Kom naar de kerk is publiek: geen budgetlimiet. De **workbench** (privé) heeft op 30-11 geen Actions-budget meer: daar starten controles niet (PR #190 is lokaal gecontroleerd: dashboard, bibliotheek, register groen). |
| Documentatie | `README.md` (beheer, bouwen, uitrollen, onderhoud), `docs/LANCERING.md` (compacte lanceringschecklist), `docs/FEEDBACK.md`, `docs/MONITORING.md`, `docs/REDACTIE-2026-11-30.md`, `docs/RUST-2026-11-30.md`, `docs/teksten/` (tekstoverzichten), `VRAGEN.md`. |

**Laatste afronding (deze sessie):** register in de workbench samengevoegd; lanceringschecklist compact gemaakt (alle open punten met V-nummer); README aangevuld met een onderhoudsblok; label van de uitrolknop in de workflow (‘previewadres’ → komnaardekerk.nu). Geen wijzigingen aan de website zelf.

## Bezoekerscontrole en bevriezing (2026-11-30)

**Opdracht Martijn:** één laatste controle vanuit een nieuwe bezoeker (vijf seconden, navigatie, mobiel scrollen, Jezus en een kerk als twee centrale mogelijkheden, herhaling), zonder alles opnieuw te herschrijven. V-024 met zijn formulering. V-022 en V-023 vóór de lancering. Daarna bevriezen en eerst feedback verzamelen.

**Bevindingen (eerste scherm live op 375, 390, 430, 1440 px) en wat er veranderde**
- Doel binnen vijf seconden helder (kop en zin over Jezus en de kerk staan in beeld). Maar de knoppen boden ‘Vind een kerk’ en ‘Wat houdt je bezig?’: Jezus leren kennen stond niet in het eerste scherm. → Knoppen nu **‘Vind een kerk’** en **‘Leer Jezus kennen’** (naar Ontdek het geloof). ‘Wat houdt je bezig?’ blijft bereikbaar via het grote wisselende woord en lager op de pagina.
- Menu had zeven keuzes, met twee paren die op elkaar leken (‘Waarom de kerk?’/‘Het geloof’, ‘Voor het eerst’/‘Samen gaan’). → Vijf keuzes: **Wie is Jezus? · Kerken · Voor het eerst · Activiteiten · Over ons**. ‘Waarom naar de kerk?’ en ‘Samen naar de kerk’ staan in de voet en blijven via links bereikbaar.
- Mobiel: 128 px wit tussen secties. → Sectiewit op mobiel 48 px boven en onder (`--sectie`), structureel.
- Herhaling: Mattheüs 11:28 stond als groot blok op drie pagina’s. → Van Waarom gehaald; blijft op de homepage (vast) en op Ontdek (verdieping).
- V-024 verwerkt: Over ons zegt nu letterlijk ‘Het initiatief is ontstaan vanuit betrokkenheid bij de Sionkerk in Houten, met de wens om samen met andere kerken mensen uit te nodigen.’
- V-022 en V-023 gemarkeerd als ‘vóór de lancering’ (`VRAGEN.md`, `docs/LANCERING.md`).
- Feedbackplan voor kerken en niet-kerkgangers: `docs/FEEDBACK.md`.

**Live (30-11-2026, ±10:43 UTC):** PR #15 gemerged (`3ced9e9`), uitrol geslaagd; live `4fbd132` (= `3ced9e9` + automatische kerkagenda-update). Browsertests tegen https://komnaardekerk.nu 36/36 (incl. menu en twee knoppen in het eerste scherm); noindex aanwezig. Tekstoverzicht van deze stand: `docs/teksten/2026-11-30-stand-feedbackronde.md`. Niet getest: Safari en Firefox.

**Bevroren:** tot de feedbackronde alleen nog de automatische kerkagenda-update en herstel van fouten. Volgende stap: Martijn verzamelt feedback volgens `docs/FEEDBACK.md`.

## Tweede verbeterslag: rust en ruimte (2026-11-30)

**Opdracht Martijn:** veel kritischer inkorten (richting 40–50% op tekstpagina’s), meer visuele rust op mobiel (32–48 px tussen secties, 16–18 px tekst, regelhoogte 1,5–1,65, compactere tussenkoppen, regellengte 60–70 tekens, witruimte in plaats van lijnen), Over ons compact, hele site controleren; geloofsinhoud, logo-uitleg en -animatie, Mattheüs 11:28, Onze Vader, interactie, kaart, filters, activiteiten, hulpverwijzingen en noindex behouden.

**Gedaan**
- Teksten (zichtbare woorden, mobiel): Voor het eerst −58%, Waarom −61%, Over ons −43%, Privacy −37%, Ontdek −32%, Samen −26%, homepage −6% (na −30% in de eerste ronde). Kerken, kerkpagina’s en activiteiten zijn vooral gegevens en niet ingekort. Overzicht per pagina, met wat is geschrapt en waarom: `docs/RUST-2026-11-30.md`.
- Over ons: vijf onderdelen (waarom, wat christenen verbindt, de kerken, logo-uitleg met animatie, één korte neutrale toelichting op de herkomst van de informatie). Logo-uitleg letterlijk ongewijzigd.
- CSS: één structurele laag ‘Ritme en rust’ onderaan `src/static/css/site.css` (tokens `--ritme` en `--maat`, compactere `.kop-2`/`.kop-3`, vaste kopafstanden, regellengte 34em, lijnen → witruimte, stapnummer op mobiel boven de kop, meta-tekst ≥ 14 px). Herstelt ook koppen die op Over ons tegen de vorige alinea plakten (specificiteitsfout).
- Screenshots vóór/na op 375, 390, 430 en 1440 px van tien pagina’s, visueel beoordeeld (in de sessie; niet in git).
- Tekstoverzicht: `docs/teksten/2026-11-30-na-rust.md`.

**Tests (lokaal):** build `--check` groen; unit 28/28; browser 36/36.

**Live (30-11-2026, ±09:31 UTC):** PR #13 gemerged (`6a1e01b`), uitrol geslaagd; live `63eb90a` (= `6a1e01b` + automatische kerkagenda-update). Browsertests tegen https://komnaardekerk.nu 36/36; noindex aanwezig; live opgehaalde teksten identiek aan `docs/teksten/2026-11-30-na-rust.md`. Niet getest: Safari en Firefox.

**Open:** V-022, V-023, V-024, V-002, V-003, V-020, V-021 (ongewijzigd).

## Redactie en logo-uitleg (2026-11-30)

**Opdrachten Martijn (30-11):** (1) volledige inhoudelijke en redactionele verbeterslag (B1/B2, minder ‘gewoon/je mag/je hoeft niet’, homepage ±25% korter, Jezus centraal, schepping–zonde–verlossing–genade–geloof–Geest–toekomst, zegen in de dienstuitleg, geen onbevestigde beloften of samenwerking, privacy tegen de techniek, Raadkoord uit de voet, hulplijnen controleren); (2) de betekenis van het logo terugzetten op Over ons, met het logo, zonder nieuwe symboliek, en voorkomen dat het weer verdwijnt.

**Gedaan**
- Alle teksten herschreven volgens de opdracht; overzicht per punt, cijfers en reden in `docs/REDACTIE-2026-11-30.md`. Volledige teksten vóór en na: `docs/teksten/2026-11-30-voor-redactie.md` en `docs/teksten/2026-11-30-na-redactie.md`.
- Homepage: alle tekst −30% (2546 → 1793 woorden), eerste weergave −19% (1068 → 860). Weg: ‘In het kort’, ‘Ook als je nog nooit…’, blok Activiteiten en teaser Samen gaan (samengevoegd in het slot), de vragen onder de zondagochtend (link naar Voor het eerst). Alle interactie blijft.
- Zondagochtend: nieuwe stap ‘De zegen’ (ook in de getekende zaal: voorganger heft de handen). Collecte en brood en wijn bij het gebed.
- Elf woorden behouden; parafrases nu ‘Eigen woorden, naar …’ in indirecte rede; vindplaatsen in context gecontroleerd. Build controleert: `bijbel` is alleen een vindplaats en `hoop` bevat geen aanhalingstekens.
- Over ons uitgebreid (aanleiding, herkomst Sionkerk, missie, gezamenlijke geloofskern, verschillen, vermeld ≠ ondersteunend, herkomst informatie) en **‘De betekenis van ons logo’** met het logo, letterlijk de oorspronkelijke tekst uit `/ontwerp/` (commit `4e35b6d`, = `docs/LOGO.md`), alleen ‘(Genesis 2:7)’ toegevoegd.
- Oorzaak verdwijnen logo-uitleg: commit `421dd37` (27-11, PR #1) maakte `/ontwerp/` alleen-concept bij de nieuwe modus ‘overzicht’. Preventie: één bron `content/logo.json`; `VERPLICHT` in `scripts/build.mjs` (build faalt zonder logo-uitleg, Mattheüs 11:28 of Onze Vader); unit-mutatietest; browsertest; vaste afspraak in `CLAUDE.md`.
- Logo-animatie op Over ons (wens Martijn): God van boven, de mens van onder (met de woorden ‘God’ en ‘de mens’), ze komen tot vlak bij elkaar (bewust ‘bijna raken’, zoals de oorspronkelijke betekenis), daarna gaat het licht rustig open. Eindbeeld = officieel logo. Zonder JS of bij ‘minder beweging’ direct het eindbeeld. Het grote logo op de homepage linkt naar `/over-ons/#logo-betekenis` (ook bewaakt in `VERPLICHT`).
- Samen naar de kerk belooft geen begeleiding meer. Bedankpagina niet gebouwd zolang er geen formulier is; foutpagina zegt dat er geen formulier is.
- Privacy afgestemd op de techniek (Cloudflare, alleen totalen, keuzes en .ics in de browser, geen formulier).
- Raadkoord uit de voet; Bijbelreis blijft. Hulplijnnummers gecontroleerd (30-11): 0800-0113 en 088 0767 000; chattijden De Luisterlijn niet 24 uur, tekst aangepast.
- Onze Vader: tekst letterlijk gelijk aan de oecumenische tekst van de Raad van Kerken (PDF gecontroleerd 30-11); geen rechtenvermelding gevonden → V-022.
- Netwerk cloudomgeving: raadvankerken.nl toegevoegd (voor deze controle).

**Gewijzigde bestanden:** `content/woorden.json`, `content/vragen.json`, `content/site.json`, nieuw `content/logo.json`; `src/pages/home.mjs`, `ontdek.mjs`, `waarom.mjs`, `voor-het-eerst.mjs`, `samen.mjs`, `over-ons.mjs`, `privacy.mjs`, `extra.mjs`, `kerken.mjs`, `ontwerp.mjs`; `src/lib/onderdelen.mjs`, `layout.mjs`, `zondag-scene.mjs`; `src/static/css/site.css`; `scripts/build.mjs`, `scripts/test-browser.mjs`; `test/build.test.mjs`, `test/headers.test.mjs`; `dist/`; docs (`REDACTIE-2026-11-30.md`, `teksten/`), `CLAUDE.md`, `PROJECT.md`, `VRAGEN.md`.

**Tests (lokaal):** build `--check` groen; unit 28/28 (incl. mutatie ‘logo-uitleg weg’); browser 36/36 (12 pagina’s × 6 breedtes, axe, kaart, filters, kerkpagina’s, zondagochtend met zegen, logo-uitleg, 404 bedankpagina). Visueel gecontroleerd: logo-uitleg en zegen op 390 en 1440 px.

**Live (30-11-2026, ±08:35 UTC):** PR #11 gemerged (squash `f51c897`), uitrol via de workflow geslaagd; live versie `4de4d89` (= `f51c897` + de automatische kerkagenda-update). Livecontrole: browsertests tegen https://komnaardekerk.nu 36/36; `x-robots-tag: noindex` aanwezig; `/samen-naar-de-kerk/bedankt/` geeft 404; de live opgehaalde teksten zijn identiek aan `docs/teksten/2026-11-30-na-redactie.md`. Niet getest: Safari en Firefox.

**Niet gedaan / open:** V-022 (rechten Onze Vader), V-023 (theologische meeleesronde door kerken), V-024 (herkomst en organisatie op Over ons), V-002, V-003, V-020, V-021. Bibliotheek: geen nieuwe bouwsteen; de les ‘vaste inhoud bewaken met een VERPLICHT-lijst in de build’ staat in dit project (geen aparte bibliotheek-PR gemaakt).

**Volgende stap:** Martijn leest `docs/teksten/2026-11-30-na-redactie.md` en beantwoordt V-022 t/m V-024.

## Domein komnaardekerk.nu — live (2026-11-29)

**Opdracht Martijn:** komnaardekerk.nu (geregistreerd bij Theory7) wordt het definitieve, officiële domein. Volledig overzetten, www → apex, oud subdomein → 301, noindex voorlopig houden, indexeren later centraal aan te zetten, geen extra kosten.

**Uitgevoerd**
- Code (PR #9): centrale schakelaar `indexeren` (nu `false`) in `content/site.json` → `X-Robots-Tag: noindex` + `<meta name="robots">` op elk domein; `worker/omleiding.js` (www → apex altijd, oud adres → apex zodra `HOOFDDOMEIN_ACTIEF=ja`, http → https); uitrolscript koppelt meerdere hostnamen als Workers custom domain; workflow rolt uit naar alle drie de hostnamen. Restanten `komnaardekerk.nl` → `.nu`. Docs: README, CLAUDE.md, PROJECT.md (vast besluit ‘Officieel domein’), LANCERING, MONITORING, VRAGEN V-005 verwerkt.
- Martijn: zone komnaardekerk.nu in Cloudflare (Free) aangemaakt en nameservers bij Theory7 omgezet naar `kayden`/`sloan.ns.cloudflare.com`. Zone actief om 22:46 UTC.
- Uitrol 1 (workflow, 22:46): komnaardekerk.nu en www.komnaardekerk.nu gekoppeld aan Worker `komnaardekerk-preview`; Cloudflare maakte DNS en certificaat (Google Trust Services WE1, SAN komnaardekerk.nu + www, geldig tot 27-02-2027, verlengt automatisch). Het GitHub-token kon de nieuwe zone zonder aanpassing gebruiken.
- Uitrol 2 (workflow, 23:02): `HOOFDDOMEIN_ACTIEF=ja` → oud adres geeft 301.
- Netwerk van de cloudomgeving: komnaardekerk.nu en www toegevoegd aan de toegestane hosts (nodig voor livecontrole).

**Acceptatietest op https://komnaardekerk.nu (23:07–23:15 UTC)**
- Browsertests live: 36/36 (13 pagina’s × 6 breedtes 320–1440 px zonder consolefouten, mislukte verzoeken of horizontaal scrollen, axe zonder schendingen; kaart en kerkpagina’s, filters, zondagochtend, mobiel menu, toetsenbord, zonder JS, minder beweging, .ics, 404, privacy: geen cookies/opslag/verzoeken naar andere domeinen).
- Alle 23 URL’s uit de sitemap geven 200; `/bestaat-niet/` geeft 404.
- www.komnaardekerk.nu/… → 301 naar https://komnaardekerk.nu/… (pad en query blijven). komnaardekerk.martijndenbesten.com/… → 301 naar hetzelfde pad op komnaardekerk.nu.
- Headers: `x-robots-tag: noindex`, HSTS, CSP; HTML: robots-meta noindex, canonical en og:url op komnaardekerk.nu; het oude adres komt in de HTML niet voor.
- Automatische kerkagenda-update: de workflow draaide vandaag drie keer geslaagd (controle, botcommit, uitrol, versiecontrole); live versie = laatste commit op `main`.

**Niet getest**
- `http://komnaardekerk.nu` → https: de proxy van de cloudsessie laat geen gewoon http door. De Worker doet de omleiding (unit- en bundeltest), en Cloudflare-instellingen van de zone kon het sessietoken niet lezen.
- Safari (iPhone) en Firefox: niet beschikbaar in de cloudsessie.

**Indexeren aanzetten (na de gezamenlijke lancering, besluit Martijn):** `"indexeren": true` in `content/site.json`, bouwen, testen, uitrollen. Daarna eventueel Google Search Console (sitemap https://komnaardekerk.nu/sitemap.xml).

**Open vragen:** V-002, V-020, V-021; NBG-toestemming vóór de lancering (V-003).

## Het Onze Vader op de homepage (2026-11-29)

- Vraag Martijn: het Onze Vader op de site, ‘als gebed om te bidden als je niet weet wat je moet bidden; Jezus heeft het ons geleerd’.
- Eigen sectie `#onze-vader` op de homepage, na ‘Wie is Jezus?’ en vóór de zondagochtend: ‘Weet je niet wat je moet bidden?’ met de oecumenische tekst zoals voorgesteld door de Raad van Kerken (‘Onze Vader die in de hemel zijt…’), bron: Mattheüs 6:9-13. Gekozen omdat katholieke en protestantse kerken deze tekst kennen en hij niet onder het auteursrecht van een moderne vertaling valt (NBV/NBV21 wel). Tekst gecontroleerd tegen nl.wikipedia.org/wiki/Onzevader (29-11-2026).

## Frissere kleuren (2026-11-29)

- Vraag Martijn: ‘helderdere, frissere kleuren, positiever’. Opening licht en zonnig (crème naar hemelsblauw, stralend merk in de lichte variant) in plaats van warm donker; helderder wijnrood (#b0304a) voor knoppen en het wisselende woord; terracotta voor tekst #b14f22; lichtere achtergronden; nieuwe tint `--hemel` achter Mattheüs 11:28. Logo-kleuren ongewijzigd. Voet blijft donker.
- Testfout hersteld: de agendatest vergeleek alleen de datum en ging op zondagochtend vóór 9.30 uur mis.
- Tests: unit 23/23, browser 36/36 (axe-contrast op alle pagina’s).

## Kaart zonder uitleg; kerkzaal in drie soorten (2026-11-27)

- Besluit Martijn: geen gebruiksaanwijzingen (‘Tik op een nummer…’) — de kaart spreekt voor zich. Weg: kop ‘Kies een kerk op de kaart’ en de uitlegregels op home en `/kerken/`, ‘Kies een woord…’ en ‘Maak het persoonlijk.’
- Getekende kerkzaal: altijd een podium; met orgel een preekstoel met klankbord, liedbord en orgel; met piano lessenaar en scherm; met band drums, gitaren, keyboard, zanger en lampen die bij het zingen bewegen. Zonder keuze wisselt de zaal elke 5 s tussen de drie (niet bij ‘minder beweging’); een label linksboven noemt de soort.

## Homepage, kerkkaart centraal en uitnodigende teksten (2026-11-27)

**Opdracht Martijn:** kaart direct zichtbaar en centraal op de homepage (volgorde: opening → Mattheüs 11:28 → kaart → de rest), geen nadruk op ‘voorbereiden’, geen ongedekte beloftes, snel en gecontroleerd live.

**Gedaan**
- Homepage: `held` → `uitnodiging` (Mattheüs 11:28) → `buurt` (kaart Houten + dorpen met genummerde, klikbare punten en daaronder namen + vaste zondagstijden) → `kort` → woorden → Jezus → zondagochtend (`#ochtend`) → rest. ‘Vind een kerk’ in de opening springt naar `#kerken` op de homepage. Kaartpunten iets groter (r 3,7) voor de vinger.
- Teksten: knop ‘Ga gerust eens kijken’; teaser ‘Nieuwsgierig naar een kerkdienst? Je mag gewoon binnenlopen…’; `/samen-naar-de-kerk/`: titel ‘Je bent welkom. Ook als je voor het eerst komt.’, ‘Handig om te weten, maar niets moet’ met tips zonder nummers (geen stappenplan); kerkpagina: ‘Je mag gewoon binnenlopen’ zonder belofte dat iemand je opwacht; zondagochtend: geen link ‘ga samen met iemand van de kerk’ en de tip bij de deur als ‘als je wilt … hoeft niet’.
- Mattheüs 11:28 staat op `main` als gemarkeerde eigen weergave (keuze van PR #1, Codex); niet teruggezet, omdat de NBG-toestemming er nog niet is.

**Tests:** build + `--check` groen; unit 23/23; browser 36/36 (nieuw: kaart direct na Mattheüs en binnen twee schermhoogtes na de opening op mobiel, geen ‘voorbereiden’ of opvangbelofte op de belangrijkste pagina’s). Korte visuele controle 375 en 1440 px.

## Kerken, zondagochtend en ‘niet benaderd’ (2026-11-27)

**Opdracht Martijn:** een geplakte opdracht (zondagochtend interactief + extra’s) plus: de kerken onder elkaar zijn te lang en onoverzichtelijk; het kaartje moet duidelijker, klikken moet naar de juiste kerk, niets dubbel. Daarna: ‘nog niet benaderd’ mag niet online (de kerken blijven er wel op: openbare standaardinformatie, prima om genoemd te worden), en de zondagochtend nog visueler, interactiever en met beweging.

**Branch:** `claude/kerken-en-zondagochtend` (gepusht, niet gemerged, niet uitgerold). **Samengevoegd met `main`** (werk van Codex op 27-11: kaart, agendacontrole, modus ‘overzicht’). Zie ‘Samenvoegen met main’ hieronder.

**Gedaan**
- Kerken: één kaartje per kerk (plaats, traditie, alle vaste zondagsdiensten, kinderen/oppas/online) op de homepage en op `/kerken/`; de hele kaart is klikbaar en leidt naar een **eigen pagina per kerk** (`/kerken/<id>/`) met alle details. Details staan nergens anders meer. Oude ankers `/kerken/#id` werken nog. Filter ‘Dienst op zondagochtend’ erbij. Op een telefoon compactere kaartjes (homepage-sectie 3061 → 2235 px).
- Zondagochtend: tijdlijn die meegroeit bij het scrollen; per stap ‘Dit kan / Dit hoeft niet’; keuzes voor muziek (orgel/piano/band), gezelschap (alleen/met iemand/met kinderen) en bij de koffie ‘blijven of naar huis’; **getekende kerkzaal** (SVG uit code, `src/lib/zondag-scene.mjs`) waarin ‘jij’ in goud de ochtend meeloopt; stippen om naar een moment te springen; op de telefoon blijft de zaal bovenaan staan, op desktop staat hij naast de tijdlijn. Zonder JS een gewone lijst; bij ‘minder beweging’ geen animaties.
- ‘Nog niet benaderd’ en ‘doen (nog) niet mee’ overal weg (kaartjes, kerkpagina’s, conceptbalk, kerkenlijst, homepage, Over ons). Conceptbalk nu: ‘Conceptversie · Deze site is nog in ontwikkeling. De gegevens van de kerken komen van hun eigen websites.’ Het label bij de geloofsbasis (‘door geen enkele kerk goedgekeurd’) is bewust gebleven.
- Zwevende knop ‘Vind een kerk’ op de telefoon (alleen homepage, weg bij de opening, de kerken en de voet).
- Verspringende pagina opgelost: het mobiele menu stond open tot het script laadde (Lighthouse CLS 0,29 → 0). Klein script `js/vroeg.js` in de kop zet de klasse `js` vóór de eerste weergave.

**Bewust niet gedaan:** ‘komende zondag’-weergave (de gegevens zijn weekpatronen; per datum wijken kerken af, bv. Opstandingskerk 27-12 om 11.00 uur); zoekveld bij de vragen (7 vragen, voegt weinig toe); extra aria-live bij ‘Wat houdt je bezig?’ (dat zijn al native uitklappers, toegankelijk zonder extra code); horizontale tijdlijn op desktop (uitklappers in een horizontale rij lezen slecht; de zaal staat ernaast).

**Tests (27-11):** build + `--check` groen; unit 19/19; browser 39/39 (nieuw: kerkkaartjes en kerkpagina’s, zondagochtend met zaal en keuzes, zwevende knop, geen ‘niet benaderd’; axe op alle pagina’s × 6 breedtes, toetsenbord, zonder JS, minder beweging). Omvang: site.js 4,6 → 6,3 kB gzip, site.css 11,6 → 14,8 kB gzip (+4,9 kB samen).
**Lighthouse (mobiel / desktop):** vóór: home 95/100, kerken 91/100 (prestaties); toegankelijkheid 100, best practices 100. Na: home 93/100, kerken 91/100, kerkpagina 96; toegankelijkheid 100, best practices 100. SEO 69 overal, alleen door de bewuste noindex van de conceptversie.
**Niet getest:** Safari/Firefox, echte schermlezer, echte telefoon.

**Nieuwe teksten ter controle (in `src/pages/home.mjs`, gemarkeerd):** tijden per stap (‘Een paar minuten van tevoren’, ‘Het begin’, ‘Na ongeveer een kwartier’, ‘Tegen het eind’, ‘Na ongeveer een uur tot anderhalf uur’); ‘Dit kan / Dit hoeft niet’ per stap (o.a. collecte: ‘Geven mag, doorgeven is ook goed’); muziekteksten orgel/piano/band; tips alleen/met iemand/met kinderen; ‘En jij? Ik blijf even / Ik ga naar huis — Allebei is goed’; eindstap ‘Probeer het een keer’; in de tekening ‘welkom!’ en ‘tot ziens!’. Op de kerkpagina: ‘Liever niet alleen? … Iemand van de kerk wacht je dan op of zit naast je.’

**Open:** V-020 (keuzehulp met postcode of inhoud), V-021 (productie: alle kerken tonen). **Volgende stap:** Martijn bekijkt; bij akkoord mergen naar `main` en de preview bijwerken.

## Verder werken met een ander GitHub-account

De openbare repository `MartijndBesten/Komnaardekerk` en branch `main` bevatten de broncode, kerkgegevens, kaarten, gebouwde bestanden en GitHub Actions. De website draait op [het bestaande adres](https://komnaardekerk.martijndenbesten.com/) met `noindex`. Openbare livecontrole op 27 november 2026 bevestigde commit [3d050bc4](https://github.com/MartijndBesten/Komnaardekerk/commit/3d050bc4), het bijgewerkte welkomstblok en de kaart met 14 kerkpunten op mobiel en desktop. Zie de [geslaagde uitrol](https://github.com/MartijndBesten/Komnaardekerk/actions/runs/45989981479). De eerdere fout bij Cloudflare-authenticatie is opgelost voor de bestaande GitHub-omgeving.

- Lezen en klonen kan zonder uitnodiging. Voor pushen naar deze repository en het starten van de uitrolworkflow heeft het andere account schrijfrechten nodig. De repositorybeheerder kan het account uitnodigen via **Settings → Collaborators**. Controleer ook eventuele goedkeuringsregels van de GitHub-omgeving.
- Begin bij `README.md` voor bouwen, testen en inhoud beheren. De kaartpunten staan in `src/lib/kerkenkaart-data.json`. Controleer bij een nieuw of gewijzigd bezoekadres ook het bijbehorende kaartpunt.
- Het Cloudflare-token blijft opgeslagen als GitHub-omgevingssecret. Bij een verhuizing naar een andere repository moet een beheerder de omgeving en haar secret daar opnieuw instellen.

## Uitrol op verzoek

De GitHub-omgeving `kerkoverzicht-preview` heeft het Cloudflare-secret voor het bestaande previewadres. Via **Wekelijkse kerkagenda → Run workflow → publiceer_preview** kan de geteste versie op `main` worden gepubliceerd, ook als de broncontrole geen inhoud heeft gewijzigd. Deze keuze zet de wekelijkse automatische uitrol niet aan.

## Kaart en homepage op 27 november 2026

De kerkenpagina heeft een kaart voor Houten en een kaart voor de dorpen met veertien genummerde kerkvermeldingen. De kaarten gebruiken de BRT-achtergrondkaart van Kadaster/PDOK en BAG-adresposities. Bij de EGH wijst het punt naar de Kamillehof, waar de ingang ligt volgens de kerk. De Pleinkerk staat bij Plein 27 met BAG-postcode 3991 DL. Het welkomsblok op de homepage is ingekort, gecentreerd en kleiner gemaakt. Het logo en de interactieve woorden zijn behouden.

## Actualisatie 27 november 2026

- Bezoekersversie `overzicht` met noindex, zonder ontwerppagina, deelnamelabels, interne geloofsbasis en demonstratieformulier. De route voor contact loopt via de kerk. Mattheüs 11:28 staat als eigen weergave met bronlink op de site.
- Bevestigde bezoekgegevens toegevoegd voor Maranatha Gemeente Houten, Hervormde gemeente Schalkwijk en ’t Goy en Hervormde gemeente Tull en ’t Waal en Honswijk. Bestaande bronnen voor de door Gerard genoemde kerken gecontroleerd en waar nodig bijgewerkt. Sudanese Gospel Mission vermeldt Houten op de eigen website. Er is geen actuele bevestiging van diensten bij de Bogermanschool gevonden. De gegevens blijven in het interne verificatieoverzicht.
- Vier kerstactiviteiten van PJ23 toegevoegd. Enkele verstreken of onzekere aankondigingen verwijderd uit het zichtbare overzicht. Zie contentbestanden voor bronnen en data.
- Wekelijkse monitor en GitHub Actions toegevoegd. Lokaal zijn bevestiging, dubbele invoer, annulering, verlopen data, feedformaten en bronfouten getest. De scan tegen openbare bronnen haalde 62 van 64 bronnen op, met 38 signalen ter beoordeling. Zie `docs/MONITORING.md`.
- Er is geen openbaar DNS-record voor komnaardekerk.nu gevonden. De Cloudflare-API weigerde de authenticatie bij het opvragen van de bestaande zone. De preview bleef op versie 8182ecb7. Voor de formele lancering blijven de naam en contactgegevens van de verantwoordelijke (V-002), gebruiksrechten voor de NBV21 (V-003), domein (V-005) en formele deelnametoestemming open.

## Oude domeinnamen en veiligheid (2026-11-16)

**Context van Martijn:** geloofinhouten.nl is jaren geleden door iemand anders opgezet en gehackt; geloveninhouten.nl is 2–3 jaar geleden ontstaan rond de activiteitenmarkt; Martijn beheert die sinds kort. Donderdag overleg; daarna wil Martijn deze site naar de kerken sturen. Contactgegevens van derden staan bewust niet in deze repository.

**Bevindingen (alleen kijken, niets geprobeerd, 16-11-2026):**
- geloveninhouten.nl (WordPress 7.1.4, Elementor, Astra, PHP 8.4, Hostnet): het enige zichtbare account heeft een e-mailadres als naam, en dat is voor iedereen leesbaar via `/wp-json/wp/v2/users` (de helft van de inloggegevens ligt dus op straat). XML-RPC staat aan; `readme.html` en `license.txt` verraden de versie; geen beveiligingsheaders; diverse starterplug-ins (zipwp, gutenberg-templates, surerank, nps-survey) die niet nodig zijn. TLS in orde (Let’s Encrypt, geldig tot 21-01-2027). Geen statistiekplug-in: bezoekersaantallen van september zijn uit WordPress niet te halen.
- geloofinhouten.nl: opnieuw geregistreerd op 18-06-2026 bij Dynadot (VS), stuurt door naar `kpk-gg.id`. Wie de oude eigenaar was, maakt voor het offline halen niet meer uit: de huidige houder is onbekend.
- komnaardekerk.nl: **bezet sinds 2018** (via Hostnet, gekoppeld aan Wix, toont nu een foutpagina van Wix). Houder afgeschermd. komnaardekerk.nu en komnaardekerk.com geven geen DNS (waarschijnlijk vrij); kom-naar-de-kerk.nl, komnaardekerkhouten.nl en kerkinhouten.nl vrij volgens SIDN.

**Advies aan Martijn (in de chat):** WordPress van geloveninhouten.nl weghalen en het domein laten doorverwijzen (houden, automatisch verlengen); tot dan wachtwoorden en accounts na de overdracht vervangen, updates, onnodige plug-ins weg, XML-RPC uit. Domeinen onder een organisatie met meer beheerders, met automatische verlenging, en de 2–3 voor de hand liggende varianten erbij. Houder van komnaardekerk.nl navragen (mogelijk een eerder kerkelijk initiatief). Zie V-005.

## Verhuizing (2026-11-15): eigen repository

**Vraag Martijn:** de website los van de workbench, in een eigen repository (‘Komnaardekerk repo is er’).

**Gedaan:**
- `MartijndBesten/komnaardekerk` gevuld met de volledige geschiedenis van de map `komnaardekerk/` uit de workbench (`git subtree split`, 29 commits, ongeveer 23 MB). De bestanden staan nu in de root; paden in de oudere rondes hieronder die met `komnaardekerk/` beginnen, gelden dus zonder dat voorvoegsel.
- `PROJECT.md`, `HANDOFF.md` en `VRAGEN.md` meegenomen (stonden in de root van de workbench-branch), plus een eigen `CLAUDE.md` met de werkafspraken voor deze repository.
- Vanuit deze repository gecontroleerd: `npm ci`, build en `--check` groen, unit 19/19, browser 35/35, Worker-bundel gemaakt. Niet opnieuw uitgerold: de live preview (`8182ecb7` uit de workbench) heeft dezelfde inhoud.

**Workbench:** de branch `claude/kom-naar-kerk-website-e9e7sq` blijft staan als archief, met een verwijzing naar deze repository. `PROJECTS.md` op de workbench wordt alleen door ChatGPT bijgewerkt; de nieuwe plek moet daar nog worden vastgelegd.

**Antwoorden Martijn (15-11):** ‘Foto’s niet doen’ (V-019 verwerkt: geen foto’s van geloveninhouten.nl). ‘Ik blijf eigenaar voorlopig’ (V-002 deels beantwoord: Martijn is voorlopig eigenaar en verantwoordelijke; naam en contactadres op de site nog te kiezen). Niets aan de site veranderd.

**Volgende stap:** Martijn: naam en contactadres voor ‘Over ons’ en de privacyverklaring (V-002); toestemming NBG vóór de lancering. Een volgende uitrol gebeurt vanuit deze repository.

## Ronde 16 (2026-11-15): geloveninhouten.nl bekeken

**Vraag Martijn:** ‘Dit is die andere website, kijk wat hierop staat of je er iets van kunt gebruiken. Ik heb toestemming.’

**Wat er staat (WordPress/Elementor, gepubliceerd 29-08-2025, laatst gewijzigd 24-09-2026):** één pagina met 6 kerken (Sionkerk, Opstandingskerk, EGH, De Lichtboog, Eskol-kerk, Het Kruispunt): diensttijden, adres, link naar website en livestream, per kerk een foto; een flyer ‘Activiteitenmarkt 5 september Het Rond — Geloof, Hoop en Liefde — bezoek de stand van de Houtense kerken — gratis Bijbel’; contactadres missionair@hervormdhouten.nl. Verder alleen de standaardpost ‘Hallo wereld’.

**Vergelijking:** alle zes kerken staan al op onze site, met dezelfde adressen en livestreams. Onze tijden zijn vollediger en actueler; bij Eskol staat daar ‘10.00 en 17.00’, terwijl het eigen rooster een wisselende tweede dienst toont (zie ronde 15). Pleinkerk, de drie RK-kerken en De Rivier ontbreken daar.

**Bruikbaar:** vooral de 6 foto’s (echte mensen in echte kerken; precies wat ontbreekt, V-015). Niet overgenomen: wacht op V-019 (toestemming van de mensen op de foto’s en de fotografen, kinderen, kwaliteit). Niets aan de site gewijzigd.

**Antwoord Martijn (15-11):** geloveninhouten.nl gaat offline; de vraag over de verhouding tussen de sites vervalt. **Open:** V-019 vraag 1 (toestemming foto’s). De foto’s zijn niet in de repository opgeslagen. **Volgende stap:** wil Martijn de foto’s gebruiken, dan de originelen bij de kerken opvragen (met toestemming van de mensen erop) voordat de site verdwijnt.

**Aanvulling 15-11 (vraag Martijn: van wie is geloofinhouten.nl, die is gehackt):** twee verschillende domeinen.
- geloofinhouten.nl: geregistreerd op 18-06-2026 bij Dynadot LLC (VS), houder afgeschermd (‘REDACTED FOR PRIVACY’), achter Cloudflare; stuurt elke bezoeker door naar `kpk-gg.id` (waarschijnlijk een spamsite; niet bezocht). Niet gehackt maar door een onbekende geregistreerd. Route: misbruikmelding bij Dynadot, Cloudflare en SIDN.
- geloveninhouten.nl: geregistreerd op 18-07-2025 via Hostnet B.V., houder afgeschermd; bij de controle van 15-11 geen tekenen van een hack in de pagina. Het contactadres op de site is missionair@hervormdhouten.nl; offline halen kan de houder via zijn Hostnet-account.
- Bron: SIDN-RDAP (rdap.sidn.nl), 15-11-2026. Netwerk van de cloudomgeving ‘Raadkoord’ uitgebreid met rdap.sidn.nl en (www.)geloofinhouten.nl (met akkoord); web.archive.org is geweigerd, dus de geschiedenis van geloofinhouten.nl vóór juni 2026 is niet bekeken.

**Verwijzing naar Bijbelreis en Raadkoord (vraag Martijn, 15-11):** onderaan elke pagina een blok ‘Ook ontdekken’ met Bijbelreis (bijbelreis.nl, atlas voor kinderen en ouders) en Raadkoord (raadkoord.nl, samen christelijke liederen raden); gegevens in `content/site.json` (`verwant`). Alleen links, geen samenwerking of gegevensuitwisseling. Nieuw browserscenario; 35/35 groen, 19/19 unit. **Live gezet** op 15-11 na ‘Zet live’ van Martijn: `/versie.json` meldt `8182ecb7` (schoon), livecontrole 32/32 groen, beide links aanwezig. Herstelpunt `.uitrol/vorige-versie.multipart`. Toelichting: ‘Raadkoord’ is ook de naam van de cloudomgeving van deze sessie (netwerkinstellingen); dat heeft niets met de website Raadkoord te maken. Netwerk uitgebreid met (www.)bijbelreis.nl (met akkoord) om de site te kunnen lezen.

## Ronde 15 (2026-11-14): alle kerkdiensten en Mattheüs 11:28

**Opdracht Martijn:** alle reguliere diensten tonen (niet alleen de ochtenddienst), onderscheid tussen vaste, maandelijkse/bijzondere en wisselende diensten, alleen bevestigde gegevens; Mattheüs 11:28 behouden op een zichtbare plek op de homepage, als gemarkeerde parafrase tot vertaling en rechten rond zijn; daarna: eigen repository.

**Kerkdiensten**
- `content/kerken.json`: elke dienst heeft nu `naam`, `toelichting`, `soort` (`regulier` | `wisselend` | `bijzonder`); `omschrijving` en `agenda` zijn vervallen (geen dubbele gegevens: de agendaknop volgt uit `soort`). Nieuw per kerk: `rooster.url` (actuele agenda) waar die afwijkt van de website. De build controleert soort, naam en dubbele diensten.
- Kerkenpagina: per kerk drie groepen (‘Elke week’, ‘Wisselende tijden’, ‘Maandelijks of bijzonder’) en altijd de regel ‘Tijden kunnen afwijken … Bekijk de actuele agenda’. Homepage: per kerk alle vaste zondagsdiensten (‘Zondag 09.30 en 16.15 uur’). Er zijn geen aparte pagina’s per kerk; elke kerk is een blok op `/kerken/`.
- Alle 11 kerken op 14-11-2026 op de eigen website gecontroleerd (bronnen per kerk in `kerken.json`, eerste bron = de pagina met de diensttijden). Bevestigd zonder wijziging: Sionkerk (9.30 en 16.15), Opstandingskerk, De Lichtboog (9.30 en 11.30), Het Kruispunt (10.00 en 16.30), EGH, De Rivier, Schalkwijk, ’t Goy.
- Gecorrigeerd: **Eskol-kerk** (tweede dienst stond vast op 17.00 uur; het rooster laat elke zondag een tweede dienst op wisselende tijd zien, 16.00 tot 19.00 uur → `wisselend`, kenmerk ‘middag’ toegevoegd); **O.L.V. Houten** (dinsdag 19.00 uur is niet wekelijks → `wisselend`; meditatieve viering = tweede zaterdag van de maand; Taizégebed woensdag 18.45 uur toegevoegd, niet wekelijks); **Pleinkerk** (‘soms 9.30 uur’ geschrapt: staat niet meer op de site); **Opstandingskerk** (verlopen datum bij de peuterviering weg; vesper op woensdag 19.30 uur in advent en Veertigdagentijd toegevoegd); **De Rivier** (gebedsavond is wekelijks, zonder tijd op de site).
- Niet bevestigd, dus niet opgenomen: zomertijd De Lichtboog (site spreekt zichzelf tegen: 10.00 of 10.30 uur); ‘in de regel 17.00 uur’ bij Eskol (bij eigen controle niet teruggevonden).

**Mattheüs 11:28**
- Eigen sectie direct onder de opening van de homepage (`section.uitnodiging`), groot en rustig, met het beeldmerk erboven. Ook nog op ‘Waarom naar de kerk?’ en ‘Het geloof’.
- Tekst: na de keuze van Martijn voor de NBV21 (14-11) het letterlijke citaat ‘Kom allen bij Mij, jullie die vermoeid zijn en onder lasten gebukt gaan, Ik zal jullie rust geven.’ met ‘NBV21 © 2021 Nederlands-Vlaams Bijbelgenootschap’ en ‘lees verder op debijbel.nl’. Terug naar de eigen weergave kan met `bijbel.weergave: parafrase`. Schrijfwijze overal ‘Mattheüs’ (de NBV21 zelf schrijft ‘Matteüs’).
- **Gevonden fout:** de tekst die als ‘NBV21 ©’ op de site stond, was niet de NBV21-tekst. Exacte NBV21- en HSV-tekst zijn gecontroleerd en staan in `content/site.json` (`bijbel.vertalingen`). Keuze en toestemming: V-003. De productiepoort blijft dicht tot `bijbel.gecontroleerd: true`.
- ‘Wie is Jezus?’ op de homepage is daardoor opnieuw ingedeeld (kop links, tekst rechts); inhoud ongewijzigd.

**Tests (14-11-2026):** build + `--check` groen; `node --test` 19/19; `node scripts/test-browser.mjs` 34/34 (twee nieuwe scenario’s: alle kerkdiensten op mobiel en desktop; Mattheüs 11:28 zichtbaar en gemarkeerd); `TEST_BUNDEL=1` 34/34 (de bundel voor de preview werkt). Schermafbeeldingen op 390 en 1280 px bekeken.
**Uitrol (akkoord Martijn, 14-11-2026: ‘Ja bijwerken’):** preview bijgewerkt via `scripts/uitrol-preview.mjs`; alleen het Worker-script vervangen, geen DNS-wijziging; herstelpunt `.uitrol/vorige-versie.multipart`. `/versie.json` meldt `84976e07` (schoon). Livecontrole `TEST_BASE_URL=… node scripts/test-browser.mjs`: **31/31** (de 3 formulierscenario’s met de nep-mailserver draaien alleen lokaal). Niet getest: Safari/Firefox, schermlezer.

**Eigen repository (V-018):** Claude mag in deze sessie geen repository aanmaken. Voorbereid en getest: `git subtree split --prefix=komnaardekerk` levert een losse geschiedenis (25 commits) met alleen de websitemap. Na het aanmaken van een lege repository door Martijn: die geschiedenis pushen, `PROJECT.md`/`HANDOFF.md`/`VRAGEN.md` en een eigen `CLAUDE.md` toevoegen, de uitrol vanuit de nieuwe repository testen. Let op: `ontwerpen/` en `voorstellen/` (oude ontwerprondes) gaan mee tenzij Martijn ze wil achterlaten.

**Bouwstenenbibliotheek:** geen nieuwe of gewijzigde bouwstenen in deze ronde.

**Open:** V-018 (Martijn maakt de repository aan; daarna zet Claude de website over), toestemming NBG vóór de lancering (LANCERING.md), V-013, V-005 en de overige open vragen. V-003 verwerkt (NBV21).

**Volgende stap:** Martijn maakt de lege repository aan en koppelt die aan Claude; daarna overzetten en de uitrol vanuit de nieuwe repository testen.

## Ronde 14 (2026-11-10): spandoek op de gevel, beter gemaakt

**Vraag Martijn:** ‘Iemand had al een voorbeeld gemaakt. Maak jij het spandoek op de kerk eens beter’ (voorbeeldfoto met ‘Vermoeid?! KOMNAARDEKERK.NU’ in de lichtbak).

**Gedaan:** `ontwerp/spandoek/spandoek.mjs` maakt het spandoek in de huisstijl van Het raakpunt, 5,6:1 (de verhouding van het bord in de voorbeeldfoto), in een donkere en een lichte versie: ‘Moe?’ (Newsreader, iets aangedikt voor afstand) → stralend beeldmerk → ‘komnaardekerk.nu’ (Atkinson, ‘.nu’ in goud/terracotta). `montage.py` zet het in een voorbeeldfoto (foto en montage niet in git: herkomst en rechten onbekend). Na opmerking van Martijn (bord stak boven het dak uit en was geen rechthoek in perspectief): de montage gebruikt nu de vier gemeten hoekpunten van het voorbeeldbord. Advies bijgesteld: op dit gebouw overdag de lichte versie (valt meer op boven de donkere laagbouw); de donkere alleen als de bak ’s avonds verlicht is.

**Teksten van de bedenker van het voorbeeld (vraag Martijn):** `node ontwerp/spandoek/spandoek.mjs 'Vermoeid?!' 'KOMNAARDEKERK.NU'` maakt de versie met zijn woorden en zijn indeling (woord boven, adres eronder, beeldmerk rechts), in de huisstijl: `spandoek-vermoeid-{donker,licht}.png`. Welke tekst het wordt (‘Vermoeid?!’ of ‘Moe?’) is nog niet gekozen.

**Auto’s uit de foto (vraag Martijn):** met `ontwerp/spandoek/foto-opschonen/` (maskers + weg, berm en vluchtheuvel opnieuw opgebouwd uit gemeten lijnen; geen AI-model, een gedownload model werd door de veiligheidscontrole van de sessie geweigerd). Resultaat alleen als impressie aan Martijn gestuurd, niet in git.

**Let op (niet opgelost, besluit Martijn):** komnaardekerk.nu is nog niet geregistreerd en de site is nog concept (V-005): niets laten drukken voordat domein en productiesite er zijn. Toestemming van de kerk en mogelijk een vergunning voor gevelreclame bij de gemeente zijn niet gecontroleerd. Het definitieve drukbestand (vector-PDF op ware grootte, met afloop) pas als de maat van de lichtbak bekend is. Eigen adres per woord (/moe/) hangt aan V-013.

## Ronde 13 (2026-11-09): logo definitief, website in de nieuwe stijl

**Akkoord Martijn:** ‘Top. Ga nu door.’ Het logo ‘Het raakpunt’ is definitief (docs/LOGO.md).

**Gedaan in de echte site:**
- `src/lib/logo.mjs` vervangen door het nieuwe merk (stralend, vlak, één kleur, liggend, staand, woordmerk, icoon); `scripts/merk.mjs` maakt 20 SVG’s, favicon/app-icoon/PNG’s en een nieuw deelbeeld (og:image). Oude concepten (`src/static/merk/concepten/`) en lijnillustraties (`src/lib/lijnen.mjs`) verwijderd; waar decoratie nodig is staat het vlakke beeldmerk.
- `content/woorden.json` (11 woorden, B2, met Bijbelgedachte ‘vrij naar …’, uitleg over de kerk, hulp waar nodig en een eigen vervolgstap) vervangt `content/gevoelens.json`. Build controleert velden en eist ‘vrij naar’ zolang V-003 open is.
- Homepage: warm donkere hero met het stralende merk en een rustig wisselend woord (pauze, ander woord, stil bij focus en bij minder beweging; klik opent de keuze), ‘In het kort’ (wat is dit, voor wie, wat vind je, waar kun je heen), ‘Wat houdt je bezig?’ met 11 uitklapbare woorden en drie vaste vervolgstappen (Ontdek Jezus, Wat gebeurt er in de kerk?, Vind een kerk), Je hoeft niets, Wie is Jezus?, kerkdienst, kerken, activiteiten, samen, slot.
- Stijl: tokens op het warme palet (papier, warm donker, wijnrood, terracotta, goud alleen in het licht); knoppen wijnrood; bogen vervangen door een zachte hoek; `/ontwerp/` herschreven rond het nieuwe merk. Overige pagina’s ongewijzigd in inhoud.
- Docs: `docs/LOGO.md` (definitief), `docs/MERK.md` (geschiedenis), README.

**Tests:** build + `--check` groen; `node --test` 19/19; `node scripts/test-browser.mjs` **33/33** (nieuw scenario voor de wisselende woorden; ‘minder beweging’ test nu de stilstand); `TEST_BUNDEL=1` zie hieronder. Gevonden en hersteld: contrast van stapnummers en het label ‘voorbeeld’ (terracotta → donkerder), tekstknoppen in de hero onzichtbaar (kleur), `dd`-inspringing, axe scande midden in de woordovergang (test pauzeert nu eerst).
**Niet getest:** Safari/Firefox, echte schermlezer, lezers uit de doelgroep.

**Uitrol (met toestemming van Martijn, 2026-11-09):** preview vervangen via `node scripts/bundel.mjs && node scripts/uitrol-preview.mjs komnaardekerk.martijndenbesten.com`. Alleen het Worker-script is vervangen; het subdomein was al gekoppeld, dus geen DNS-wijziging. Herstelpunt van de vorige versie: `.uitrol/vorige-versie.multipart`.

**Livecontrole:** `/versie.json` meldt commit `1924213a` (schoon). `TEST_BASE_URL=https://komnaardekerk.martijndenbesten.com node scripts/test-browser.mjs`: **30/30** (12 pagina’s × 6 breedtes met axe, 404, alle scenario’s; de 3 formulierscenario’s met de nep-mailserver draaien alleen lokaal en waren daar groen). Headers: `noindex`, `no-transform`, strikte CSP. Merkbestanden, favicon en deelbeeld geven 200.
Gevonden bij de livecontrole en hersteld: het deelbeeld (`.jpg`) werd als `application/octet-stream` geserveerd; JPEG/WebP toegevoegd aan de bestandstypen van de Worker en de lokale server (commit `1924213a`), opnieuw uitgerold en gecontroleerd (`image/jpeg`).
**Bekend, bewust niet gewijzigd:** `og:image` en canonical wijzen naar `komnaardekerk.nu` (het beoogde domein). Zolang dat domein niet bestaat, toont een gedeelde previewlink geen afbeelding. Wordt vanzelf goed bij de lancering (V-005).

**Open:** V-003 (NBG: letterlijke Bijbelteksten), V-013 (telling per spandoekadres), V-015 (Martijn vraagt toestemming voor foto’s). V-017 verwerkt.

**Na afloop (Martijn):** `/ontwerp/` ingekort: alleen het logo en de uitleg; de zin over twaalf rondes, de versies, kleuren, letters en regels zijn eraf (staan nog in `docs/LOGO.md`). Lokaal 33/33, live 30/30, live commit `73ed337c`.

**Volgende stap:** Martijn bekijkt de preview op telefoon en desktop; daarna de open vragen (V-002, V-003, V-005, V-008) en de toestemming voor foto’s.

## Ronde 12 (2026-11-09): laatste perfectionering logo

**Opdracht Martijn:** ‘Laatste perfectionering graag!’
**Gedaan:** `ontwerp/logo/definitief.mjs` (taps toelopende armen via echte boogberekening, licht iets sterker omhoog, gouden lichtpunt als punt, woordmerk Newsreader liggend en staand, vlakke versie, één kleur, favicon, kerstoptie). `exporteer.mjs` schrijft 14 SVG’s + PNG’s naar `ontwerp/logo/definitief/` (plus favicon 32/16). Gebruiksregels: `docs/LOGO.md`. Presentatie: https://claude.ai/artifact/Lxn1GRCacpT8DW4ZctiBDQ (versie 6). Gecontroleerd: staand logo compleet, mono stevig, favicon leesbaar op 16 px.
**Volgende stap:** laatste akkoord van Martijn op het logo; daarna de website in deze stijl (merk en kleuren overnemen in `ontwerp/`, dan `src/`), tests, bundel, preview vervangen (V-017 vervangt dan ‘Ontmoeting’ door ‘Het raakpunt’).

## Ronde 11 (2026-11-09): Het raakpunt, hemels stralend

**Feedback Martijn:** ‘Veel meer licht ertussen! Echt hemels stralend. Trek alles uit de kast.’
**Gedaan:** `ontwerp/logo/raakpunt2.mjs`: `hemels()` met gelaagd licht vanuit het raakpunt (radiale gloed met verloop, brede bundels, krans van 72 fijne stralen met deterministische variatie, lange hoofdstralen, witgouden kern, sterretjes), armen in het licht; parameter `sterkte` (1 en 1,35 getoond). `hemelsKlein()` vlak zonder verlopen voor favicon/app-icoon. Presentatie: https://claude.ai/artifact/Lxn1GRCacpT8DW4ZctiBDQ (versie 4).
**Feedback Martijn (vervolg):** ‘Losse sterretjes niet (misschien alleen met kerst).’ Verwerkt: sterretjes standaard uit, optie `kerst: true` voor de kersttijd (apart blok in de presentatie, versie 5).
**Let op:** verlopen en detail vragen voor spandoek/borduurwerk/één kleur de vlakke versie; nog te maken in één kleur na akkoord.
**Volgende stap:** Martijn kiest sterkte en aanpassingen; daarna definitieve logobestanden (SVG kleur, vlak, mono, favicon, woordmerk) en dan pas de website.

## Ronde 10 (2026-11-09): Het raakpunt, warme kleuren

**Keuze Martijn:** richting 3 (Het raakpunt) uit ronde 9, ‘alleen dan andere, warmere kleuren’.
**Gedaan:** `ontwerp/logo/raakpunt.mjs`: warm palet (donker #2A1B1E, ivoor, wijnrood #7A2E3B God, terracotta #C9733F mens, licht #F6D98A, goud #D9A85A); zwaardere armen die het vlak vullen; licht alleen in de open sectoren boven en onder de kier. Drie varianten: Doorbraak (twee waaiers), Kern (zachte lichtkern, geen stralen), Opgaand (advies: licht stijgt omhoog). Eerste poging met taps toelopende armen mislukte (bogen kwamen niet samen) en is vervangen door eenvoudige zware bogen. Verkenningspagina versie 3: https://claude.ai/artifact/Lxn1GRCacpT8DW4ZctiBDQ.
**Aandachtspunt:** op 16 px leest het gebaar als een krul; na de keuze een aparte kleine versie maken.
**Volgende stap:** Martijn kiest variant en eventuele aanpassing van kleur/dikte; daarna definitieve logobestanden (SVG kleur, mono, favicon, woordmerk).

## Ronde 9 (2026-11-09): logo volwassener, met stralend licht

**Feedback Martijn:** ‘Maak het volwassener. Stralend licht.’
**Gedaan:** drie richtingen in `ontwerp/logo/verkenning2.mjs`: Stralende ontmoeting, Opkomend licht (advies), Het raakpunt. Palet nacht #141A2E, ivoor, blauw #2B4A7A (God), aarde #8C4A32 (mens), licht, goud alleen in fijne stralen; woordmerk in Newsreader. Zelfde verkenningspagina, versie 2: https://claude.ai/artifact/Lxn1GRCacpT8DW4ZctiBDQ.
**Volgende stap:** Martijn kiest; daarna alleen het logo verder uitwerken.

## Ronde 8 (2026-11-09): alleen het logo

**Feedback Martijn op ronde 7:** geen kruis, andere kleuren, creatiever en veel spectaculairder; ‘je gaat veel te snel, we gaan eerst voor alleen het logo’. Foto’s: Martijn vraagt zelf toestemming (V-015 beantwoord).

**Gedaan:** vijf logorichtingen op ‘ontmoeting tussen God en mens’, zonder kruis, in nieuwe kleuren (`ontwerp/logo/verkenning.mjs`): Lichtspel (gekleurd licht dat optelt), Weefsel (fijne lijnen die kruisen), Bijna (naar de Schepping van Adam), Dageraad (poort met banden van violet naar licht), Twee in één (twee bogen, deur van licht). Op donker, licht, met woordmerk en favicon: https://claude.ai/artifact/Lxn1GRCacpT8DW4ZctiBDQ (privé).

**Bewust niet gedaan:** website niet aangepast, niets getest of gepubliceerd buiten de verkenning; ronde 7 (‘Ontmoeting’ met kruis) staat on hold.

**Volgende stap:** Martijn kiest of combineert een richting; daarna alleen het logo verder uitwerken.

## Ronde 7 (2026-11-09): ‘Ontmoeting’ verder uitgewerkt

**Opdracht:** ‘C is het beste. Ontmoeting tussen God en de mens… maar dan nog verder uitgewerkt… helder licht.’

**Gedaan (in `ontwerp/`):**
- Merk ‘Ontmoeting’ (`merk.mjs`): twee in elkaar grijpende deurbogen (God: zee, mens: klei), spitsboog van licht waar ze elkaar raken, kruis op het raakpunt, kleine lichtval; mono positief/negatief, favicon. Kleurvlakversies verworpen (lezen als vlag), hoog-laagvariant getoetst en verworpen.
- Website in de nieuwe stijl: helder papier, zee en klei, Atkinson Hyperlegible Next + Newsreader cursief; hero met groot merk en de lucht boven de Pleinkerk in de spitsboog. Pagina’s, teksten en interactie uit ronde 6 behouden.
- Presentatie: https://claude.ai/artifact/QbkU26ZvYVGJahNJLLYqz4. Samenvatting: `docs/ONTWERP-ONTMOETING.md`.

**Tests:** `node ontwerp/test.mjs` → **15/15 geslaagd** (zelfde scenario’s als ronde 6, nieuwe stijl). Bestaande site ongewijzigd.

**Open:** V-017 (akkoord om te bouwen), V-015 (eigen foto’s), V-003 (NBG), V-013 (telling). V-016 verwerkt.

**Volgende stap:** na ja op V-017 bouwt Claude ‘Ontmoeting’ in `src/` en `content/`, past de tests aan, bundelt en vervangt de preview.

## Ronde 6 (2026-11-09): logo en website afronden

**Opdracht:** verder vanuit ronde 5 (58c7108d) en issue #131. Spandoek valt buiten de opdracht (iemand anders). Focus op logo en website; A/B/C kritisch beoordelen en onderzoeken of de typografie en het kruis van B samengaan met de architectuur en het licht van A; niet automatisch A kiezen. Preview pas vervangen na bevestiging.

**Gedaan (in `ontwerp/`, los van de echte site):**
- Beoordeling A/B/C: A sterk in architectuur/licht maar beeldmerk leest als kast en is niet christelijk; B sterk in letter en kruis maar standaard kerkvenster en koel; C menselijk maar leest als M en vraagt foto’s van mensen. Combinatie B+A gekozen; C valt af.
- Merk ‘Open deur’ (`merk.mjs`): gotisch portaal, deuren open, binnen het kruis; vlak, mono, positief/negatief, drie detailniveaus, favicon; woordmerk Archivo 800 met ruimere woordafstand en baksteenrode punt. Twee varianten met rondboog afgevallen (lezen als grafsteen) en gedocumenteerd.
- Website: home, 11 woordpagina’s, Wie is Jezus?, De eerste keer (protestants/katholiek), Kerken (filters, eerstvolgende dienst, route, agenda), Over. Rustige animaties, mobiel menu, alles zonder JavaScript bruikbaar. Teksten op B2, geen deelname of geloofsinstemming van kerken geclaimd.
- Foto’s: nieuwe Commons-foto’s binnengehaald (Pleinkerk interieur RCE 1960, Pleinkerk weiland, O.L.V. Houten interieur alleen als uitsnede zonder personen, O.L.V. ’t Goy gewelf). Alles CC BY-SA 4.0, bronnen in `ontwerp/foto/BRONNEN.md`.
- Presentatie: https://claude.ai/artifact/Sgpu5aAttrnsBmJbMF2zx4 (privé). Samenvatting: `docs/ONTWERP-OPEN-DEUR.md`.

**Tests:** `node ontwerp/test.mjs` → **15/15 geslaagd** (Chromium): 7 pagina’s zonder overloop op 320/375/390/768/1024/1440 px, axe WCAG 2.2 AA op 390 en 1440, één h1, logo, Denckh.nl en 113 in de footer, alle afbeeldingen laden, geen consolefouten/opslag/externe verzoeken; homepage beantwoordt de vier kernvragen; wisselende woorden; woord kiezen met focus en drie stappen; mobiel menu; tabbladen; filters en agenda; zonder JavaScript; 11 woordpagina’s. Bestaande site: build `--check` en 19/19 unit-tests ongewijzigd groen.
**Hersteld tijdens testen:** dikke boog (vector-effect), menuknop op desktop, logo en menu op 320 px, tijden ongesorteerd, Alpha-tijd afgebroken, rechte apostrof in ’t Goy, claim ‘uit verschillende kerken’ verwijderd, dubbele foto op home.
**Niet getest:** Safari/Firefox, echte schermlezer, lezers uit de doelgroep.

**Open:** V-016 (bevestiging ontwerp), V-015 (eigen foto’s), V-003 (NBG), V-013 (telling). V-011 en V-012 vervallen (spandoek), V-014 verwerkt.

**Volgende stap:** na ja op V-016 bouwt Claude het ontwerp in `src/` en `content/` (zie ‘Na bevestiging’ in `docs/ONTWERP-OPEN-DEUR.md`), past de bestaande tests aan, bundelt en vervangt de preview.

## Ronde 5 (2026-11-08): issue #131 + volledige creatieve herontwerpronde

**Opdracht:** issue #131 (drie echt verschillende concepten zonder AI-uitstraling, studio-onderzoek, screenshots mobiel/desktop/spandoek Sionkerk, B2-teksten) samen met Martijns brief ‘volledige creatieve herontwerpronde’. Beide gelezen als één opdracht. Martijn: spandoeken nog niet allemaal uitwerken (‘de website moet gewoon kloppen’), dus per concept alleen MOE? op de Sionkerk plus een beoordeling van de woorden voor buiten.

**Gedaan (alles in `ontwerpen/`, los van de echte site):**
- Studio-onderzoek: EIGA, Mayra & Sam en Mainstudio gelezen; Studio Hendriksen (certificaatfout) en de GZB-case van Mandelo (doorverwijzing) niet bereikbaar. Hiervoor heb ik met jouw goedkeuring vijf studiodomeinen toegevoegd aan de netwerkinstellingen van omgeving ‘Raadkoord’.
- Drie merken, plat en schaalbaar met favicon (`merken.mjs`): A Portaal, B Kruisvenster, C Ontmoeting. Woordmerken als letterpaden.
- Homepage per concept met: wisselende woorden (één tegelijk, pauze bij hover/focus, knoppen ‘Ander woord’ en ‘Pauze’, stil bij minder beweging), ‘In het kort’ (wat is dit, voor wie, wat kun je doen), 11 woorden met paneel (herkenning, hoop met vrij weergegeven Bijbeltekst, wat je in de kerk kunt verwachten, hulp waar nodig, drie knoppen: Ontdek Jezus / Wat gebeurt er in de kerk? / Vind een kerk), Wie is Jezus?, Wat gebeurt er in de kerk?, alle 11 kerken met tijden en route, footer met Denckh.nl-signatuurlogo. Elk woord heeft een eigen adres (/moe/) dat zonder JavaScript werkt.
- Alle teksten herschreven op B2 en hardop nagelezen (`woorden.json`, `bouw.mjs`).
- Spandoek MOE? + komnaardekerk.nu per concept, montage op de Sionkerk (intern).
- Presentatie met vergelijking en advies (A): https://claude.ai/artifact/MRh7d7gtvXw4JFsu5zwUHa (privé). Samenvatting: `docs/ONTWERPEN-RONDE5.md`.

**Tests:** `node ontwerpen/test.mjs` → **19/19 geslaagd** (Chromium): geen overloop op 320/375/390/768/1440 px (ook per element), axe WCAG 2.2 AA op 390 en 1440, één h1, logo en Denckh-vermelding, geen consolefouten, geen opslag/cookies/externe verzoeken, wisselende woorden (vanzelf, stil bij focus, pauze, ander woord, minder beweging), woord kiezen met focusbeheer en drie vervolgstappen, werkt zonder JavaScript, 33 woordpagina’s. Hersteld tijdens testen: woord in B en C te breed op 320/390 px, kolom in C liep 2 px over op 768 px, ’t Goy ontbrak in de kerkenlijst, kleurverloop in C verwijderd.
**Niet getest:** Safari/Firefox, echte schermlezer, spandoek op ware grootte, lezers uit de doelgroep.

**Niet gedaan (bewust):** live preview niet vervangen (eerst keuze), geen kosten/domein/DNS, geen kerken benaderd, geen issue-reactie geplaatst. Ronde 4 (`voorstellen/`, V-010) is vervangen.

**Open:** V-014 (concept), V-015 (foto’s binnen en van mensen), V-011 (Sionkerk-foto), V-003 (NBG), V-013 (telling per spandoekadres).

**Volgende stap:** Martijn kiest (V-014). Daarna Claude: gekozen concept in `src/` en `content/` bouwen, bestaande 19 unit- en 32 browsertests uitbreiden, bundelen en de preview vervangen.

## Ronde 4 (2026-11-08): herontwerp huisstijl, logo, spandoekcampagne en interactie

**Opdracht:** drie echt verschillende richtingen (geen geel/oker, geen deur), spandoek MOE? aan de Sionkerk met varianten, woordbeoordeling, ‘Wat houdt jou bezig?’, ‘Kijk eens binnen’, ‘Mijn eerste kerkbezoek’, eerst voorstellen tonen en niet namens Martijn kiezen. Laatste feedback logo: meer stralen, hemelser, minder simpel getekend.

**Gedaan (alles in `voorstellen/`, los van de echte site):**
- Drie beeldmerken als geometrie uit code (`logos.mjs`): 1 Stralenkrans (kruis in de hoofdstralen), 2 Roosvenster (licht door glas, lood, stralen), 3 De ster (geslepen vierpuntster, gloed, sterretjes). Elk met licht/donker, liggend/staand logo, app-icoon, klein detailniveau voor 16–32 px. Woordmerken als letterpaden (Newsreader, Archivo, Instrument Serif; OFL).
- `levensvragen.json`: 17 woorden met herkenning, vrij weergegeven Bijbelgedachte met vindplaats en debijbel.nl-link, uitnodiging van Jezus, volgende stap, hulpnotitie; per woord spandoek ja/seizoen/nee met onderbouwing; lijst ‘niet gebruiken’.
- Klikbaar prototype in drie stijlen (`bouw.mjs`): hero met wisselend campagnewoord + pauzeknop, woordveld met paneel (zonder JS: eigen pagina per woord = spandoekadres), het goede nieuws in vier zinnen, Kijk eens binnen (protestants/katholiek, stap voor stap, woordenlijst, disclaimer), Mijn eerste kerkbezoek (feitelijke filters, eerstvolgende dienst, OSM-route, agendabestand). Geen opslag, geen analytics.
- Mockups (`mockups.mjs`): 12 spandoeken (4 woorden × 3), uitnodigingskaart voor/achter, poster A3. Montage op de Sionkerk-foto (`montage.py`) alleen intern.
- Presentatie met vergelijking, advies (richting 3, met voorwaarden), woordbeoordeling en evaluatie van de interactie: https://claude.ai/artifact/GuJLnsCB6djkUm2EMU3PKU (privé). Samenvatting: `docs/VOORSTELLEN.md`.
- `scripts/merk_paden.py`: werkt nu ook met lettertypen zonder variabele assen.

**Tests ronde 4:** `node voorstellen/test-prototype.mjs` → **31/31 geslaagd** (Chromium): axe WCAG 2.2 AA op 390 en 1440 px voor 5 pagina’s × 3 richtingen, geen horizontaal scrollen op 320 px, geen consolefouten, geen opslag/cookies/externe verzoeken, woordpaneel met focusbeheer, werkt zonder JavaScript, pauze en ‘minder beweging’, tabs met pijltjestoetsen, stappen, filters, ics-download, alle 51 spandoekadressen. Gevonden en hersteld: `hidden` werd overschreven door `display:grid`, toren niet zichtbaar in de hero (nieuwe liggende uitsnede), lettertypen laadden niet in mockups, lange woorden pasten niet op het spandoek.
**Niet getest:** Safari/Firefox, echte schermlezer, spandoek op ware grootte, lezing door mensen uit de doelgroep.

**Bouwstenen ronde 4:** geen bestaande CODE-bouwsteen voor campagnemockups of levensvragen; B74 (woordmerk uit lettertype) en B38 (visuele controle) hergebruikt. Kandidaat, nog geen kaart: ‘beeldmerk als geometrie uit code met detailniveau groot/klein’ en ‘mockups renderen via Playwright met tekst-passend-maken’. Pas opnemen na gebruik in de gekozen richting.

**Niet gedaan (bewust):** live preview, `dist/` en `content/` van de echte site niet gewijzigd; geen kosten, domein of DNS; geen kerk benaderd; de Sionkerk-foto niet gecommit of gepubliceerd.

**Open:** V-010 (richting), V-011 (foto Sionkerk), V-012 (woorden), V-013 (telling per spandoekadres), plus V-003 (NBG) voor letterlijke Bijbelteksten.

**Volgende stap:** Martijn kiest (V-010). Daarna Claude: gekozen richting doorvoeren in `src/` en `content/` (merk, homepage, levensvragen, kijk binnen, eerste bezoek), bestaande tests uitbreiden, bundelen en de preview bijwerken.

## Huidige stand (v2, live preview)

**Kom naar de kerk.** v2 staat in `` op branch `claude/kom-naar-kerk-website-e9e7sq`.

- **Live als preview:** https://komnaardekerk.martijndenbesten.com. Live draait commit `8182ecb7` (ronde 16), dezelfde commit die getest is (te zien op `/versie.json`).
- **Concept:** de hele site staat op noindex en heeft een duidelijke conceptbalk.
- **Contactformulier:** staat aan de serverkant uit.
- **Status:** dit is geen officieel initiatief. Geen enkele kerk is benaderd, en geen enkele kerk wordt partner of deelnemer genoemd.

## Huidige opdracht

1. v1: eerste concept. Afgerond.
2. Koppelen aan martijndenbesten.com. Afgerond, via een subdomein.
3. **v2** (2026-11-08): uitwerken tot een hoogwaardige site met onderzoek naar kerken en initiatieven, een geloofsbasis, drie logoconcepten, fotografie, een opzet om kerken uit te nodigen en een lanceerlijst. Uitgevoerd binnen de grenzen hieronder.

## Wat is gedaan (v2)

- **Kerkenonderzoek:**
  - 11 kerken gecontroleerd op hun eigen website (8-11-2026): Sionkerk, Pleinkerk, Opstandingskerk, De Lichtboog, Het Kruispunt, Eskol-kerk, Evangelie Gemeente Houten, O.L.V. Houten, De Rivier, H. Michaëlkerk Schalkwijk en O.L.V. ’t Goy.
  - Nog te verifiëren: Hervormd Schalkwijk, ’t Waal en Honswijk, Sudanese Gospel Mission en het Moluks Kerkelijk Centrum (V-009).
  - Overzicht in `docs/KERKEN-OVERZICHT.md`, ruwe gegevens in `docs/onderzoek/`.
- **Initiatieven:** 22 onderzocht. 16 zijn actueel en vallen binnen de afbakening; die staan op de site:
  - Alpha en Alpha Lunch;
  - PROEF!: inloop, jongerenavond, Messy Church en Happy Meal;
  - Eet je mee, Bijbellezen NU, Taizégebed, leeskring, Meer weten over geloven en Adventskring;
  - open maaltijd, koffieochtend, Kidskerk en KinderBijbelClub.
  - Overzicht in `docs/INITIATIEVEN.md`. PROEF! staat er niet als deelnemer bij.
- **Gegevensmodel:**
  - Per kerk: deelnamestatus (kandidaat, belangstelling of deelnemer), toestemming, bronnen, controledatum, contactpersonen (alleen met toestemming) en foto.
  - In productie toont de build alleen deelnemers met toestemming.
  - De productiebuild weigert:
    - gegevens die verouderd zijn (kerken na 90 dagen, activiteiten na 60 dagen);
    - het woord 'partner' bij een kerk die geen deelnemer is;
    - conceptbeelden;
    - een geloofsbasis die nog concept is;
    - een ongecontroleerde Bijbeltekst;
    - een formulier in voorbeeldmodus.
- **Pagina's:**
  - Home, met een nieuwe hero met een echte foto.
  - Waarom naar de kerk?
  - Voor het eerst.
  - Kerken, met filters op plaats, traditie en kenmerk.
  - Ontdek het geloof: het evangelie in vijf delen, de geloofsbasis en veelgestelde vragen.
  - Activiteiten.
  - Samen naar de kerk: voorbereiding, met het formulier ingeklapt als voorbeeld.
  - Over ons: status van het initiatief en hoe kerken kunnen meedoen.
  - Privacy.
  - Ontwerp: alleen zichtbaar in de conceptversie.
- **Geloofsbasis:** concept 0.1 in `docs/GELOOFSBASIS.md`. Geïnspireerd op de Sionkerk (genade, geloof, Christus, Schrift) en verankerd in de Apostolische Geloofsbelijdenis en de belijdenis van Nicea, zodat alle tradities zich erin kunnen herkennen.
- **Merk:**
  - Drie concepten met een gebruikstoets: open deur, portaal en punt-deur.
  - Gekozen: concept A, met de punt uit C. Een eerdere versie las als grafsteen en is aangepast.
  - Alle varianten als SVG met letterpaden, plus PNG's: horizontaal, staand, beeldmerk, woordmerk, donker, zwart, wit, icoon en favicon.
  - Lijnillustraties en voorbeeldtoepassingen (visitekaartje, uitnodiging, poster, social-post) op `/ontwerp/`. Toelichting in `docs/MERK.md`.
- **Fotografie:**
  - Vier echte foto's uit Houten via Wikimedia Commons, CC BY-SA 4.0 met naamsvermelding.
  - De hero is de openstaande deur van de Pleinkerk. Bij het laden zwaait er een getekend deurblad open dat de foto onthult.
  - Geen stockfoto's, geen AI-beelden en geen herkenbare personen.
- **Denckh:** in de voet "Concept en realisatie door" met het officiële signatuurlogo, gelinkt naar https://denckh.nl. Het logo is byte-identiek aan het origineel; de build controleert de hash.
- **Bijbeltekst:** de citeerregels van het NBG zijn gelezen en verwerkt (copyrightvermelding en "lees verder op debijbel.nl"). Toestemming voor missionair gebruik is nog een open besluit (V-003).
- **Domein:**
  - komnaardekerk.nu: DNS geeft NXDOMAIN, dus vrijwel zeker vrij. Er is niets geregistreerd.
  - komnaardekerk.nl: wél geregistreerd door een ander (Wix, geen gepubliceerde site).
- **Documenten:**
  - `KERKEN-UITNODIGEN.md`: volgorde van benaderen, conceptbrief en formulier voor gegevens en toestemming.
  - `LANCERING.md`: alles wat vóór de lancering geregeld moet zijn.
  - Verder `MERK.md`, `FOTOGRAFIE.md` en `GELOOFSBASIS.md`.

## Testresultaten (2026-11-08, cloudsessie, Node 22.23, Chromium)

| Laag | Commando | Resultaat |
|---|---|---|
| Build + controles | `node scripts/build.mjs --check` | **geslaagd** |
| Unit, Worker, poort | `node --test test/*.test.mjs` | **geslaagd** 19/19. Alle 13 mutaties gevangen; de productieversie toont alleen de deelnemer, zonder ontwerppagina en zonder volledige noindex |
| Productiepoort | `npm run poort` | **weigert terecht**: concept, geen deelnemers, Bijbeltekst, geloofsbasis, formulier, verantwoordelijke en contactadres nog open |
| Browser (dist) | `node scripts/test-browser.mjs` | **geslaagd** 32/32 |
| Browser (bundel) | `TEST_BUNDEL=1 …` | **geslaagd** 32/32 |
| **Live preview** | `TEST_BASE_URL=https://komnaardekerk.martijndenbesten.com …` | **geslaagd** 29/29. De 3 scenario's met een nagebootste mailserver draaien alleen lokaal |
| Externe links | `node scripts/controleer-links.mjs` | 41 in orde, 0 fout. 7 niet te controleren vanaf hier door netwerkbeleid of rate-limit: denckh.nl, 113.nl, deluisterlijn.nl, 3× kerkdienstgemist, 1× Commons |

Wat de browserscenario's dekken:
- 12 pagina's op breedtes van 320 tot 1440 px: geen horizontaal scrollen, geen console- of CSP-fouten, axe (WCAG 2.0–2.2 A/AA en best practices).
- Op elke pagina: noindex, conceptbalk, Denckh-vermelding, en alle afbeeldingen laden.
- Geen fictieve gegevens: elke kerk heeft een status, een bron en een controledatum.
- Filters: binnen een groep geldt "of", tussen groepen "en".
- Bijbelcitaat met bronvermelding en verwijzing naar debijbel.nl.
- Formulier in alle standen: voorbeeld, aan, zonder JavaScript en serverkant uit.
- Toetsenbord, menu, tekst op 200 %, minder beweging.
- Privacy: geen cookies, geen opslag, geen verzoeken naar andere domeinen.

Gevonden en hersteld tijdens het testen:
- Een lang e-mailadres maakte de pagina op 320 px te breed.
- De navigatie liep over bij tekst op 200 %.
- Schermlezerteksten in een tabel ontsnapten aan de scrollcontainer.
- Logo-SVG's zonder intrinsieke afmeting liepen buiten hun kader.
- Dubbele alt-tekst op de ontwerppagina.
- Filterkenmerken waren te ruim: "gezin" telde als kinderwerk en "crèche niet vermeld" als oppas.
- Diensten die niet wekelijks zijn, kregen een agendaknop.

**Niet getest of geblokkeerd:**
- Safari en Firefox: alleen Chromium is aanwezig, en een andere browser installeren mag in deze omgeving niet.
- Een echte schermlezer.
- Echte mailverzending: het formulier staat uit.
- Een gebruikerstest met mensen uit de doelgroep.
- Een drukproef van het logo.
- De heldfoto in hoge resolutie: Wikimedia gaf een rate-limit, dus de foto is nu 543 px breed (zie `LANCERING.md`).

## Gewijzigde en nieuwe bestanden (v2, hoofdlijnen)

``:
- `content/`: kerken, initiatieven, geloofsbasis, fotos, site.
- `src/pages/`: waarom, ontdek, activiteiten, samen, over-ons, ontwerp, kerken, home.
- `src/lib/`: logo, lijnen, layout, onderdelen.
- `src/static/`: css, js, `foto/`, `merk/logo/`, `merk/concepten/`, `merk/denckh/`.
- `merk/bron/` en `fotos/bron/`.
- `scripts/`: merk, merk_paden.py, fotos.py, overzicht, controleer-links, build, test-browser.
- `test/`, `docs/`, `dist/` en `README.md`.

In de root: `PROJECT.md`, `HANDOFF.md`, `VRAGEN.md`.

## Omgeving en uitrol

- **Preview bijgewerkt:** alleen het script van de Worker `komnaardekerk-preview`. Het subdomein bestond al, dus er is geen DNS gewijzigd.
- **Netwerkinstellingen:** voor het onderzoek heb ik met jouw goedkeuring hosts toegevoegd aan je persoonlijke cloudomgeving 'Raadkoord': kerkwebsites, Commons, bijbelgenootschap.nl, een zoekmachine en de preview. De zoekmachine gaf een botcontrole; die heb ik niet omzeild en de zoekmachine is niet gebruikt.
- **Niet gedaan:** geen domeinregistratie, geen DNS-wijziging, geen kosten, geen contact met kerken of met PROEF!.

## Open punten

- In `VRAGEN.md`: V-001, V-002, V-003, V-004, V-005, V-006 (vaststelling van de geloofsbasis), V-007, V-008, V-009, (ronde 4) V-013, (ronde 5) V-015 en V-003, V-013 en V-015 (beantwoord: Martijn vraagt zelf). V-010 t/m V-012 vervallen; V-014, V-016 en V-017 verwerkt. V-010, V-011 en V-012 vervallen; V-014 verwerkt.
- De volledige lijst voor de lancering staat in `docs/LANCERING.md`.

## Bouwstenenbibliotheek

Bron: `bibliotheek/BOUWSTENEN.md` op `main` (versie 39) en PR #130.

- **Hergebruikt:**
  - B97: statische site met publicatiepoort.
  - B36: sitemap, robots en metadata.
  - B38: visuele controle.
  - B61: officieel Denckh-logo met hashcontrole.
  - B74: logo uit een lettertype, hier in een Python-variant.
  - B99: uitrol vanuit de cloud.
  - B106: alleen als idee.
- **Gewijzigd:** B97 en B99, in PR #130. Die staat nog niet op main.
- **Kandidaat-nieuw, nu nog geen kaart:** twee patronen, die ik pas opneem na gebruik in een tweede project of na de lancering:
  - 'deelnamestatus + publieke selectie in de build': gegevens van derden pas tonen na hun toestemming;
  - de Python-variant van B74 met HarfBuzz-kerning.

## Volgende stap

1. **Martijn:** bekijk de preview en beantwoord de vragen. Minimaal nodig: V-002 (verantwoordelijke), V-003 (NBG), V-005 (domein) en V-008 (eerste gesprekken).
2. **Kerngroep:** vorm een kerngroep en voer de gesprekken met de kerken. De conceptbrief staat in `docs/KERKEN-UITNODIGEN.md`.
3. **Claude:** antwoorden verwerken, de heldfoto in hoge resolutie ophalen, en een kerk pas op `deelnemer` zetten na haar toestemming.
