import { kerkenkaart } from '../lib/kerkenkaart.mjs';
import { html, raw, esc } from '../lib/html.mjs';
import { bijbeltekst } from '../lib/onderdelen.mjs';
import { beeldmerkInhoud, vlakSvg, VIEWBOX } from '../lib/logo.mjs';
import { zondagScene } from '../lib/zondag-scene.mjs';

export const pagina = {
  pad: '/',
  titel: null,
  omschrijving: null
};


// Een zondagochtend, ongeveer zo. Tijden zijn bewust ‘ongeveer’ en relatief: elke kerk begint op een eigen tijd.
// Redactie 30-11-2026: zegen als eigen stap; collecte en brood en wijn bij het gebed; minder ‘je mag’ en ‘je hoeft niet’.
const STAPPEN = [
  {
    id: 'binnen', tijd: 'Vooraf', kop: 'Je komt binnen',
    tekst: 'Vaak begroet iemand je bij de deur. Je kiest zelf een plek, ook achterin. Liederen staan op een scherm of in een boekje.',
    kan: 'Je jas ophangen en een plek zoeken.',
    hoeft: 'Aanmelden of betalen.',
    tips: {
      alleen: 'Zeg bij de deur dat je voor het eerst komt, dan kunnen mensen je wegwijs maken.',
      samen: 'Spreek een plek af waar je elkaar ziet, bijvoorbeeld bij de ingang.',
      kinderen: 'Veel kerken hebben oppas of een programma voor kinderen. Op de pagina van elke kerk staat wat er is.'
    }
  },
  {
    id: 'zingen', tijd: 'Het begin', kop: 'Er wordt gezongen',
    tekst: 'Met orgel, piano of band: dat verschilt per kerk. Zing mee, of luister en lees mee.',
    muziek: {
      orgel: 'Met een orgel zing je vaak psalmen en liederen uit een liedboek of van een scherm.',
      piano: 'Met een piano klinkt het vaak wat ingetogener. De woorden staan meestal op een scherm.',
      band: 'Met een band zijn het vaak nieuwere liederen. Sommige mensen staan, anderen blijven zitten.'
    },
    kan: 'Meezingen, of luisteren en meelezen.',
    hoeft: 'De liederen kennen of mooi zingen.'
  },
  {
    id: 'lezen', tijd: 'Na een kwartier', kop: 'Er wordt gelezen en uitgelegd',
    tekst: 'Iemand leest uit de Bijbel. De voorganger legt uit wat die tekst zegt over God en ons leven nu: de preek.',
    kan: 'Luisteren en meelezen.',
    hoeft: 'Alles begrijpen of het overal mee eens zijn.'
  },
  {
    id: 'bidden', tijd: 'Daarna', kop: 'Er wordt gebeden',
    tekst: 'Er wordt gebeden voor de stad, de wereld en wie het moeilijk heeft. Vaak is er ook een collecte.',
    kan: 'Stil zijn en in stilte zelf iets tegen God zeggen. Worden er brood en wijn gedeeld en twijfel je of dat voor jou bedoeld is? Blijf dan zitten.',
    hoeft: 'Hardop bidden of geld geven.'
  },
  {
    id: 'zegen', tijd: 'Aan het eind', kop: 'De zegen',
    tekst: 'De voorganger spreekt Gods zegen uit: dat God je beschermt, genadig is en vrede geeft (Numeri 6:24-26). Met die belofte ga je de week in.',
    kan: 'Luisteren. Sommige mensen maken een kruisteken of zeggen ‘amen’.',
    hoeft: 'Iets terugzeggen of gebaren maken.'
  },
  {
    id: 'koffie', tijd: 'Na afloop', kop: 'En daarna: koffie',
    tekst: 'Vaak is er daarna koffie of thee. Je kunt aanschuiven of naar huis gaan.',
    kan: 'Iets drinken en een vraag stellen, bijvoorbeeld aan de voorganger.',
    hoeft: 'Blijven.',
    tips: {
      alleen: 'Wil je blijven? Schuif aan bij een groepje bij de koffietafel.',
      samen: 'Napraten bij de koffie of samen naar huis: kies wat bij jullie past.',
      kinderen: 'Kinderen gaan meestal mee naar de koffie, vaak is er limonade.'
    }
  }
];
const MUZIEK = [['orgel', 'Orgel'], ['piano', 'Piano'], ['band', 'Band'], ['weet-niet', 'Weet ik nog niet']];
const GEZELSCHAP = [['alleen', 'Alleen'], ['samen', 'Met iemand anders'], ['kinderen', 'Met kinderen']];

function zondagochtend() {
  const keuze = (naam, legenda, opties) => html`<fieldset class="ochtend-keuze">
      <legend>${legenda}</legend>
      <div class="ochtend-chips">${opties.map(([w, l]) => html`<label class="chip"><input type="radio" name="${naam}" value="${w}"> <span>${l}</span></label>`)}</div>
    </fieldset>`;
  const stippen = [...STAPPEN.map((st) => [st.id, st.kop]), ['eind', 'Probeer het een keer']];
  return html`<div class="ochtend-raam"><div class="ochtend-zijkant"><div class="ochtend-keuzes" data-ochtend-keuzes hidden>
      ${keuze('muziek', 'Hoe wordt er gezongen?', MUZIEK)}
      ${keuze('gezelschap', 'Hoe kom je?', GEZELSCHAP)}
      <p class="sr" role="status" data-ochtend-status></p>
    </div>
    <figure class="ochtend-scene" data-ochtend-scene hidden>
      ${raw(zondagScene())}
      <figcaption class="scene-onder">
        <span class="scene-titel" aria-hidden="true" data-scene-titel>${STAPPEN[0].kop}</span>
        <span class="scene-stippen" role="group" aria-label="Spring naar een moment van de ochtend">${stippen.map(([id, kop], i) => html`<button type="button" class="scene-stip" data-naar="${id}" aria-label="Stap ${i + 1}: ${kop}"${i === 0 ? raw(' aria-current="step"') : ''}></button>`)}</span>
      </figcaption>
    </figure>
    </div>
    <ol class="ochtend" data-ochtend>
      ${STAPPEN.map((st, i) => html`<li class="ochtend-stap" id="ochtend-${st.id}">
        <span class="ochtend-punt" aria-hidden="true"></span>
        <p class="ochtend-tijd"><span class="sr">Stap ${i + 1}, </span>${st.tijd}</p>
        <h3 class="ochtend-kop">${st.kop}${st.muziek ? html` <span class="ochtend-tag" data-muziek-tag hidden></span>` : ''}</h3>
        <p class="ochtend-tekst"${st.muziek ? raw(` data-muziek-tekst data-standaard="${esc(st.tekst)}" data-orgel="${esc(st.muziek.orgel)}" data-piano="${esc(st.muziek.piano)}" data-band="${esc(st.muziek.band)}"`) : ''}>${st.tekst}</p>
        ${st.tips ? html`${Object.entries(st.tips).map(([w, t]) => html`<p class="ochtend-tip" data-tip="${w}" hidden>${t}</p>`)}` : ''}
        ${st.id === 'koffie' ? html`<fieldset class="ochtend-keuze ochtend-na" data-na-keuze hidden>
          <legend>En jij?</legend>
          <div class="ochtend-chips"><label class="chip"><input type="radio" name="na" value="blijf"> <span>Ik blijf even</span></label><label class="chip"><input type="radio" name="na" value="huis"> <span>Ik ga naar huis</span></label></div>
          <p class="ochtend-na-antwoord" data-na-antwoord hidden>Wat je ook kiest: fijn dat je er was.</p>
        </fieldset>` : ''}
        <details class="ochtend-meer">
          <summary>Wat kan, wat hoeft niet?</summary>
          <div class="ochtend-meer-inhoud">
            <p><strong>Dit kan:</strong> ${st.kan}</p>
            <p><strong>Dit hoeft niet:</strong> ${st.hoeft}</p>
          </div>
        </details>
      </li>`)}
      <li class="ochtend-stap ochtend-eind" id="ochtend-eind">
        <span class="ochtend-punt" aria-hidden="true"></span>
        <p class="ochtend-tijd">En dan?</p>
        <h3 class="ochtend-kop">Probeer het een keer</h3>
        <p class="ochtend-tekst">Je weet nu ongeveer hoe een dienst verloopt. De rest ontdek je ter plekke.</p>
        <p class="knoppen"><a class="knop knop--vol" href="/kerken/">Kies een kerk voor komende zondag</a> <a class="pijllink" href="/voor-het-eerst/">Meer over een eerste keer</a></p>
      </li>
    </ol></div>`;
}

// Het Onze Vader: oecumenische tekst zoals gepubliceerd door de Raad van Kerken in Nederland (raadvankerken.nl/files/2020/01/Onze-Vader.pdf,
// gecontroleerd 30-11-2026, letterlijk gelijk). Geen rechtenvermelding gevonden; zie VRAGEN V-022.
const ONZE_VADER = [
  'Onze Vader die in de hemel zijt,',
  'Uw naam worde geheiligd.',
  'Uw koninkrijk kome.',
  'Uw wil geschiede,',
  'op aarde zoals in de hemel.',
  'Geef ons heden ons dagelijks brood.',
  'En vergeef ons onze schulden',
  'zoals ook wij onze schuldenaars vergeven.',
  'En leid ons niet in verzoeking,',
  'maar verlos ons van de boze.',
  'Want van U is het koninkrijk',
  'en de kracht en de heerlijkheid',
  'in eeuwigheid. Amen.'
];


const BIJBEL = 'https://www.debijbel.nl/bijbel/NBV21/';

// ‘Veertien kerken in Houten, Schalkwijk, ’t Goy en Tull en ’t Waal’: altijd uit de gegevens, nooit met de hand.
const GETALLEN = ['Geen', 'Eén', 'Twee', 'Drie', 'Vier', 'Vijf', 'Zes', 'Zeven', 'Acht', 'Negen', 'Tien', 'Elf', 'Twaalf', 'Dertien', 'Veertien', 'Vijftien', 'Zestien', 'Zeventien', 'Achttien', 'Negentien', 'Twintig'];
const aantalWoord = (n) => GETALLEN[n] || String(n);
function plaatsenZin(lijst) {
  const p = [...new Set(lijst.map((k) => k.plaats))];
  return p.length > 1 ? `${p.slice(0, -1).join(', ')} en ${p[p.length - 1]}` : p[0] || 'Houten';
}

function woordKeuze(w, site) {
  const hulp = w.hulp === 'hulplijnen'
    ? html`<p class="keuze-hulp">Gaat het echt niet goed? Praat met je huisarts, of bel ${site.hulplijnen[0].naam}: <a href="tel:${site.hulplijnen[0].tel}">${site.hulplijnen[0].nummer}</a> (gratis, dag en nacht).</p>`
    : w.hulp ? html`<p class="keuze-hulp">${w.hulp}</p>` : '';
  return html`<details class="keuze" name="gevoel" id="gevoel-${w.id}">
    <summary class="keuze-kop"><span class="keuze-label">${w.woord}?</span><span class="plusje" aria-hidden="true"></span></summary>
    <div class="keuze-antwoord">
      <p class="keuze-herkenning">${w.herkenning}</p>
      <div class="keuze-hoop"><p>${w.hoop}</p><p class="keuze-bron">Eigen woorden, naar <a href="${BIJBEL}${w.code}" rel="noopener">${w.bijbel}</a></p></div>
      <p>${w.kerk}</p>
      ${hulp}
      <ul class="keuze-stappen" role="list" aria-label="Verder">
        <li><a class="knop knop--vol" href="/ontdek-het-geloof/">Ontdek Jezus</a></li>
      </ul>
      ${w.extra ? html`<p><a class="pijllink pijllink--sterk" href="${w.extra.href}">${w.extra.tekst}</a></p>` : ''}
    </div>
  </details>`;
}

export function inhoud(ctx) {
  const { site, kerken, woorden } = ctx;
  const wissel = woorden.woorden.filter((w) => w.wissel).map((w) => ({ id: w.id, w: `${w.woord}?` }));
  const eerste = wissel[0];

  return html`
<section class="held" aria-labelledby="held-kop">
  <div class="held-binnen">
    <div class="held-tekst">
      <p class="bovenregel held-boven onthul">Houten · Schalkwijk · ’t Goy</p>
      <div class="wissel-blok onthul">
        <p class="wissel-regel"><a class="wissel" href="#gevoel-${eerste.id}" data-woord="${eerste.id}" data-woorden="${JSON.stringify(wissel)}">${eerste.w}</a></p>
        <p class="wissel-knoppen" hidden><button type="button" class="tekstknop" data-ander>Ander woord</button><button type="button" class="tekstknop" data-pauze aria-pressed="false">Pauze</button></p>
      </div>
      <h1 class="held-kop onthul" id="held-kop">Kom naar de kerk. <em>Er is plek voor jou.</em></h1>
      <p class="lead held-lead onthul">Een uitnodiging van christenen uit Houten en omgeving om Jezus Christus en de kerk te leren kennen. Kom zoals je bent.</p>
      <p class="knoppen onthul">
        <a class="knop knop--vol" href="#kerken">Vind een kerk</a>
        <a class="knop" href="#gevoel">Wat houdt je bezig?</a>
      </p>
    </div>
    <a class="held-merk" href="/over-ons/#logo-betekenis" aria-label="De betekenis van ons logo">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}" class="held-merk-svg" aria-hidden="true" focusable="false">${raw(beeldmerkInhoud({ donker: false, sterkte: 1.2 }))}</svg>
    </a>
  </div>
</section>

<section class="uitnodiging" aria-label="Een uitnodiging van Jezus">
  <div class="uitnodiging-binnen onthul">
    <span class="uitnodiging-merk" aria-hidden="true">${raw(vlakSvg({ donker: false, titel: '' }))}</span>
    ${bijbeltekst(site, { klasse: 'uitnodiging-vers' })}
  </div>
</section>

<section class="buurt" id="kerken" aria-labelledby="buurt-kop">
  <div class="buurt-binnen">
    <div class="sectiekop">
      <p class="bovenregel">Waar kun je heen?</p>
      <h2 class="kop-2" id="buurt-kop">Kerken bij jou in de buurt</h2>
      <p class="lead">${aantalWoord(kerken.kerken.length)} kerken in ${plaatsenZin(kerken.kerken)}: protestants, reformatorisch, evangelisch en rooms-katholiek.</p>
    </div>
    ${kerkenkaart(kerken.kerken, { kopNiveau: 2 })}
    <p class="buurt-voet"><a class="knop knop--vol" href="/kerken/">Alle kerken: tijden, filters en route</a></p>
  </div>
</section>

<section class="gevoel" id="gevoel" aria-labelledby="gevoel-kop">
  <div class="gevoel-binnen">
    <div class="gevoel-intro">
      <p class="bovenregel">Kies wat bij je past</p>
      <h2 class="kop-2" id="gevoel-kop">Wat houdt je bezig?</h2>
      <p class="gevoel-uitleg">Je keuze blijft op je eigen scherm; we bewaren niets.</p>
    </div>
    <div class="gevoel-keuzes">
      ${woorden.woorden.map((w) => woordKeuze(w, site))}
    </div>
  </div>
</section>

<section class="kern" aria-labelledby="kern-kop">
  <div class="kern-binnen">
    <div class="kern-kop">
      <p class="bovenregel">Waar het om draait</p>
      <h2 class="kop-2" id="kern-kop">Wie is <em>Jezus?</em></h2>
    </div>
    <div class="kern-tekst">
      <p>Jezus genas zieken, zocht mensen op die anderen links lieten liggen en vertelde over God als een Vader die op zijn kinderen wacht. Christenen geloven dat Hij de Zoon van God is.</p>
      <p>Aan het kruis gaf Hij zijn leven voor onze zonden, zodat wij met God verzoend kunnen worden. Op de derde dag stond Hij op uit de dood: de dood heeft niet het laatste woord.</p>
      <p>Vergeving en een nieuw leven kun je niet verdienen; God geeft ze uit genade. Wie Jezus vertrouwt en volgt, leert God eren en de mensen om zich heen liefhebben.</p>
      <p class="knoppen"><a class="knop knop--vol" href="/ontdek-het-geloof/">Lees meer over Jezus</a> <a class="pijllink" href="/waarom-naar-de-kerk/">Waarom naar de kerk?</a></p>
    </div>
  </div>
</section>

<section class="gebed" id="onze-vader" aria-labelledby="gebed-kop">
  <div class="gebed-binnen">
    <p class="bovenregel">Bidden</p>
    <h2 class="kop-2" id="gebed-kop">Weet je niet wat je moet bidden?</h2>
    <p class="lead">Jezus heeft het ons geleerd. Christenen over de hele wereld bidden het al bijna tweeduizend jaar. Bid het mee, hardop of in stilte.</p>
    <figure class="gebed-tekst">
      <blockquote><p>${ONZE_VADER.map((r, i) => html`${i ? raw('<br>') : ''}${r}`)}</p></blockquote>
      <figcaption>Het Onze Vader, naar Mattheüs 6:9-13 · oecumenische tekst (Raad van Kerken)</figcaption>
    </figure>
  </div>
</section>

<section class="dienst" id="ochtend" aria-labelledby="dienst-kop">
  <div class="dienst-binnen">
    <div class="sectiekop">
      <p class="bovenregel">Wat gebeurt er in de kerk?</p>
      <h2 class="kop-2" id="dienst-kop">Een zondagochtend, ongeveer zo.</h2>
      <p class="lead">Elke kerk doet het op haar eigen manier, maar dit kom je meestal tegen. Een dienst duurt een uur tot anderhalf uur.</p>
    </div>
    ${zondagochtend()}
    <p class="dienst-meer"><a class="pijllink pijllink--sterk" href="/voor-het-eerst/">Vragen over een eerste keer, en kerkelijke woorden uitgelegd</a></p>
  </div>
</section>

<a class="zweefknop" href="/kerken/" data-zweefknop hidden>Vind een kerk</a>

<section class="slot" aria-labelledby="slot-kop">
  <div class="slot-binnen">
    <h2 class="slot-kop" id="slot-kop">Er is plek voor jou.</h2>
    <p class="lead">Je hoeft niet te weten waar je uitkomt. Begin met één keer komen, alleen of met iemand die je kent.</p>
    <p class="knoppen"><a class="knop knop--vol" href="/kerken/">Kies een kerk voor komende zondag</a> <a class="knop" href="/activiteiten/">Bekijk de activiteiten</a></p>
  </div>
</section>
`;
}

export function jsonld(ctx) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: ctx.site.naam,
    url: ctx.site.domein + '/',
    inLanguage: 'nl-NL',
    description: ctx.site.omschrijving
  };
}
