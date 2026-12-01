import { html, raw, esc } from '../lib/html.mjs';
import { paginaKop } from '../lib/onderdelen.mjs';
import { beeldmerkGeanimeerd } from '../lib/logo.mjs';

export const pagina = {
  pad: '/over-ons/',
  titel: 'Over ons',
  omschrijving: 'Waarom Kom naar de kerk. bestaat, wat christenen samen geloven, hoe kerken zijn vermeld en waar de informatie vandaan komt.'
};

// Tweede verbeterslag (30-11-2026, opdracht Martijn): compact. Vijf onderdelen: waarom, wat christenen verbindt,
// de kerken, de betekenis van het logo (content/logo.json, met animatie) en één korte neutrale toelichting op de
// herkomst van de informatie. Geen samenwerking claimen (V-001, V-006); herkomst Sionkerk zie V-024.
const KERN = [
  'Er is één God: Vader, Zoon en Heilige Geest, de Schepper van hemel en aarde.',
  'Jezus Christus is Gods Zoon. Hij stierf aan het kruis voor onze zonden en stond op uit de dood.',
  'God vergeeft uit genade. De Heilige Geest brengt mensen tot geloof.',
  'Jezus komt terug; er is een eeuwig leven bij God.'
];

// De logo-uitleg komt uit content/logo.json (één bron, ook gebruikt door /ontwerp/). Niet weghalen: de build eist hem.
function logoBetekenis(logo) {
  const [eerste, ...rest] = logo.alineas;
  return html`<section class="logo-betekenis" id="logo-betekenis" aria-labelledby="logo-kop">
  <div class="logo-betekenis-binnen">
    <figure class="logo-betekenis-beeld">${raw(beeldmerkGeanimeerd({ titel: logo.beeld.alt }))}<figcaption><button type="button" class="tekstknop logo-opnieuw" data-logo-opnieuw hidden>Laat het opnieuw zien</button></figcaption></figure>
    <div class="logo-betekenis-tekst">
      <h2 class="kop-2" id="logo-kop">${logo.kop}</h2>
      <p class="bovenregel">${logo.naam}</p>
      <p class="lead">${raw(esc(eerste).replace('De schepping van Adam', '<em>De schepping van Adam</em>'))}</p>
      ${rest.map((a) => html`<p>${a}</p>`)}
    </div>
  </div>
</section>`;
}

export function inhoud({ fotos, kerken, logo, site }) {
  return html`
${paginaKop({
  boven: 'Over ons',
  titel: 'Een uitnodiging om <em>Jezus</em> en de kerk te leren kennen.',
  lead: 'Van christenen uit Houten en de omliggende dorpen.',
  beeld: fotos.toren
})}

<section class="tekstpagina" aria-label="Over Kom naar de kerk.">
  <div class="tekstpagina-binnen">
    <h2 class="kop-2" id="aanleiding">Waarom deze website?</h2>
    <p>Veel mensen komen zelden of nooit in een kerk, maar hebben wel vragen over zin, verdriet, hoop of God. Deze website wil de stap naar de kerk kleiner maken, en laten zien waar het om draait: Jezus Christus.</p>
    <p>Het initiatief is ontstaan vanuit betrokkenheid bij de Sionkerk in Houten, met de wens om samen met andere kerken mensen uit te nodigen.</p>

    <h2 class="kop-2" id="geloof">Wat christenen verbindt</h2>
    <p>Katholieke, protestantse, reformatorische en evangelische christenen belijden samen:</p>
    <ul>
      ${KERN.map((r) => html`<li>${r}</li>`)}
    </ul>
    <p>In de vorm van de diensten en over doop, avondmaal en eucharistie verschillen kerken. Die verschillen zijn echt.</p>

    <h2 class="kop-2" id="kerken">De kerken in Houten en omgeving</h2>
    <p>${kerken.kerken.length} kerken in Houten, Schalkwijk, ’t Goy en Tull en ’t Waal, van katholiek tot evangelisch. <a href="/kerken/">Bekijk ze op de kaart</a>.</p>
  </div>
</section>

${logoBetekenis(logo)}

<section class="tekstpagina" aria-labelledby="status">
  <div class="tekstpagina-binnen">
    <h2 class="kop-3" id="status">Waar komt de informatie vandaan?</h2>
    <p>Tijden, adressen en activiteiten komen van de websites van de kerken en organisatoren, met bron en controledatum. Kijk bij twijfel in hun agenda. Een vermelding betekent niet dat een kerk dit initiatief ondersteunt.</p>

    <h2 class="kop-3" id="contact">Contact</h2>
    <dl class="contactlijst">
      <div><dt>Vragen, reacties of meedenken over het initiatief</dt><dd><a href="mailto:${site.contact.emailInitiatief}">${site.contact.emailInitiatief}</a></dd></div>
      <div><dt>Correcties, aanvullingen en technische vragen over de website</dt><dd><a href="mailto:${site.contact.emailWebsite}">${site.contact.emailWebsite}</a></dd></div>
    </dl>
    <p class="klein">Voor een gesprek of een vraag aan een kerk kun je het best bij de <a href="/kerken/">kerk zelf</a> terecht.</p>
  </div>
</section>
`;
}
