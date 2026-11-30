# Vóór de officiële lancering — wat nog geregeld moet worden

De productiepoort (`npm run poort`) bewaakt de technische punten. Deze lijst is breder.

## Organisatie en kerken

- [ ] Kerngroep uit meerdere kerken (docs/KERKEN-UITNODIGEN.md)
- [ ] Verantwoordelijke organisatie (stichting of kerk namens anderen) → privacyverklaring, domeinhouder (VRAGEN V-002)
- [ ] Minstens één, liefst meerdere kerken als `deelnemer` met schriftelijke toestemming en eigen gecontroleerde gegevens (V-001)
- [ ] Gezamenlijke geloofsbasis vastgesteld door de deelnemende kerken (V-006)
- [ ] Afspraak over gelijke presentatie (volgorde wisselt al; foto's voor alle kerken of voor geen)
- [ ] PROEF! en andere organisatoren van activiteiten: toestemming voor vermelding

## Inhoud en rechten

- [ ] Mattheüs 11:28 (NBV21, letterlijk geciteerd): het NBG om toestemming vragen voor missionair gebruik op uitgebreide schaal; daarna `bijbel.gecontroleerd` op true (V-003)
- [ ] Foto's: per kerk een eigen foto met toestemming; hero eventueel afwisselend, zodat niet één kerk (nu de Pleinkerk) het gezicht van het initiatief is (V-007)
- [ ] Commons-foto's: CC BY-SA-naamsvermelding blijft staan; let op 'gelijk delen' bij bewerkte versies
- [ ] Hulplijnnummers (113, De Luisterlijn) controleren op de officiële sites
- [ ] Teksten laten lezen door iemand zonder kerkelijke achtergrond en door iemand van elke traditie
- [ ] Naam: `komnaardekerk.nl` is al geregistreerd door een ander (Wix, geen site). Beslissen of dat een probleem is

## Contact en privacy

- [ ] Wie ontvangt contactverzoeken, verdeling over kerken, reactietermijn, bewaartermijn (V-004)
- [ ] Cloudflare Email Routing + geverifieerd bestemmingsadres, `CONTACT_AAN=ja`, rate-limit-binding (README)
- [ ] Privacyverklaring definitief (verantwoordelijke, termijnen, rechten)
- [ ] Echte proefverzending met toestemming (alleen intern)

## Vóór de lancering afhandelen (besluit Martijn 30-11-2026)

- [ ] V-022: gebruiksrechten van de oecumenische tekst van het Onze Vader (Raad van Kerken)
- [ ] V-023: theologische beoordeling van de geloofsteksten door een pastoor of pastoraal werker en een predikant
- [ ] Feedbackronde volgens `docs/FEEDBACK.md`: kerken én enkele mensen die zelf niet naar de kerk gaan
- [ ] V-003: NBG-toestemming (Mattheüs 11:28 letterlijk) of de eigen weergave houden

## Domein en techniek

- [x] `komnaardekerk.nu` geregistreerd door Martijn bij Theory7 (29-11-2026)
- [x] Zone komnaardekerk.nu in Cloudflare, nameservers bij Theory7; apex en www gekoppeld met certificaat; www en oud adres → 301 (live 29-11-2026)
- [ ] Bij de lancering: `indexeren` op `true` in `content/site.json`
- [ ] `site.modus` op `productie`, `npm run poort` groen, browsertest tegen het echte domein
- [x] Oud previewadres `komnaardekerk.martijndenbesten.com` stuurt met 301 door naar komnaardekerk.nu
- [ ] Google Search Console / sitemap aanmelden (geen tracking nodig)
- [ ] Safari (iPhone) en Firefox handmatig of in CI testen — in de cloudsessie niet beschikbaar
- [ ] Hoge-resolutieversie van de heldfoto (Wikimedia gaf rate-limit; nu 543 px breed)

## Na de lancering

- [ ] Elk kwartaal: kerkgegevens en activiteiten opnieuw controleren (de poort weigert gegevens ouder dan 90 dagen / activiteiten ouder dan 60 dagen)
- [ ] Drukwerk: visitekaartjes, uitnodigingskaarten, poster (zie /ontwerp/)
