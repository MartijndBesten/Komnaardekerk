import { html } from '../lib/html.mjs';
import { faqLijst, paginaKop, samenGaanTeaser } from '../lib/onderdelen.mjs';
import { raw } from '../lib/html.mjs';

export const pagina = {
  pad: '/voor-het-eerst/',
  titel: 'Voor het eerst naar de kerk',
  omschrijving: 'Voor het eerst naar een kerk in Houten? Zo gaat een dienst, en dit betekenen woorden als liturgie, communie en avondmaal.'
};

// Tweede verbeterslag (30-11-2026): kort, want de zondagochtend op de homepage vertelt het verloop al.
const ROUTE = [
  { kop: 'Vooraf', tekst: ['Kies een kerk en een tijd. Trek aan wat je prettig vindt, en kom een paar minuten eerder.'] },
  { kop: 'Bij de deur', tekst: ['Vaak begroet iemand je. Zeg gerust dat het je eerste keer is.'] },
  { kop: 'De dienst', tekst: ['Er wordt gezongen, gebeden en uit de Bijbel gelezen en uitgelegd. Aan het eind klinkt de zegen.'] },
  { kop: 'Na afloop', tekst: ['Vaak is er koffie. Blijf even, of ga naar huis.'] }
];

const KERKTAAL = [
  ['Voorganger', 'Wie de dienst leidt: dominee, predikant, pastor, pastoor of priester.'],
  ['Preek', 'De uitleg van een Bijbeltekst. In de katholieke kerk: homilie.'],
  ['Liturgie', 'De vaste volgorde van de dienst, vaak op een blaadje of scherm.'],
  ['Collecte', 'Een vrijwillige inzameling voor de kerk en goede doelen.'],
  ['Eucharistie en communie', 'De katholieke viering, ook wel de mis. Katholieken geloven dat Jezus in brood en wijn werkelijk aanwezig is. De communie is voor katholieken; anderen blijven zitten of vragen met gekruiste armen een zegen.'],
  ['Avondmaal', 'Protestantse kerken delen meestal een paar keer per jaar brood en wijn, als gedachtenis aan Jezus’ dood. Wie meedoet, verschilt per kerk.'],
  ['Doop', 'Het teken dat iemand bij Christus en zijn kerk hoort.'],
  ['Zegen', 'De woorden aan het eind: God gaat met je mee.'],
  ['Gemeente of parochie', 'De mensen die samen kerk zijn.']
];

export function inhoud(ctx) {
  const { site, vragen } = ctx;
  const concept = site.modus !== 'productie';
  return html`
${paginaKop({
  boven: 'Voor het eerst',
  titel: 'Ergens voor het eerst binnenlopen is <em>altijd</em> een beetje spannend.',
  lead: 'Zo gaat een kerkdienst meestal. Met uitleg van kerkelijke woorden.',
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
      <p class="lead">Geen vraag is te klein.</p>
    </div>
    ${faqLijst(vragen.vragen, 'vraag')}
  </div>
</section>

<section class="kerktaal" aria-labelledby="kerktaal-kop">
  <div class="kerktaal-binnen">
    <div class="sectiekop">
      <p class="bovenregel">Kerktaal vertaald</p>
      <h2 class="kop-2" id="kerktaal-kop">Woorden die je kunt horen</h2>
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
      <p>Door de eeuwen heen zijn christenen op verschillende manieren gaan samenkomen: katholiek, protestants, reformatorisch en evangelisch. Ze verschillen in vorm en opvattingen, maar delen het geloof in God de Vader, de Zoon en de Heilige Geest.</p>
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
