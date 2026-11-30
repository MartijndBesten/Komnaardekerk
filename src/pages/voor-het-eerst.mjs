import { html } from '../lib/html.mjs';
import { faqLijst, paginaKop, samenGaanTeaser } from '../lib/onderdelen.mjs';
import { raw } from '../lib/html.mjs';

export const pagina = {
  pad: '/voor-het-eerst/',
  titel: 'Voor het eerst naar de kerk',
  omschrijving: 'Voor het eerst naar een kerk in Houten? Lees hoe een kerkdienst gaat, wat je aantrekt, of het iets kost en wat woorden als liturgie, communie en avondmaal betekenen.'
};

const ROUTE = [
  {
    kop: 'Vooraf',
    tekst: [
      'Kies een kerk en een tijd. Twijfel je? Bekijk de kerken op de kaart en lees wat er bij elke kerk staat. Je kunt ook iemand die je kent vragen om mee te gaan.',
      'Trek aan wat je prettig vindt. Kom tien minuten voor de aanvang, dan heb je tijd om rustig een plek te zoeken.'
    ]
  },
  {
    kop: 'Bij de deur',
    tekst: [
      'Vaak staat er iemand die je begroet. Soms krijg je een liturgie mee: een blaadje of boekje met de volgorde van de dienst en de liedteksten.',
      'Zeg gerust dat het je eerste keer is. Dan kunnen mensen je wegwijs maken.'
    ]
  },
  {
    kop: 'Een plek zoeken',
    tekst: ['Ga zitten waar je wilt. Achterin is prima: daar zie je wat anderen doen. Je jas kun je ophangen of naast je leggen.']
  },
  {
    kop: 'De dienst',
    tekst: [
      'Er wordt gezongen, gebeden en uit de Bijbel gelezen. De voorganger houdt een preek: een uitleg van de Bijbeltekst voor het leven van nu, meestal tien tot dertig minuten.',
      'Als de mensen om je heen gaan staan, kun je meedoen of blijven zitten. Tijdens de collecte gaat er een zak of schaal rond; iets geven is vrijwillig.',
      'In een katholieke kerk is de zondagse viering een eucharistieviering, ook wel de mis. In protestantse kerken wordt een paar keer per jaar het avondmaal gevierd. Wat dat is, lees je hieronder bij ‘Woorden die je kunt horen’.',
      'Aan het eind spreekt de voorganger de zegen uit: Gods belofte dat Hij met je meegaat. Daarna is de dienst afgelopen.'
    ]
  },
  {
    kop: 'Na afloop',
    tekst: ['In veel kerken is er koffie of thee. Je kunt blijven en een praatje maken, of naar huis gaan. Wil je de voorganger iets vragen? Dat kan meestal direct na de dienst.']
  },
  {
    kop: 'En daarna?',
    tekst: ['Je kunt terugkomen, een andere kerk bezoeken of er eerst rustig over nadenken. Bij een kerkdienst word je nergens ingeschreven.']
  }
];

const KERKTAAL = [
  ['Voorganger', 'Degene die de dienst leidt. Afhankelijk van de kerk heet dat een dominee, predikant, pastor, pastoor, priester of oudste.'],
  ['Preek', 'De uitleg van een Bijbeltekst tijdens de dienst. In de katholieke kerk heet het homilie.'],
  ['Liturgie', 'De vaste volgorde van de dienst. Ook het blaadje met die volgorde en de liedteksten heet zo.'],
  ['Psalm', 'Een lied of gebed uit het Bijbelboek Psalmen. Veel psalmen zijn bijna drieduizend jaar oud en worden nog steeds gezongen.'],
  ['Collecte', 'Een inzameling van geld voor de kerk of voor goede doelen. Geven is vrijwillig.'],
  ['Eucharistie en communie', 'In de katholieke kerk is de zondagse viering een eucharistieviering, ook wel de mis. Katholieken geloven dat Jezus Christus in het brood en de wijn werkelijk aanwezig is. De communie is het ontvangen van het brood, de hostie. Die is bedoeld voor katholieken; anderen kunnen blijven zitten of met de armen gekruist naar voren gaan om een zegen te ontvangen.'],
  ['Avondmaal', 'In protestantse kerken wordt het avondmaal gevierd, in veel kerken een paar keer per jaar. Christenen gedenken dan dat Jezus zijn leven gaf, en ontvangen brood en wijn (of druivensap). Hoe Jezus daarbij aanwezig is, daarover denken kerken verschillend. Wie mag deelnemen, verschilt per kerk.'],
  ['Doop', 'Het teken dat iemand bij Christus en zijn kerk hoort. Sommige kerken dopen ook kinderen, andere alleen mensen die zelf belijden dat ze geloven.'],
  ['Sacrament', 'Een heilige handeling en een zichtbaar teken van Gods genade, zoals de doop en het avondmaal of de eucharistie. Protestantse kerken kennen er twee, de katholieke kerk zeven.'],
  ['Zegen', 'De woorden aan het eind van de dienst waarin de voorganger Gods zegen uitspreekt: God gaat met je mee.'],
  ['Amen', 'Betekent ‘zo is het’ of ‘zo zij het’. Je zegt het aan het eind van een gebed.'],
  ['Gemeente of parochie', 'De gemeenschap van gelovigen die samen kerk zijn. ‘De kerk’ is dus zowel het gebouw als de mensen.']
];

export function inhoud(ctx) {
  const { site, vragen } = ctx;
  const concept = site.modus !== 'productie';
  return html`
${paginaKop({
  boven: 'Voor het eerst',
  titel: 'Ergens voor het eerst binnenlopen is <em>altijd</em> een beetje spannend.',
  lead: 'Hier lees je hoe een kerkdienst meestal gaat, zodat je weet wat je kunt verwachten. Kerkelijke woorden leggen we uit.',
  lijnNaam: 'deur'
})}

<section class="route" aria-labelledby="route-kop">
  <div class="route-binnen">
    <h2 class="kop-2" id="route-kop">Van de voordeur tot de koffie</h2>
    <ol class="route-lijst">
      ${ROUTE.map(
        (r, i) => html`<li class="route-stap onthul"><span class="stap-nr" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><h3 class="kop-3">${r.kop}</h3>${r.tekst.map((t) => html`<p>${t}</p>`)}</div></li>`
      )}
    </ol>
  </div>
</section>

<section class="vragenblok" aria-labelledby="vragen-kop">
  <div class="vragenblok-binnen">
    <div class="sectiekop">
      <h2 class="kop-2" id="vragen-kop">Vragen die je misschien hebt</h2>
      <p class="lead">Geen vraag is te klein. Dit zijn de vragen die mensen het vaakst stellen.</p>
    </div>
    ${faqLijst(vragen.vragen, 'vraag')}
  </div>
</section>

<section class="kerktaal" aria-labelledby="kerktaal-kop">
  <div class="kerktaal-binnen">
    <div class="sectiekop">
      <p class="bovenregel">Kerktaal vertaald</p>
      <h2 class="kop-2" id="kerktaal-kop">Woorden die je kunt horen</h2>
      <p class="lead">Kerken hebben hun eigen woorden. Dit is wat ze betekenen.</p>
    </div>
    <dl class="woorden">
      ${KERKTAAL.map(([w, b]) => html`<div class="woord"><dt>${w}</dt><dd>${b}</dd></div>`)}
    </dl>
  </div>
</section>

<section class="verschil" aria-labelledby="verschil-kop">
  <div class="verschil-binnen">
    <div>
      <h2 class="kop-2" id="verschil-kop">Waarom zijn er verschillende kerken?</h2>
      <p>In de loop van tweeduizend jaar zijn christenen op verschillende manieren gaan samenkomen. Daarom zijn er rooms-katholieke, protestantse, reformatorische en evangelische kerken. Ze verschillen in liturgie en muziek, in hun opvattingen over de sacramenten, zoals de doop en het avondmaal of de eucharistie, en in de manier waarop de kerk geleid wordt. Die verschillen zijn echt.</p>
      <p>Wat ze verbindt, is de kern: het geloof in God de Vader, de Zoon en de Heilige Geest, en in Jezus Christus als Heer en Verlosser. Wil je weten waar een kerk voor staat? Op de website van elke kerk lees je wat zij gelooft en hoe haar diensten eruitzien.</p>
      <p><a class="knop knop--vol" href="/kerken/">Bekijk de kerken in ${site.plaats}</a></p>
    </div>
  </div>
</section>

${samenGaanTeaser()}
`;
}

export function jsonld(ctx) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ctx.vragen.vragen.map((v) => ({
      '@type': 'Question',
      name: v.vraag,
      acceptedAnswer: { '@type': 'Answer', text: v.antwoord.join(' ') }
    }))
  };
}
