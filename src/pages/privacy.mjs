import { html } from '../lib/html.mjs';
import { paginaKop } from '../lib/onderdelen.mjs';

export const pagina = {
  pad: '/privacy/',
  titel: 'Privacy',
  omschrijving: 'Hoe Kom naar de kerk. omgaat met je gegevens als je de site bezoekt.'
};

export function inhoud(ctx) {
  const { site } = ctx;
  const vv = site.verwerkingsverantwoordelijke;
  return html`
${paginaKop({
  boven: 'Privacy',
  titel: 'Kort gezegd: we willen zo <em>weinig</em> mogelijk van je weten.',
  lead: 'Deze site gebruikt geen cookies, geen advertenties en geen statistieken die jou volgen.'
})}

<section class="tekstpagina" aria-label="Privacyverklaring">
  <div class="tekstpagina-binnen">
    ${vv ? html`<h2 class="kop-3">Wie is verantwoordelijk?</h2><p>${vv.naam}, ${vv.adres}. Contact: ${vv.email}.</p>` : ''}

    <h2 class="kop-3">Bezoek aan de site</h2>
    <p>We plaatsen geen cookies en gebruiken geen tracking. Lettertypen, foto’s en kaarten komen van deze site zelf, niet van externe diensten. Er worden geen advertenties of sociale-mediaknoppen geladen.</p>
    <p>De site draait bij Cloudflare. Om de site te kunnen tonen en te beschermen tegen misbruik, verwerkt Cloudflare technisch noodzakelijke gegevens, zoals je IP-adres. In het beheer van Cloudflare zien wij totalen, zoals het aantal bezoeken per dag. We gebruiken deze gegevens niet om je te volgen of te herkennen.</p>
    <p>Wat je op de homepage kiest (‘Wat houdt je bezig?’ en de keuzes bij de zondagochtend), blijft in je eigen browser. Het wordt niet opgeslagen en niet verstuurd. Zet je een kerkdienst in je agenda, dan maakt je browser dat bestand zelf aan; er gaat niets naar ons.</p>
    ${site.contact.status === 'uit' ? html`<p>Deze site heeft geen contactformulier en vraagt je nergens om je naam, e-mailadres of telefoonnummer.</p>` : ''}

    ${site.contact.status === 'aan' ? html`<h2 class="kop-3">Als je het contactformulier invult</h2>
    <p>We vragen alleen wat nodig is om contact met je op te nemen: je voornaam, een e-mailadres of telefoonnummer, en wat je wilt (samen gaan, een gesprek of een vraag). Een bericht en een voorkeurskerk zijn niet verplicht.</p>
    <p>Omdat je met je verzoek iets laat zien over je belangstelling voor geloof, gaan we daar extra zorgvuldig mee om. We gebruiken je gegevens alleen met je uitdrukkelijke toestemming, en alleen om contact met je op te nemen. Je kunt die toestemming altijd intrekken.</p>
    <p>Je verzoek wordt niet in een database op deze site bewaard. Het wordt per e-mail doorgestuurd naar de contactpersoon van het initiatief, die het doorgeeft aan iemand van de kerk die je kiest (of die het best bij je vraag past). Na afhandeling wordt je verzoek verwijderd, uiterlijk na een termijn die we hier vóór publicatie vastleggen.</p>
    <p>We sturen je geen nieuwsbrief, we schrijven je nergens in en we geven je gegevens niet aan anderen.</p>

    ` : ''}

    ${vv ? html`<h2 class="kop-3">Je rechten</h2>
    <p>Je mag altijd vragen welke gegevens we van je hebben, ze laten verbeteren of laten verwijderen. Neem daarvoor contact op met de verantwoordelijke hierboven. Ben je niet tevreden over hoe we met je gegevens omgaan, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.</p>` : ''}

    <h2 class="kop-3">Contact met een kerk</h2>
    <p>Via deze site kun je doorklikken naar de kerk die je wilt bezoeken. Als je die kerk mailt of belt, ontvangt de kerk je bericht rechtstreeks. Wij krijgen het niet te zien.</p>

    <h2 class="kop-3">Links naar andere sites</h2>
    <p>Klik je door naar de website van een kerk, naar OpenStreetMap voor een route of naar debijbel.nl, dan gelden de privacyregels van die site.</p>
  </div>
</section>
`;
}
