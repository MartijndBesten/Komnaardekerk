import { esc, render } from './html.mjs';

// Bezoekerscontrole 30-11-2026: vijf heldere keuzes in het hoofdmenu, de twee centrale (Jezus, een kerk) voorop.
// ‘Waarom de kerk?’ en ‘Samen gaan’ overlapten met ‘Het geloof’ en ‘Voor het eerst’; ze staan nog in de voet.
export const NAVIGATIE = [
  { pad: '/ontdek-het-geloof/', tekst: 'Wie is Jezus?' },
  { pad: '/kerken/', tekst: 'Kerken' },
  { pad: '/voor-het-eerst/', tekst: 'Voor het eerst' },
  { pad: '/activiteiten/', tekst: 'Activiteiten' },
  { pad: '/over-ons/', tekst: 'Over ons' }
];
const VOET_EXTRA = [
  { pad: '/waarom-naar-de-kerk/', tekst: 'Waarom naar de kerk?' },
  { pad: '/samen-naar-de-kerk/', tekst: 'Samen naar de kerk' }
];

function navLinks(pad, klasse) {
  return NAVIGATIE.map((n) => {
    const actief = pad === n.pad || (n.pad !== '/' && pad.startsWith(n.pad));
    return `<li><a class="${klasse}" href="${n.pad}"${actief ? ' aria-current="page"' : ''}>${esc(n.tekst)}</a></li>`;
  }).join('');
}

export function layout(ctx, pagina, inhoud) {
  const { site, pad, versie } = ctx;
  const titel = pagina.titel ? `${pagina.titel} · ${site.naam}` : `${site.naam} Er is plek voor jou · ${site.regio}`;
  const omschrijving = pagina.omschrijving || site.omschrijving;
  const canonical = site.domein + pad;
  const concept = site.modus === 'concept';
  const jsonld = pagina.jsonld
    ? `<script type="application/ld+json">${JSON.stringify(pagina.jsonld).replace(/</g, '\\u003c')}</script>`
    : '';
  const thema = pagina.thema ? ` data-thema="${esc(pagina.thema)}"` : '';
  const ogBeeld = pagina.ogBeeld || '/merk/deelbeeld.jpg';

  return `<!doctype html>
<html lang="nl" class="geen-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titel)}</title>
<meta name="description" content="${esc(omschrijving)}">
${(site.indexeren === true && !pagina.noindex) || pagina.bestand === '404.html' ? '' : '<meta name="robots" content="noindex">'}
${pagina.bestand === '404.html' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(canonical)}">`}
<meta name="theme-color" content="#FFFAF0">
<meta property="og:type" content="website">
<meta property="og:locale" content="nl_NL">
<meta property="og:site_name" content="${esc(site.naam)}">
<meta property="og:title" content="${esc(pagina.titel || 'Er is plek voor jou.')}">
<meta property="og:description" content="${esc(omschrijving)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(site.domein + ogBeeld)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Kom naar de kerk. Er is plek voor jou.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/merk/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/merk/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/newsreader-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/atkinson-next.woff2" as="font" type="font/woff2" crossorigin>
${pagina.preload ? `<link rel="preload" href="${esc(pagina.preload.href)}" as="image" type="image/webp"${pagina.preload.srcset ? ` imagesrcset="${esc(pagina.preload.srcset)}" imagesizes="${esc(pagina.preload.sizes)}"` : ''} fetchpriority="high">` : ''}
<script src="/js/vroeg.js?v=${versie.vroeg}"></script>
<link rel="stylesheet" href="/css/site.css?v=${versie.css}">
<script src="/js/site.js?v=${versie.js}" defer></script>
${jsonld}
</head>
<body${thema}>
<a class="overslaan" href="#inhoud">Naar de inhoud</a>
<header class="kop">
  ${concept ? `<p class="conceptbalk"><strong>Conceptversie</strong> · Deze site is nog in ontwikkeling. De gegevens van de kerken komen van hun eigen websites.</p>` : ''}
  <div class="kop-binnen">
    <a class="merk-link" href="/"><img class="kop-logo" src="/merk/logo/logo-horizontaal.svg" width="320" height="47" alt="${esc(site.naam)} Naar de startpagina"></a>
    <nav class="hoofdnav" aria-label="Hoofdmenu">
      <button class="menuknop" type="button" aria-expanded="false" aria-controls="hoofdmenu"><span class="menuknop-tekst">Menu</span><span class="menuknop-streepjes" aria-hidden="true"></span></button>
      <ul id="hoofdmenu" class="hoofdmenu">${navLinks(pad, 'hoofdmenu-link')}</ul>
    </nav>
  </div>
</header>
<main id="inhoud" tabindex="-1">
${render(inhoud)}
</main>
<footer class="voet">
  <div class="voet-binnen">
    <div class="voet-merk">
      <img class="voet-logo" src="/merk/logo/logo-staand-donker.svg" width="150" height="153" alt="${esc(site.naam)}">
      <p class="voet-zin">Een uitnodiging om Jezus Christus en de christelijke gemeente te leren kennen, in ${esc(site.regio)}.</p>
      <p class="voet-klein">Zonder cookies en zonder tracking.</p>
    </div>
    <nav class="voet-nav" aria-label="Onderaan de pagina">
      <ul>
        <li><a href="/">Home</a></li>
        ${navLinks(pad, '')}
        ${VOET_EXTRA.map((n) => `<li><a href="${n.pad}"${pad === n.pad ? ' aria-current="page"' : ''}>${esc(n.tekst)}</a></li>`).join('')}
        <li><a href="/privacy/">Privacy</a></li>
        ${site.contact?.emailInitiatief ? '<li><a href="/over-ons/#contact">Contact</a></li>' : ''}
        ${concept ? '<li><a href="/ontwerp/">Ontwerp en merk (concept)</a></li>' : ''}
      </ul>
    </nav>
    ${site.verwant?.sites?.length ? `<section class="voet-verwant" aria-labelledby="voet-verwant-kop">
      <h2 class="voet-kop" id="voet-verwant-kop">Ook ontdekken</h2>
      <ul>
        ${site.verwant.sites.map((v) => `<li><a href="${esc(v.url)}" rel="noopener">${esc(v.naam)}</a><span>${esc(v.zin)}</span></li>`).join('\n        ')}
      </ul>
    </section>` : ''}
  </div>
  <div class="voet-onder">
    <p>${concept ? 'Conceptversie · ' : ''}${esc(site.domeinNaam)}</p>
    <p class="maker"><a href="https://denckh.nl" rel="noopener">Concept en realisatie door <img src="/merk/denckh/denckh-logo-signature-light.svg" width="72" height="22" alt="Denckh."></a></p>
  </div>
</footer>
</body>
</html>
`;
}
