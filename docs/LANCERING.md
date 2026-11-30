# Lanceringschecklist — Kom naar de kerk.

Stand 30-11-2026: de ontwikkelfase is afgesloten. https://komnaardekerk.nu staat live met noindex, als definitieve versie voor de feedbackronde. Details en achtergrond per punt staan in `VRAGEN.md` (V-nummer).

## 1. Feedback en inhoud

- [ ] Feedbackronde met de kerken én met 3–5 mensen die zelf niet naar de kerk gaan (`docs/FEEDBACK.md`)
- [ ] Theologische meelezing door een pastoor of pastoraal werker en een predikant (V-023)
- [ ] Gezamenlijke geloofskern laten vaststellen door de kerken die meedoen (V-006)

## 2. Rechten

- [ ] Mattheüs 11:28: toestemming van het NBG voor letterlijk citeren (NBV21), of de eigen weergave houden (V-003)
- [ ] Onze Vader: gebruiksrechten van de oecumenische tekst navragen bij de Raad van Kerken (V-022)
- [ ] Activiteiten van andere organisatoren (o.a. PROEF!): akkoord met de vermelding (V-008)

## 3. Organisatie

- [ ] Verantwoordelijke: naam en contactadres op Over ons en in de privacyverklaring (V-002)
- [ ] Welke kerken doen mee en geven toestemming om als ‘ondersteunend’ vermeld te worden (V-001)
- [ ] Welke versie gaat live: alle kerken met openbare informatie (modus `overzicht`, zoals nu) of alleen deelnemende kerken (modus `productie`) (V-021)
- [ ] Contactformulier: blijft uit, tenzij opvolging, ontvanger en bewaartermijn geregeld zijn (V-004)
- [ ] Foto’s van de kerken: voor alle kerken of voor geen, met toestemming (V-007)

## 4. Technisch, op de dag van de lancering

- [ ] `indexeren` op `true` in `content/site.json`, bouwen, testen, uitrollen (README → Uitrollen)
- [ ] Browsertest tegen https://komnaardekerk.nu; Safari (iPhone) en Firefox met de hand
- [ ] Sitemap aanmelden bij Google Search Console (geen tracking nodig)

## Niet nodig voor de lancering (later, alleen na feedback)

Keuzehulp op postcode (V-020), nog te verifiëren gemeenschappen (V-009), hogere resolutie van de openingsfoto, telling per spandoekadres (V-013), drukwerk.

## Al geregeld

- Domein komnaardekerk.nu (Theory7, DNS bij Cloudflare), SSL (verlengt automatisch). www en het oude previewadres sturen met 301 door. Noindex staat op elk adres.
- Hulplijnnummers gecontroleerd (30-11-2026). Commons-foto’s staan met naamsvermelding (CC BY-SA).
- De wekelijkse broncontrole van de kerkagenda’s draait via GitHub Actions; zie `docs/MONITORING.md`.
