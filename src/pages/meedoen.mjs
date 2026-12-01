import { html } from '../lib/html.mjs';
import { paginaKop, dienstenKort } from '../lib/onderdelen.mjs';

// Reactie- en bevestigingspagina voor de kerken (opdracht Martijn 1-12-2026, voor Gerard).
// /meedoen/ is de algemene link; /meedoen/<kerk>/ selecteert de kerk vooraf. Niet in het menu of de sitemap,
// altijd noindex. Geen openbare lijst van wie wel of niet reageerde: dat staat alleen in /beheer/.
// Verwerking: POST /api/reactie (worker/meedoen.js). Met JavaScript blijft de bevestiging op de pagina;
// zonder JavaScript volgt /meedoen/bedankt/.

const VERMELDING = [
  ['akkoord', 'Ja, akkoord'],
  ['aanpassingen', 'Ja, met enkele aanpassingen'],
  ['overleg', 'We willen graag eerst overleggen'],
  ['niet', 'We willen voorlopig niet vermeld worden']
];
const BETROKKENHEID = [
  ['website', 'Meedenken over de website'],
  ['activiteiten', 'Gezamenlijke missionaire activiteiten'],
  ['opdehoogte', 'Op de hoogte blijven']
];

const adresVan = (k) => (k.adres ? `${k.adres}, ${k.postcode ? `${k.postcode} ` : ''}${k.plaats}` : `${k.plaats} (adres: zie website)`);

// Wat er nu over de kerk op de site staat. `publiek`: heeft de kerk een eigen pagina op de site?
function kerkInfo(kerk, { zichtbaar, publiek }) {
  return html`<div class="meedoen-kerk" data-kerk-info="${kerk.id}"${zichtbaar ? '' : html` hidden`}>
    <p class="meedoen-kerk-boven">Zo staat ${kerk.naam} nu op de website</p>
    <dl class="meedoen-feiten">
      <div><dt>Naam</dt><dd>${kerk.naam}</dd></div>
      <div><dt>Adres</dt><dd>${adresVan(kerk)}</dd></div>
      <div><dt>Diensten</dt><dd>${dienstenKort(kerk)}</dd></div>
      <div><dt>Website</dt><dd><a href="${kerk.website}" rel="noopener">${kerk.website.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}</a></dd></div>
    </dl>
    ${publiek ? html`<p><a class="pijllink pijllink--sterk" href="/kerken/${kerk.id}/" target="_blank" rel="noopener">Bekijk de volledige kerkpagina<span class="sr"> van ${kerk.naam} (opent in een nieuw tabblad)</span></a></p>` : ''}
  </div>`;
}

function formulier(ctx, gekozen = null) {
  const kerken = ctx.alleKerken;
  const publiek = new Set(ctx.kerken.kerken.map((k) => k.id));
  const mail = ctx.site.reacties.mailAan;
  return html`<form class="formulier meedoen-formulier" action="/api/reactie" method="post" data-meedoenformulier>
    <div class="foutoverzicht" data-foutoverzicht tabindex="-1" hidden>
      <h2 class="kop-4">Nog niet helemaal compleet</h2>
      <p data-foutmelding></p>
    </div>

    <div class="veld">
      <label for="kerk">Om welke kerk gaat het?</label>
      <select id="kerk" name="kerk" required data-kerkkeuze>
        ${gekozen ? '' : html`<option value="">Kies uw kerk</option>`}
        ${kerken.map((k) => html`<option value="${k.id}"${gekozen?.id === k.id ? html` selected` : ''}>${k.naam} (${k.plaats})</option>`)}
      </select>
    </div>
    <div class="meedoen-kerken" aria-live="polite">
      ${kerken.map((k) => kerkInfo(k, { zichtbaar: gekozen?.id === k.id, publiek: publiek.has(k.id) }))}
    </div>

    <fieldset class="veld veld--keuze">
      <legend>Is uw kerk akkoord met deze vermelding?</legend>
      ${VERMELDING.map(([w, l]) => html`<label class="keuzerondje"><input type="radio" name="vermelding" value="${w}" required data-vermelding> <span>${l}</span></label>`)}
    </fieldset>

    <div class="veld">
      <label for="opmerking">Opmerkingen, correcties of aanvullingen <span class="optioneel" data-opmerking-label>(niet verplicht)</span></label>
      <textarea id="opmerking" name="opmerking" rows="4" maxlength="2000" aria-describedby="opmerking-uitleg"></textarea>
      <p class="veld-uitleg" id="opmerking-uitleg">Bijvoorbeeld een andere tijd, een nieuw adres of iets wat u graag toegevoegd ziet. We verwerken het pas na controle.</p>
    </div>

    <fieldset class="veld veld--keuze">
      <legend>Wilt u verder betrokken zijn? <span class="optioneel">(vrijblijvend)</span></legend>
      ${BETROKKENHEID.map(([w, l]) => html`<label class="vinkje"><input type="checkbox" name="betrokkenheid" value="${w}"> <span>${l}</span></label>`)}
    </fieldset>

    <fieldset class="veld veld--groep">
      <legend>Uw gegevens</legend>
      <div class="veld">
        <label for="naam">Naam</label>
        <input id="naam" name="naam" type="text" autocomplete="name" maxlength="80" required>
      </div>
      <div class="veld">
        <label for="email">E-mailadres</label>
        <input id="email" name="email" type="email" autocomplete="email" inputmode="email" maxlength="120" required>
      </div>
      <div class="veld">
        <label for="functie">Functie <span class="optioneel">(niet verplicht)</span></label>
        <input id="functie" name="functie" type="text" autocomplete="organization-title" maxlength="80" aria-describedby="functie-uitleg">
        <p class="veld-uitleg" id="functie-uitleg">Bijvoorbeeld scriba, predikant of kerkenraadslid.</p>
      </div>
    </fieldset>

    <div class="honing" aria-hidden="true">
      <label for="website">Laat dit veld leeg</label>
      <input id="website" name="website" type="text" tabindex="-1" autocomplete="off">
    </div>
    <input type="hidden" name="t" value="" data-starttijd>

    <p class="meedoen-noot">Instemmen met de vermelding betekent niet dat uw kerk zich verbindt aan financiële bijdragen of aan toekomstige activiteiten. Uw gegevens gebruiken we alleen voor contact over dit initiatief (zie de <a href="/privacy/#reacties-kerken">privacyverklaring</a>).</p>
    <p><button class="knop knop--vol" type="submit" data-verstuur>Verstuur reactie</button></p>
    <p class="klein">Liever mailen? Dat kan ook: <a href="mailto:${mail}">${mail}</a>.</p>
  </form>
  <div class="bedankt meedoen-bedankt" data-bedankt tabindex="-1" hidden>
    <h2 class="kop-3">Hartelijk dank. Uw reactie is ontvangen.</h2>
    <p data-bedankt-tekst></p>
    <p>U ontvangt ook een bevestiging per mail. Correcties en aanvullingen verwerken we pas na controle. Heeft u om overleg gevraagd, dan nemen we contact met u op.</p>
    <p><a class="pijllink" href="/">Naar komnaardekerk.nu</a></p>
  </div>`;
}

function inhoudVoor(ctx, kerk = null) {
  return html`
${paginaKop({
  boven: 'Voor de kerken',
  titel: kerk ? `Klopt de vermelding van <em>${kerk.naam.replace(/[<>&"]/g, '')}?</em>` : 'Klopt de vermelding van <em>uw kerk?</em>',
  lead: 'Kom naar de kerk. nodigt inwoners van Houten en de dorpen uit om kennis te maken met Jezus Christus, het christelijk geloof en de kerken hier. Met respect voor de verschillen tussen de kerken.'
})}

<section class="meedoen" aria-labelledby="meedoen-kop">
  <div class="meedoen-binnen">
    <div class="meedoen-uitleg">
      <h2 class="kop-3" id="meedoen-kop">Uw kerk staat al op de website</h2>
      <p>We nemen alleen gegevens over van de eigen website van de kerk. Wilt u laten weten of dat zo goed is? Het invullen kost een à twee minuten.</p>
      <ul class="vinklijst">
        <li>Geen account of wachtwoord nodig.</li>
        <li>Wijzigingen verwerken we pas na controle.</li>
        <li>Een vermelding zegt niet dat uw kerk het initiatief ondersteunt.</li>
      </ul>
    </div>
    <div class="praten-formulier">${formulier(ctx, kerk)}</div>
  </div>
</section>
`;
}

export const pagina = {
  pad: '/meedoen/',
  titel: 'Reactie van uw kerk',
  omschrijving: 'Voor de kerken in Houten en omgeving: controleer de vermelding van uw kerk op komnaardekerk.nu en laat weten of u akkoord bent.',
  sitemap: false,
  noindex: true,
  alleenMetReacties: true
};

export function inhoud(ctx) {
  return inhoudVoor(ctx);
}

export function paginas(content) {
  return content.alleKerken.map((kerk) => ({
    pagina: {
      pad: `/meedoen/${kerk.id}/`,
      titel: `Reactie ${kerk.naam}`,
      omschrijving: `Voor ${kerk.naam}: controleer de vermelding op komnaardekerk.nu en laat weten of u akkoord bent.`,
      sitemap: false,
      noindex: true,
      alleenMetReacties: true
    },
    inhoud: (ctx) => inhoudVoor(ctx, kerk)
  }));
}

export const bedankt = {
  pagina: { pad: '/meedoen/bedankt/', titel: 'Reactie ontvangen', omschrijving: 'Uw reactie is ontvangen.', sitemap: false, noindex: true, alleenMetReacties: true },
  inhoud: () => html`
${paginaKop({ boven: 'Ontvangen', titel: 'Hartelijk <em>dank.</em>', lead: 'Uw reactie is ontvangen. U krijgt ook een bevestiging per mail.' })}
<section class="tekstpagina"><div class="tekstpagina-binnen">
  <p data-bedankt-dubbel hidden>Deze reactie hadden we al eerder ontvangen. Hij is niet dubbel opgeslagen.</p>
  <p>Correcties en aanvullingen verwerken we pas na controle. Heeft u om overleg gevraagd, dan nemen we contact met u op.</p>
  <p>Instemmen met de vermelding betekent niet dat uw kerk zich verbindt aan financiële bijdragen of aan toekomstige activiteiten.</p>
  <p><a class="knop knop--vol" href="/">Naar komnaardekerk.nu</a> <a class="knop" href="/kerken/">Bekijk de kerken</a></p>
</div></section>`
};

export const nietGelukt = {
  pagina: { pad: '/meedoen/niet-gelukt/', titel: 'Reactie niet verstuurd', omschrijving: 'Uw reactie kon niet worden verstuurd.', sitemap: false, noindex: true, alleenMetReacties: true },
  inhoud: (ctx) => html`
${paginaKop({ boven: 'Niet verstuurd', titel: 'Dat ging helaas <em>mis.</em>', lead: 'Uw reactie is niet verstuurd. Misschien ontbrak er iets, of was er een storing.' })}
<section class="tekstpagina"><div class="tekstpagina-binnen">
  <p>Ga terug naar het formulier, kijk of de kerk, uw keuze, naam en e-mailadres zijn ingevuld, en probeer het nog eens. Kiest u ‘met enkele aanpassingen’? Schrijf dan kort welke.</p>
  <p><a class="knop knop--vol" href="/meedoen/">Terug naar het formulier</a></p>
  <p>Lukt het niet? Mail dan naar <a href="mailto:${ctx.site.reacties.mailAan}">${ctx.site.reacties.mailAan}</a>.</p>
</div></section>`
};
