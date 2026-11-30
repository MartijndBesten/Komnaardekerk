import { html } from '../lib/html.mjs';
import { faqLijst, paginaKop, bijbeltekst } from '../lib/onderdelen.mjs';

export const pagina = {
  pad: '/ontdek-het-geloof/',
  titel: 'Ontdek het geloof',
  omschrijving: 'Het evangelie van Jezus Christus in begrijpelijke woorden: wie God is, waarom Jezus stierf en opstond, wat genade is en hoe je met God kunt leven.'
};

// Het evangelie als verhaal in vijf bewegingen: schepping, zonde, verlossing, genade en geloof (met de Heilige Geest),
// samen geloven en toekomstverwachting. Redactie 30-11-2026.
const VERHAAL = [
  {
    kop: 'God heeft je gemaakt en kent je',
    tekst: [
      'Het christelijk geloof begint bij wie God is. Hij heeft de wereld gemaakt, en jou ook. God kent je en houdt van je, nog voordat je iets hebt gepresteerd. Hij maakte de mens om met Hem te leven: om Hem te eren en in vrede te leven met elkaar.'
    ]
  },
  {
    kop: 'Er is iets kapot',
    tekst: [
      'De wereld is niet zoals God haar bedoelde. Er is pijn en onrecht, ook in onszelf: we doen wat verkeerd is en laten na wat goed is.',
      'De Bijbel noemt dat zonde: je eigen weg gaan, zonder God. Het beschadigt onze relatie met God en met elkaar, en we staan bij God in de schuld.'
    ]
  },
  {
    kop: 'God komt ons zoeken in Jezus',
    tekst: [
      'God laat het daar niet bij. In Jezus Christus, zijn Zoon, kwam Hij zelf naar ons toe.',
      'Aan het kruis gaf Jezus zijn leven voor ons. Hij droeg de zonde van de wereld, zodat wij vergeving ontvangen en met God verzoend worden. Op de derde dag stond Hij op uit de dood en overwon Hij de dood.'
    ]
  },
  {
    kop: 'Genade: een geschenk',
    tekst: [
      'Vergeving en een nieuw leven kun je niet verdienen. God geeft ze uit genade. Je ontvangt dat geschenk door op Jezus te vertrouwen, je af te keren van je eigen weg en Hem te volgen. De Bijbel noemt dat bekering.',
      'De Heilige Geest werkt dat geloof in mensen. Hij geeft troost en kracht, en verandert mensen van binnenuit.'
    ]
  },
  {
    kop: 'Samen geloven, en hoop',
    tekst: [
      'Wie Jezus volgt, leert God eren en de mensen om zich heen liefhebben. Dat doe je samen, in de kerk.',
      'Christenen verwachten dat Jezus terugkomt en dat God alles nieuw maakt: een wereld zonder dood, verdriet en pijn.'
    ]
  }
];

const VRAGEN = [
  {
    vraag: 'Bestaat God eigenlijk?',
    antwoord: ['Bewijzen kan niemand het, weerleggen ook niet. Christenen geloven dat God zich laat kennen: in de schepping, in de Bijbel en vooral in Jezus. Onderzoek het zelf: lees een evangelie of bezoek een dienst.']
  },
  {
    vraag: 'Waarom laat God lijden toe?',
    antwoord: ['Er is geen antwoord dat alle pijn wegneemt. Wel geloven christenen dat God niet aan de zijlijn staat: in Jezus droeg Hij zelf pijn en dood. En Hij belooft een toekomst waarin Hij alle tranen afwist (Openbaring 21:4).']
  },
  {
    vraag: 'Moet ik eerst geloven voordat ik naar de kerk ga?',
    antwoord: ['Nee. De kerk is er juist ook voor mensen die zoeken.']
  },
  {
    vraag: 'Hoe word je christen?',
    antwoord: ['Door Jezus te gaan vertrouwen en Hem te volgen. Dat begint vaak klein, met een gebed of een gesprek, en groeit in de kerk. Wie christen wordt, wordt ook gedoopt.']
  },
  {
    vraag: 'Waarom zijn er zoveel verschillende kerken?',
    antwoord: ['Door de eeuwen heen zijn christenen op verschillende manieren gaan samenkomen. Ze verschillen in vorm en opvattingen, bijvoorbeeld over doop, avondmaal en eucharistie. Ze delen het geloof in God de Vader, de Zoon en de Heilige Geest.']
  }
];

export function inhoud(ctx) {
  const { site, geloofsbasis: g } = ctx;
  return html`
${paginaKop({
  boven: 'Ontdek het geloof',
  titel: 'Het goede nieuws, in <em>gewone</em> woorden.',
  lead: 'Waar het christelijk geloof om draait: wie God is, wat Jezus deed en wat dat voor jou kan betekenen.',
  lijnNaam: 'deur'
})}

<section class="verhaal" aria-label="Het evangelie">
  <ol class="verhaal-lijst">
    ${VERHAAL.map(
      (d, i) => html`<li class="verhaal-deel onthul">
        <span class="verhaal-nr" aria-hidden="true">${['I', 'II', 'III', 'IV', 'V'][i]}</span>
        <h2 class="kop-2">${d.kop}</h2>
        <div class="verhaal-tekst">${d.tekst.map((t) => html`<p>${t}</p>`)}</div>
      </li>`
    )}
  </ol>
</section>

<section class="vers-blok" aria-label="Een woord van Jezus">
  <div class="vers-blok-binnen">${bijbeltekst(site)}</div>
</section>

${g.status === 'vastgesteld' ? html`<section class="basis" aria-labelledby="basis-kop" id="geloofsbasis">
  <div class="basis-binnen">
    <div class="basis-intro">
      <p class="bovenregel">Wat ons verbindt</p>
      <h2 class="kop-2" id="basis-kop">Gezamenlijke geloofsbasis</h2>
      <p>${g.inleiding}</p>
      <p class="klein">${g.wortels}</p>
    </div>
    <dl class="basis-lijst">
      ${g.artikelen.map((a) => html`<div class="basis-artikel"><dt>${a.kop}</dt><dd>${a.tekst}</dd></div>`)}
    </dl>
    <div class="basis-verschil">
      <h3 class="kop-3">En de verschillen?</h3>
      <p>${g.verschillen}</p>
    </div>
  </div>
</section>` : ''}

<section class="vragenblok" aria-labelledby="geloofsvragen-kop">
  <div class="vragenblok-binnen">
    <div class="sectiekop">
      <h2 class="kop-2" id="geloofsvragen-kop">Vragen die mensen stellen</h2>
      <p class="lead">Korte antwoorden op grote vragen.</p>
    </div>
    ${faqLijst(VRAGEN, 'geloofsvraag')}
  </div>
</section>

<section class="doorvragen" aria-labelledby="doorvragen-kop">
  <div class="doorvragen-binnen">
    <h2 class="kop-2" id="doorvragen-kop">Een volgende stap?</h2>
    <p class="lead">Lees het evangelie van Marcus, bezoek een dienst, of praat verder bij een kennismakingsavond.</p>
    <p class="knoppen"><a class="knop knop--vol" href="/activiteiten/">Kennismaken met het geloof</a> <a class="knop" href="/kerken/">Een kerk bezoeken</a></p>
  </div>
</section>
`;
}
