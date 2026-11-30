import { html, raw, esc } from '../lib/html.mjs';
import { paginaKop } from '../lib/onderdelen.mjs';
import { beeldmerkGeanimeerd } from '../lib/logo.mjs';

export const pagina = {
  pad: '/over-ons/',
  titel: 'Over ons',
  omschrijving: 'Waarom Kom naar de kerk. bestaat, wat christenen samen geloven, hoe kerken zijn vermeld en waar de informatie vandaan komt.'
};

// Redactie 30-11-2026. Herkomst (Sionkerk) volgens de opdracht van Martijn. Geen formele samenwerking claimen
// zolang die niet bevestigd is (VRAGEN V-001, V-006); naam en contactadres van de verantwoordelijke volgen (V-002).
const KERN = [
  'Er is één God: Vader, Zoon en Heilige Geest. Hij heeft hemel en aarde gemaakt.',
  'Jezus Christus is de Zoon van God. Hij werd mens, stierf aan het kruis voor onze zonden en stond op uit de dood. Hij is de Heer.',
  'God vergeeft zonden uit genade, als een geschenk dat niemand kan verdienen.',
  'De Heilige Geest brengt mensen tot geloof en vernieuwt hun leven.',
  'De Bijbel is het Woord van God.',
  'Christenen verwachten dat Jezus terugkomt, en geloven in de opstanding van de doden en het eeuwige leven.'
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

export function inhoud({ fotos, kerken, logo }) {
  return html`
${paginaKop({
  boven: 'Over ons',
  titel: 'Een uitnodiging om <em>Jezus</em> en de kerk te leren kennen.',
  lead: 'Kom naar de kerk. is een initiatief van christenen uit Houten en de omliggende dorpen.',
  beeld: fotos.toren
})}

<section class="tekstpagina" aria-label="Over Kom naar de kerk.">
  <div class="tekstpagina-binnen">
    <h2 class="kop-2" id="aanleiding">Waarom deze website?</h2>
    <p>Veel mensen komen zelden of nooit in een kerk. Sommigen zijn er ooit mee gestopt, anderen zijn er nooit geweest. Toch hebben veel mensen vragen over zin, schuld, verdriet, hoop of God. Wie een keer een kerk wil binnenlopen, weet vaak niet waar en wanneer dat kan, of wat je er kunt verwachten.</p>
    <p>Het idee voor deze website is ontstaan in de Sionkerk in Houten. Het initiatief is bedoeld voor samenwerking tussen christelijke kerken in Houten en de omliggende dorpen: rooms-katholiek, protestants, reformatorisch en evangelisch.</p>

    <h2 class="kop-2" id="missie">Wat willen we?</h2>
    <p>We willen mensen uitnodigen om Jezus Christus te leren kennen, en de stap naar de kerk kleiner maken. Daarom vertellen we in begrijpelijke woorden waar het christelijk geloof om draait, wat er in een kerkdienst gebeurt en welke kerken er in de buurt zijn.</p>

    <h2 class="kop-2" id="geloof">Wat christenen samen geloven</h2>
    <p>Deze website gaat uit van wat christenen van alle tradities door de eeuwen heen samen belijden, zoals verwoord in de Apostolische Geloofsbelijdenis en de Geloofsbelijdenis van Nicea:</p>
    <ul>
      ${KERN.map((r) => html`<li>${r}</li>`)}
    </ul>
    <p>Er zijn ook echte verschillen tussen kerken, bijvoorbeeld over de sacramenten (zoals de doop, het avondmaal en de eucharistie), over de kerk en over de vorm van de diensten. Die verschillen poetsen we niet weg. Elke kerk vertelt op haar eigen website wat zij gelooft.</p>

  </div>
</section>

${logoBetekenis(logo)}

<section class="tekstpagina" aria-label="Kerken en bronnen">
  <div class="tekstpagina-binnen">
    <h2 class="kop-2" id="kerken">Welke kerken staan op deze website?</h2>
    <p>Op deze website staan ${kerken.kerken.length} christelijke kerken in Houten, Schalkwijk, ’t Goy en Tull en ’t Waal, met openbare informatie van hun eigen websites. Een vermelding betekent niet dat een kerk dit initiatief ondersteunt of de teksten op deze website heeft goedgekeurd. Welke kerken het initiatief ondersteunen, maken we hier bekend zodra zij daarmee hebben ingestemd.</p>

    <h2 class="kop-2" id="status">Waar komt de informatie vandaan?</h2>
    <p>De tijden, adressen en activiteiten komen van de websites van de kerken en de organisatoren zelf. Bij elke kerk staan een link naar de bron en de datum waarop die is gecontroleerd; bij elke activiteit een link naar de aankondiging. We controleren de bronnen regelmatig, maar een tijd kan altijd veranderen, bijvoorbeeld op feestdagen. Kijk bij twijfel in de agenda van de kerk. Voor wijzigingen en vragen over een kerk kun je terecht bij die kerk zelf.</p>
  </div>
</section>
`;
}
