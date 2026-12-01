# Kom naar de kerk.

Een informatief overzicht van kerken en kerkelijke activiteiten in Houten en omgeving. Officieel domein: **https://komnaardekerk.nu** (www.komnaardekerk.nu en het oude previewadres komnaardekerk.martijndenbesten.com sturen er met een 301 naartoe). Zolang `site.indexeren` op `false` staat, krijgt elke pagina noindex.

Voor de actuele liveversie, toegang met een ander GitHub-account en uitrol op verzoek, zie [HANDOFF.md](HANDOFF.md).

## Inhoud beheren (zonder code)

| Bestand | Wat |
|---|---|
| `content/kerken.json` | kerken: gegevens, diensten, kenmerken, **deelnamestatus**, bronnen, controledatum, foto |
| `content/initiatieven.json` | missionaire activiteiten; `groep` bepaalt of en waar ze op de site komen |
| `content/geloofsbasis.json` | gezamenlijke geloofstekst (status `concept` tot vastgesteld) |
| `content/fotos.json` | foto's met maker, licentie, bron en uitsnede |
| `content/site.json` | algemene instellingen, Bijbeltekst, contactformulier, hulplijnen |
| `content/logo.json` | betekenis van het logo (vaste tekst, op Over ons; de build eist hem) |
| `content/woorden.json`, `content/vragen.json` | de woorden op de homepage (‘Wat houdt je bezig?’), met Bijbelgedachte en vervolgstappen; praktische vragen |

In modus `overzicht` staan gecontroleerde openbare bezoekgegevens zonder deelnamelabel. Modus `productie` toont deelnemers met toestemming en heeft een aparte publicatiepoort. Zie [de wekelijkse broncontrole](docs/MONITORING.md) voor de verwerking van agenda’s en de uitrol.

## Mappen

| Map | Inhoud |
|---|---|
| `src/pages/` | pagina's: home, waarom-naar-de-kerk, voor-het-eerst, kerken, ontdek-het-geloof, activiteiten, samen-naar-de-kerk, over-ons, privacy, ontwerp (alleen concept) |
| `src/lib/` | layout, onderdelen, `logo.mjs` (het merk ‘Het raakpunt’: alle versies als SVG uit code) |
| `src/static/` | CSS, JS, lettertypen, foto's (webp), merk (`merk/logo/`, `merk/concepten/`, `merk/denckh/`) |
| `merk/bron/` | woordmerk als letterpaden (gemaakt met `scripts/merk_paden.py`) |
| `ontwerp/`, `ontwerpen/`, `voorstellen/` | ontwerprondes 4–12 (voorstellen en logoverkenning); het definitieve logo staat in `src/lib/logo.mjs` |
| `fotos/bron/` | originele foto's (Wikimedia Commons, CC BY-SA) |
| `worker/` | Cloudflare Worker: bundel-Worker voor de site (omleidingen, headers), `/api/contact` (fail-closed) |
| `scripts/` | build, merk, fotos, overzicht, bundel, uitrol-preview, serve, test-browser, controleer-links |
| `docs/` | LANCERING (lanceringschecklist), FEEDBACK (feedbackronde), MONITORING (wekelijkse broncontrole en uitrol), REDACTIE en RUST (verbeterslagen 30-11-2026), teksten/ (volledige tekstoverzichten), LOGO, MERK, FOTOGRAFIE, GELOOFSBASIS, KERKEN-OVERZICHT, INITIATIEVEN, KERKEN-UITNODIGEN, onderzoek/ |
| `dist/` | gegenereerde site; nooit met de hand wijzigen, altijd mee committen |

## Bouwen en testen

```bash
npm install                              # alleen axe-core (toegankelijkheidstest)
node scripts/build.mjs                   # bouwen + controles
node scripts/build.mjs --check           # dist/ actueel? (CI/poort)
npm run poort                            # productiepoort: weigert zolang er conceptinhoud is
node --test test/*.test.mjs              # formulier, reacties van kerken, Worker, headers, publicatiepoort en agenda
node scripts/test-browser.mjs            # eindgebruikersscenario's in Chromium en axe, 320–1440 px
node scripts/controleer-links.mjs        # externe links
```

Merk en foto's opnieuw maken: `node scripts/merk.mjs` (Playwright), `python3 scripts/fotos.py` (Pillow), woordmerkpaden `python3 scripts/merk_paden.py` (fonttools, uharfbuzz).

## Uitrollen (komnaardekerk.nu)

```bash
node scripts/bundel.mjs                                  # dist/ + Worker → één script (geen static-assets-upload nodig)
TEST_BUNDEL=1 node scripts/test-browser.mjs              # zelfde suite tegen de bundel
node scripts/uitrol-preview.mjs komnaardekerk.nu www.komnaardekerk.nu komnaardekerk.martijndenbesten.com
TEST_BASE_URL=https://komnaardekerk.nu node scripts/test-browser.mjs
```

Alle drie de hostnamen hangen als *custom domain* aan dezelfde Worker `komnaardekerk-preview` (naam historisch; geen extra kosten, Free-plan). Het uitrolscript koppelt een hostnaam zelf zodra de zone actief is in het Cloudflare-account (Cloudflare maakt dan het DNS-record en het certificaat). De omleidingen staan in `content/site.json` → `omleiden` en worden uitgevoerd in `worker/omleiding.js`:

- `www.komnaardekerk.nu` → altijd 301 naar `https://komnaardekerk.nu` (pad en query blijven);
- `komnaardekerk.martijndenbesten.com` → 301 zodra het hoofddomein gekoppeld is (variabele `HOOFDDOMEIN_ACTIEF=ja`, gezet bij de uitrol ná de koppeling, zodat het certificaat er eerst is);
- `http://` → `https://`.

**Indexeren aanzetten** (na de gezamenlijke lancering, besluit Martijn): zet in `content/site.json` `"indexeren": true`, bouw, test en rol uit. Dat haalt overal de `X-Robots-Tag: noindex` en `<meta name="robots">` weg. Niets anders nodig. Het script stopt als het domein aan een andere Worker hangt en bewaart de vorige versie (`.uitrol/vorige-versie.multipart`). HTML krijgt `Cache-Control: no-transform`, zodat Cloudflare op deze zone geen Web Analytics inspuit.

## Reactieformulier voor kerken (/meedoen/)

Kerken controleren hun vermelding en geven aan of ze akkoord zijn: https://komnaardekerk.nu/meedoen/ en per kerk `/meedoen/<kerk>/`. Reacties komen in de Durable Object `Reacties` van dezelfde Worker, gaan per mail naar denckh@komnaardekerk.nu (SMTP via Theory7, Secret `SMTP_WACHTWOORD`) en staan in het beveiligde overzicht https://komnaardekerk.nu/beheer/ (inloggen met een eenmalige link per mail). Niets wordt automatisch op de site verwerkt. Instellingen: `content/site.json` → `reacties`. Uitleg, eenmalige instelling, controle en het bericht voor Gerard met alle links: [docs/MEEDOEN.md](docs/MEEDOEN.md).

## Contactformulier

Drie standen in `content/site.json` → `contact.status`: `voorbeeld` (interne demonstratie), `uit` (actuele instelling), `aan`. Pas aanzetten als er een verantwoordelijke organisatie is en de opvolging geregeld is (VRAGEN V-002, V-004); daarna Email Routing + `send_email`-binding, `CONTACT_AAN=ja` en een rate-limit (`wrangler.jsonc`). De Worker is fail-closed.

## Rechten

- Lettertypen Newsreader en Atkinson Hyperlegible Next: SIL OFL 1.1.
- Foto's: Wikimedia Commons, CC BY-SA 4.0; naamsvermelding bij elke foto.
- Bijbeltekst: Mattheüs 11:28 in eigen woorden, met verwijzing naar debijbel.nl. Het letterlijke NBV21-citaat is voorbereid met bron- en rechtenvermelding. Toestemming voor de formele lancering blijft open in VRAGEN V-003.
- Denckh-signatuurlogo: officieel bestand uit `MartijndBesten/denckh`, byte-identiek (hash in de build).

## Onderhoud na de afronding (30-11-2026)

- **Status:** de ontwikkelfase is afgesloten. Wijzigingen alleen na concrete feedback of een fout. Actuele status: `HANDOFF.md`; wat er vóór de lancering nog moet: `docs/LANCERING.md`.
- **Vanzelf:** elke maandag (07:17 UTC) controleert GitHub Actions (`.github/workflows/kerkagenda.yml`) de agenda’s van de kerken, werkt de gegevens bij, test en rolt uit. Handmatig starten kan via Actions → ‘Wekelijkse kerkagenda’ → Run workflow (met ‘publiceer’ aan). Zie `docs/MONITORING.md`.
- **Een wijziging doen:** `content/` of `src/` aanpassen → `node scripts/build.mjs` → tests (zie boven) → PR naar `main` → na merge de workflow starten met ‘publiceer’ aan → `TEST_BASE_URL=https://komnaardekerk.nu node scripts/test-browser.mjs`.
- **Bewaakt door de build:** vaste inhoud (`VERPLICHT` in `scripts/build.mjs`: Mattheüs 11:28, Onze Vader, logo-uitleg en de link ernaartoe), het Denckh-logo (hash), dode links en toegankelijkheidsbasis. Opmaakritme staat centraal in de laag ‘Ritme en rust’ onderaan `src/static/css/site.css`.
