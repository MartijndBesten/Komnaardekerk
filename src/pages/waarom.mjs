import { html, raw } from '../lib/html.mjs';
import { paginaKop, bijbeltekst } from '../lib/onderdelen.mjs';

export const pagina = {
  pad: '/waarom-naar-de-kerk/',
  titel: 'Waarom naar de kerk?',
  omschrijving: 'Waarom gaan mensen naar de kerk? Wie is Jezus, wat is bidden en wat als je twijfelt? Korte, eerlijke antwoorden.'
};

// Tweede verbeterslag (30-11-2026): één korte alinea per vraag. Wat christenen geloven en wat genade is,
// staat uitgebreider op Ontdek het geloof; hier niet nog eens.
const VRAGEN = [
  {
    id: 'waarom',
    vraag: 'Waarom gaan mensen naar de kerk?',
    tekst: [
      'Niet omdat het moet, en niet omdat kerkgangers betere mensen zijn. Christenen komen samen om God te danken, naar de Bijbel te luisteren en te bidden. Geloven doe je samen: zo was het al bij de eerste christenen (Handelingen 2:42).'
    ]
  },
  {
    id: 'jezus',
    vraag: 'Wie is Jezus?',
    tekst: [
      'Jezus van Nazaret leefde tweeduizend jaar geleden in Israël. Christenen geloven dat Hij Gods Zoon is. Hij stierf aan het kruis voor onze zonden en stond op uit de dood. Hij leeft, en nodigt mensen uit om Hem te volgen.'
    ],
    link: ['/ontdek-het-geloof/', 'Lees meer over Jezus en het geloof']
  },
  {
    id: 'bijbel',
    vraag: 'Waarom is de Bijbel belangrijk?',
    tekst: [
      'Christenen geloven dat God in de Bijbel spreekt. Wil je beginnen? Lees het evangelie van Marcus: kort, en het hele verhaal van Jezus.'
    ]
  },
  {
    id: 'bidden',
    vraag: 'Wat is bidden?',
    tekst: [
      'Praten met God, hardop of in stilte. Met eigen woorden, of met woorden die christenen al eeuwen bidden.'
    ],
    link: ['/#onze-vader', 'Lees het Onze Vader']
  },
  {
    id: 'twijfel',
    vraag: 'Wat als ik twijfel?',
    tekst: [
      'Dan ben je in goed gezelschap. Een vader zei ooit tegen Jezus dat hij geloofde, maar hulp nodig had bij zijn ongeloof (Marcus 9:24). Jezus stuurde hem niet weg. Neem je twijfel gerust mee naar de kerk.'
    ]
  }
];

export function inhoud(ctx) {
  const { site } = ctx;
  return html`
${paginaKop({
  boven: 'Waarom naar de kerk?',
  titel: 'Eerlijke vragen verdienen een <em>eerlijk</em> antwoord.',
  lead: 'Korte antwoorden, ook als je het (nog) niet met alles eens bent.',
  lijnNaam: 'lezen'
})}

<nav class="inhoudsopgave" aria-label="Op deze pagina">
  <ol>${VRAGEN.map((v) => html`<li><a href="#${v.id}">${v.vraag}</a></li>`)}</ol>
</nav>

<section class="waarom" aria-label="Vragen en antwoorden">
  <div class="waarom-lijst">
    ${VRAGEN.map(
      (v) => html`<article class="waarom-item onthul" id="${v.id}" aria-labelledby="${v.id}-kop" tabindex="-1">
        <h2 class="kop-2" id="${v.id}-kop">${v.vraag}</h2>
        <div class="waarom-tekst">${v.tekst.map((t) => html`<p>${t}</p>`)}${v.link ? html`<p><a class="pijllink" href="${v.link[0]}">${v.link[1]}</a></p>` : ''}</div>
      </article>`
    )}
  </div>
</section>

<section class="vers-blok" aria-label="Een woord van Jezus">
  <div class="vers-blok-binnen">${bijbeltekst(site)}</div>
</section>

<section class="doorvragen" aria-labelledby="doorvragen-kop">
  <div class="doorvragen-binnen">
    <h2 class="kop-2" id="doorvragen-kop">Verder ontdekken?</h2>
    <p class="lead">Kom een keer kijken, of praat verder bij een kennismakingsavond.</p>
    <p class="knoppen"><a class="knop knop--vol" href="/kerken/">Ontdek de kerken</a> <a class="knop" href="/activiteiten/">Activiteiten</a></p>
  </div>
</section>
`;
}

export function jsonld() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: VRAGEN.map((v) => ({ '@type': 'Question', name: v.vraag, acceptedAnswer: { '@type': 'Answer', text: v.tekst.join(' ') } }))
  };
}
