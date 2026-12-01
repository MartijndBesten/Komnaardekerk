# Claude Code-instructies — Kom naar de kerk.

Website van **Kom naar de kerk.**: een uitnodiging van christenen uit Houten, Schalkwijk en ’t Goy om Jezus en de kerk te leren kennen. Officieel domein: **https://komnaardekerk.nu** (geregistreerd door Martijn bij Theory7, 29-11-2026). Het oude previewadres komnaardekerk.martijndenbesten.com en www.komnaardekerk.nu sturen met een 301 door. Zoekmachines: centrale schakelaar `indexeren` in `content/site.json` (nu `false` = noindex tot de gezamenlijke lancering).

Tot 15 november 2026 stond dit project in de map `komnaardekerk/` van `MartijndBesten/martijn-ai-workbench`. De algemene werkafspraken van Martijn blijven gelden; die staan op `main` van die repository (`CLAUDE.md`, `werkwijze/`, `bibliotheek/BOUWSTENEN.md`).

## Bij elke opdracht

1. Lees `PROJECT.md`, daarna `HANDOFF.md`, daarna `VRAGEN.md`. Verwerk vragen met status `beantwoord` en zet ze op `verwerkt`.
2. Voer alleen de gevraagde opdracht uit. Een vraag of besluit van Martijn nodig? Voeg een genummerde vraag toe aan `VRAGEN.md` en verwijs ernaar in `HANDOFF.md`.
3. Werk na afloop `HANDOFF.md` bij: status, datum, wat gedaan is, gewijzigde bestanden, open vragen, volgende stap.
4. Controleer de diff op secrets en persoonsgegevens. Commit met expliciete bestandsselectie en push.

## Vaste afspraken voor deze site

- Verzin nooit gegevens. Kerkgegevens (tijden, adressen, contact) alleen van de eigen website van de kerk, met bron en controledatum in `content/kerken.json`.
- Noem een kerk nooit partner of deelnemer zonder haar toestemming. Publiceer geen geloofsinstemming namens een kerk.
- Geen cookies, geen tracking, geen opslag van keuzes of gevoelens van bezoekers.
- De site is nooit een vervanging voor professionele hulp; verwijs bij zware onderwerpen naar huisarts of hulplijn.
- Geen verzonnen foto’s of AI-personen als echte bezoekers. Foto’s van herkenbare mensen alleen met hun toestemming.
- Bijbeltekst Mattheüs 11:28 staat vast op de homepage (NBV21, letterlijk, met copyrightvermelding en ‘lees verder op debijbel.nl’). Vóór de lancering: toestemming van het NBG.
- Teksten in helder Nederlands, B1/B2. Spaarzaam met ‘gewoon’, ‘je mag’, ‘je hoeft niet’; geen ‘kies er gewoon één’ of ‘geen verkeerde kerk’ (redactie 30-11-2026, zie `docs/REDACTIE-2026-11-30.md`).
- Minder vertellen, meer uitnodigen: elke tekst moet zijn plek verdienen; niets dubbel (tweede verbeterslag 30-11-2026, `docs/RUST-2026-11-30.md`). Afstanden, koppen en regellengte komen uit de laag ‘Ritme en rust’ onderaan `src/static/css/site.css`; los opmaakproblemen daar structureel op, niet per pagina.
- Bijbelparafrases altijd als ‘Eigen woorden, naar …’ in indirecte rede, nooit als citaat; vindplaats in de context controleren.
- Een kerk op de site is ‘vermeld’, niet ‘ondersteunend’; claim geen samenwerking zonder bevestiging.
- **Vaste inhoud die niet mag verdwijnen** staat in `VERPLICHT` in `scripts/build.mjs` (de build faalt anders): Mattheüs 11:28 en het Onze Vader op de homepage, en **de betekenis van het logo op Over ons** (tekst in `content/logo.json`, letterlijk de oorspronkelijke uitleg; geen nieuwe symboliek), met de animatie van het logo, en de link van het logo op de homepage naar die uitleg. Haal niets uit die lijst zonder besluit van Martijn; voeg nieuwe vaste afspraken eraan toe.
- Denckh alleen als bescheiden makervermelding onderaan, met het officiële signatuurlogo (hash wordt in de build gecontroleerd). Nooit in het logo.
- Geen kosten, domeinregistraties, DNS-wijzigingen of externe toezeggingen zonder akkoord van Martijn. Uitrollen naar komnaardekerk.nu via de bestaande GitHub/Cloudflare-uitrol mag binnen een opdracht van Martijn (toestemming 27-11 en 29-11-2026). `indexeren` alleen op `true` na zijn besluit.

- **Reactieformulier voor kerken** (`/meedoen/`, `/beheer/`, `docs/MEEDOEN.md`): reacties nooit automatisch in `content/kerken.json` verwerken; geen openbare lijst van wie wel of niet reageerde; persoonlijke beheeradressen alleen als Secret `BEHEER_EXTRA`, niet in Git. Testreacties alleen met een adres op `.invalid`.

## Bouwen, testen en uitrollen

```bash
npm ci                                   # alleen axe-core (voor de browsertests)
node scripts/build.mjs                   # content + src -> dist/
node scripts/build.mjs --check           # controles; dist/ moet actueel zijn
node --test test/*.test.mjs              # unit
node scripts/test-browser.mjs            # eindgebruikersscenario's in Chromium (mobiel en desktop, axe)
node scripts/bundel.mjs                  # Worker-bundel in .uitrol/
node scripts/uitrol-preview.mjs komnaardekerk.nu www.komnaardekerk.nu komnaardekerk.martijndenbesten.com   # binnen een opdracht van Martijn
TEST_BASE_URL=https://komnaardekerk.nu node scripts/test-browser.mjs   # livecontrole
node scripts/controle-reacties.mjs https://komnaardekerk.nu [--testmail]   # reactieformulier na uitrol
```

Test als eindgebruiker (zie de teststraat in de workbench): echte scenario’s, mobiel en desktop, en rapporteer eerlijk wat niet getest is. `dist/` staat in git; commit het na elke build.
