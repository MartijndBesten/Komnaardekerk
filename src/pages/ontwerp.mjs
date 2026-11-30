import { html, raw, esc } from '../lib/html.mjs';
import { paginaKop } from '../lib/onderdelen.mjs';

// Alleen in conceptmodus (scripts/build.mjs slaat deze pagina over in productie).
// Technische details (versies, kleuren, letters, regels) staan in docs/LOGO.md. De uitleg komt uit content/logo.json
// en staat publiek op /over-ons/ (deze pagina is alleen een werkdocument).
export const pagina = {
  pad: '/ontwerp/',
  titel: 'Ontwerp en merk (concept)',
  omschrijving: 'Wat het logo Het raakpunt van Kom naar de kerk betekent. Werkdocument, geen onderdeel van de publieke site.',
  alleenConcept: true,
  sitemap: false
};

export function inhoud({ logo }) {
  return html`
${paginaKop({
  boven: 'Werkdocument · concept',
  titel: 'Ontwerp en <em>merk</em>',
  lead: 'Wat het logo van Kom naar de kerk betekent. Bedoeld om met de kerken te bespreken; geen onderdeel van de publieke site.'
})}

<section class="ow" aria-labelledby="ow-verhaal">
  <div class="ow-binnen">
    <figure class="ow-beeld"><img src="/merk/logo/beeldmerk-donker.svg" alt="${logo.beeld.alt}" width="272" height="312"></figure>
    <h2 class="kop-2" id="ow-verhaal">${logo.naam}</h2>
    <p class="lead">${raw(esc(logo.alineas[0]).replace('De schepping van Adam', '<em>De schepping van Adam</em>'))}</p>
    ${logo.alineas.slice(1).map((a) => html`<p>${a}</p>`)}
    <p class="klein">Op de publieke site staat deze uitleg op <a href="/over-ons/#logo-betekenis">Over ons</a>.</p>
  </div>
</section>
`;
}
