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
      'Het christelijk geloof begint niet bij wat wij doen, maar bij wie God is. Hij heeft de wereld gemaakt, en jou ook. Je bent geen toeval: God kent je en houdt van je, nog voordat je iets hebt gepresteerd.',
      'De Bijbel vertelt dat God de mens maakte om met Hem te leven: om Hem te eren en lief te hebben, en in vrede te leven met elkaar en met de schepping.'
    ]
  },
  {
    kop: 'Er is iets kapot',
    tekst: [
      'Toch is de wereld niet zoals God haar bedoeld heeft. Er is pijn, onrecht en eenzaamheid. En als we eerlijk zijn, zit het ook in onszelf: we doen wat verkeerd is en laten na wat goed is. Vaak kunnen we het zelf niet meer goedmaken.',
      'De Bijbel noemt dat zonde. Zonde is meer dan een fout of een slechte gewoonte: het betekent dat mensen hun eigen weg gaan, zonder God. Daardoor raakt de relatie met God beschadigd, en ook onze relaties met elkaar. We staan bij God in de schuld.'
    ]
  },
  {
    kop: 'God komt ons zoeken in Jezus',
    tekst: [
      'God laat het daar niet bij. In Jezus Christus, zijn Zoon, kwam Hij zelf naar ons toe. Jezus leefde zoals God het bedoeld heeft: vol liefde, waarheid en trouw. Hij zocht mensen op die de weg kwijt waren.',
      'Aan het kruis gaf Jezus zijn leven voor ons. Hij droeg de zonde van de wereld, zodat wij vergeving kunnen ontvangen en met God verzoend worden. Op de derde dag stond Hij op uit de dood. Daarmee overwon Hij de dood, en opende Hij voor iedereen die bij Hem hoort de weg naar een nieuw leven met God.'
    ]
  },
  {
    kop: 'Genade: een geschenk',
    tekst: [
      'Vergeving en een nieuw leven kun je niet verdienen. God geeft ze uit genade, als een geschenk. Je ontvangt dat geschenk door te geloven: door op Jezus te vertrouwen. Geloven betekent ook dat je je afkeert van je eigen weg en Jezus gaat volgen. De Bijbel noemt dat bekering.',
      'Wie God om vergeving vraagt, mag erop vertrouwen dat Hij vergeeft, omdat Jezus voor ons gestorven is. De Heilige Geest, God die dichtbij is, werkt dat geloof in mensen. Hij geeft troost en kracht, en verandert mensen van binnenuit.'
    ]
  },
  {
    kop: 'Samen geloven, en hoop voor de toekomst',
    tekst: [
      'Wie Jezus volgt, leert God eren en liefhebben, en ook de mensen om zich heen. Dat doe je samen met anderen. In de kerk luisteren christenen naar de Bijbel, bidden en zingen ze, en helpen ze elkaar om te blijven vertrouwen, ook als het moeilijk is.',
      'En er is hoop die verder reikt dan dit leven. Christenen verwachten dat Jezus terugkomt en dat God alles nieuw maakt: een wereld zonder dood, verdriet en pijn.'
    ]
  }
];

const VRAGEN = [
  {
    vraag: 'Bestaat God eigenlijk?',
    antwoord: [
      'Dat kun je niet bewijzen zoals een rekensom, en ook niet weerleggen. Christenen geloven dat God zich laat kennen: in de schepping, in de Bijbel en vooral in Jezus.',
      'Veel gelovigen vertellen dat ze God niet eerst begrepen, maar wel leerden kennen. Je kunt het zelf onderzoeken: lees een evangelie, bezoek een kerkdienst of doe mee aan een kennismakingscursus.'
    ]
  },
  {
    vraag: 'Waarom laat God lijden toe?',
    antwoord: [
      'Misschien wel de moeilijkste vraag die er is. Er is geen antwoord dat alle pijn wegneemt, en wie dat belooft, neemt je verdriet niet serieus.',
      'Wat christenen wel geloven: God staat niet aan de zijlijn. In Jezus heeft Hij zelf pijn, verlatenheid en de dood gedragen. En de Bijbel belooft een toekomst waarin God alle tranen afwist (Openbaring 21:4).'
    ]
  },
  {
    vraag: 'Moet ik eerst geloven voordat ik naar de kerk ga?',
    antwoord: ['Nee. De kerk is er juist ook voor mensen die zoeken. Kom luisteren en kijken, en neem je vragen mee.']
  },
  {
    vraag: 'Hoe word je christen?',
    antwoord: [
      'Door Jezus te gaan vertrouwen en Hem te volgen. Dat begint vaak klein: met een eerlijk gebed, een goed gesprek of het lezen van een evangelie. Het groeit verder in de gemeenschap van de kerk. Wie christen wordt, wordt ook gedoopt; hoe dat gaat, verschilt per kerk.',
      'Wil je erover praten? In Houten zijn er kennismakingscursussen en gespreksgroepen. Kijk bij Activiteiten, of vraag het in een kerk.'
    ]
  },
  {
    vraag: 'Waarom zijn er zoveel verschillende kerken?',
    antwoord: [
      'In tweeduizend jaar zijn christenen op verschillende manieren gaan samenkomen: rooms-katholiek, protestants, reformatorisch, evangelisch. Ze verschillen in liturgie en muziek, in hun opvattingen over de sacramenten, zoals de doop en het avondmaal of de eucharistie, en in de manier waarop de kerk geleid wordt. Die verschillen zijn echt en worden hier niet weggepoetst.',
      'Wat deze kerken verbindt, is de kern: het geloof in God de Vader, de Zoon en de Heilige Geest, en in Jezus Christus als Heer en Verlosser.'
    ]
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
      <p class="lead">Korte antwoorden op grote vragen. Erover praten helpt vaak meer dan lezen; dat kan in een kerk of bij een kennismakingscursus.</p>
    </div>
    ${faqLijst(VRAGEN, 'geloofsvraag')}
  </div>
</section>

<section class="doorvragen" aria-labelledby="doorvragen-kop">
  <div class="doorvragen-binnen">
    <h2 class="kop-2" id="doorvragen-kop">Een volgende stap?</h2>
    <p class="lead">Lees een evangelie, bijvoorbeeld dat van Marcus. Bezoek een kerkdienst, of doe mee aan een avond waar ruimte is voor al je vragen.</p>
    <p class="knoppen"><a class="knop knop--vol" href="/activiteiten/">Kennismaken met het geloof</a> <a class="knop" href="/kerken/">Een kerk bezoeken</a></p>
  </div>
</section>
`;
}
