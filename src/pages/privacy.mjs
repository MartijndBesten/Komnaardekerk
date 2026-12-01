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
    <p>Geen cookies, geen tracking, geen advertenties. Lettertypen, foto’s en kaarten komen van deze site zelf.</p>
    <p>De site draait bij Cloudflare, dat technisch noodzakelijke gegevens zoals je IP-adres verwerkt om de site te tonen en te beveiligen. Wij zien daarvan totalen, zoals het aantal bezoeken per dag, en volgen niemand.</p>
    <p>Wat je op de homepage kiest, blijft in je eigen browser. Een agenda-afspraak maakt je browser zelf aan.</p>
    ${site.contact.status === 'uit' ? html`<p>Deze site heeft geen contactformulier voor bezoekers en vraagt je nergens om je gegevens.${site.reacties?.status === 'aan' ? ' Alleen kerken kunnen via een apart formulier reageren op hun vermelding (zie hieronder).' : ''}</p>` : ''}

    ${site.contact.status === 'aan' ? html`<h2 class="kop-3">Als je het contactformulier invult</h2>
    <p>We vragen alleen wat nodig is om contact met je op te nemen: je voornaam, een e-mailadres of telefoonnummer, en wat je wilt (samen gaan, een gesprek of een vraag). Een bericht en een voorkeurskerk zijn niet verplicht.</p>
    <p>Omdat je met je verzoek iets laat zien over je belangstelling voor geloof, gaan we daar extra zorgvuldig mee om. We gebruiken je gegevens alleen met je uitdrukkelijke toestemming, en alleen om contact met je op te nemen. Je kunt die toestemming altijd intrekken.</p>
    <p>Je verzoek wordt niet in een database op deze site bewaard. Het wordt per e-mail doorgestuurd naar de contactpersoon van het initiatief, die het doorgeeft aan iemand van de kerk die je kiest (of die het best bij je vraag past). Na afhandeling wordt je verzoek verwijderd, uiterlijk na een termijn die we hier vóór publicatie vastleggen.</p>
    <p>We sturen je geen nieuwsbrief, we schrijven je nergens in en we geven je gegevens niet aan anderen.</p>

    ` : ''}

    ${vv ? html`<h2 class="kop-3">Je rechten</h2>
    <p>Je mag altijd vragen welke gegevens we van je hebben, ze laten verbeteren of laten verwijderen. Neem daarvoor contact op met de verantwoordelijke hierboven. Ben je niet tevreden over hoe we met je gegevens omgaan, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.</p>` : ''}

    ${site.reacties?.status === 'aan' ? html`<h2 class="kop-3" id="reacties-kerken">Als een kerk reageert op haar vermelding</h2>
    <p>Kerken kunnen via een apart formulier laten weten of hun vermelding klopt. Daarbij vragen we de naam, het e-mailadres en eventueel de functie van de contactpersoon, de keuzes in het formulier en eventuele opmerkingen. We gebruiken die gegevens alleen voor contact over dit initiatief en geven ze niet aan anderen.</p>
    <p>De reactie wordt bewaard bij Cloudflare, waar deze site draait, en per e-mail doorgestuurd naar ${site.reacties.mailAan}. Alleen de mensen achter het initiatief kunnen de reacties zien, na inloggen. Reacties worden na twee jaar automatisch verwijderd, of eerder als u daarom vraagt via ${site.reacties.mailAan}. Wie het overzicht opent, krijgt alleen daarvoor een functionele cookie; bezoekers van de site niet.</p>

    ` : ''}<h2 class="kop-3">Contact met een kerk</h2>
    <p>Mail of bel je een kerk, dan gaat je bericht rechtstreeks naar die kerk, niet naar ons.</p>

    <h2 class="kop-3">Links naar andere sites</h2>
    <p>Op andere sites, zoals die van een kerk, OpenStreetMap of debijbel.nl, gelden hun eigen privacyregels.</p>

    ${site.contact.emailInitiatief ? html`<h2 class="kop-3">Vragen over privacy?</h2>
    <p>Mail naar <a href="mailto:${site.contact.emailInitiatief}">${site.contact.emailInitiatief}</a>. Je kunt ook vragen welke gegevens we van je hebben, of ze laten verbeteren of verwijderen.</p>` : ''}
  </div>
</section>
`;
}
