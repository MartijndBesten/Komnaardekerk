import { html } from '../lib/html.mjs';
import { paginaKop, hulplijnen } from '../lib/onderdelen.mjs';
import { raw } from '../lib/html.mjs';

export const pagina = {
  pad: '/samen-naar-de-kerk/',
  titel: 'Samen naar de kerk',
  omschrijving: 'Samen met iemand naar een kerk in Houten of omgeving: tips, contact met een kerk en andere plekken om kennis te maken.'
};

// Handig om te weten: tips, geen stappenplan. Redactie 30-11-2026: geen begeleiding beloven die niet georganiseerd is.
const TIPS = [
  ['Met wie?', 'Een vriend, een buurvrouw, je partner of je kind. Samen binnenlopen is vaak makkelijker dan alleen.'],
  ['Welke kerk?', 'Op de kaart zie je waar de kerken zijn. Bij elke kerk staan de tijden van de diensten en een link naar de eigen website.'],
  ['Eerst online kijken?', 'Veel kerken zenden hun diensten uit. Zo zie je vooraf hoe het eruitziet.'],
  ['Op tijd', 'Kom een paar minuten eerder, dan kies je rustig een plek. Ben je later, dan schuif je achteraan aan.'],
  ['Zeggen dat je nieuw bent?', 'Dat kan bij de deur. Dan kunnen mensen je wegwijs maken.']
];

function formulier(ctx) {
  const { site, kerken } = ctx;
  const status = site.contact.status;
  if (status === 'uit') {
    return html`<div class="formulier-uit">
      <p>Een contactformulier komt hier zodra de kerken de opvolging samen hebben geregeld. Tot die tijd kun je rechtstreeks contact opnemen met een van de <a href="/kerken/">kerken in ${site.plaats}</a>. Bij elke kerk staat wie je kunt bellen of mailen.</p>
    </div>`;
  }
  const form = html`<form class="formulier" action="/api/contact" method="post" novalidate data-contactformulier data-status="${status}">
    ${status === 'voorbeeld'
      ? html`<p class="formulier-voorbeeld" role="note"><strong>Voorbeeld.</strong> Dit formulier verstuurt nog niets. Het gaat pas aan als de kerken de opvolging echt hebben geregeld.</p>`
      : ''}
    <div class="foutoverzicht" data-foutoverzicht tabindex="-1" hidden>
      <h3 class="kop-4">Nog niet helemaal compleet</h3>
      <ul></ul>
    </div>

    <fieldset class="veld veld--keuze">
      <legend>Waar kunnen we je mee helpen?</legend>
      <label class="keuzerondje"><input type="radio" name="soort" value="samen" checked> <span>Ik wil graag samen naar een kerk</span></label>
      <label class="keuzerondje"><input type="radio" name="soort" value="gesprek"> <span>Ik wil graag een keer praten</span></label>
      <label class="keuzerondje"><input type="radio" name="soort" value="vraag"> <span>Ik heb een vraag</span></label>
    </fieldset>

    <div class="veld">
      <label for="voornaam">Je voornaam</label>
      <input id="voornaam" name="voornaam" type="text" autocomplete="given-name" maxlength="60" required aria-describedby="voornaam-fout">
      <p class="veld-fout" id="voornaam-fout" hidden></p>
    </div>

    <fieldset class="veld veld--groep" aria-describedby="bereik-uitleg bereik-fout">
      <legend>Hoe kunnen we je bereiken?</legend>
      <p class="veld-uitleg" id="bereik-uitleg">Vul er minstens één in. We gebruiken het alleen om jou terug te bellen of te mailen.</p>
      <div class="veld">
        <label for="email">E-mailadres</label>
        <input id="email" name="email" type="email" autocomplete="email" inputmode="email" maxlength="120">
      </div>
      <div class="veld">
        <label for="telefoon">Telefoonnummer</label>
        <input id="telefoon" name="telefoon" type="tel" autocomplete="tel" inputmode="tel" maxlength="20">
      </div>
      <p class="veld-fout" id="bereik-fout" hidden></p>
    </fieldset>

    <div class="veld">
      <label for="kerk">Heb je al een kerk in gedachten? <span class="optioneel">(mag leeg blijven)</span></label>
      <select id="kerk" name="kerk">
        <option value="">Maakt niet uit, denk met me mee</option>
        ${kerken.kerken.map((k) => html`<option value="${k.id}">${k.naam}${k.voorbeeld ? ' (voorbeeld)' : ''}</option>`)}
      </select>
    </div>

    <div class="veld">
      <label for="bericht">Wil je nog iets kwijt? <span class="optioneel">(mag leeg blijven)</span></label>
      <textarea id="bericht" name="bericht" rows="4" maxlength="600" aria-describedby="bericht-uitleg"></textarea>
      <p class="veld-uitleg" id="bericht-uitleg">Bijvoorbeeld wanneer je het best bereikbaar bent. Persoonlijke dingen bespreek je liever in het gesprek zelf.</p>
    </div>

    <div class="veld veld--vinkje">
      <label class="vinkje"><input type="checkbox" name="toestemming" value="ja" required aria-describedby="toestemming-fout"> <span>Ik geef toestemming dat mijn gegevens worden gebruikt om contact met mij op te nemen, zoals beschreven in de <a href="/privacy/">privacyverklaring</a>. Ik kan die toestemming altijd intrekken.</span></label>
      <p class="veld-fout" id="toestemming-fout" hidden></p>
    </div>

    <div class="honing" aria-hidden="true">
      <label for="website">Laat dit veld leeg</label>
      <input id="website" name="website" type="text" tabindex="-1" autocomplete="off">
    </div>
    <input type="hidden" name="t" value="" data-starttijd>

    <p><button class="knop knop--vol" type="submit">Verstuur</button></p>
    <p class="klein">Je ontvangt geen nieuwsbrief en je wordt nergens ingeschreven. Iemand neemt ${site.contact.reactietermijn} persoonlijk contact met je op.</p>
  </form>
  <div class="bedankt" data-bedankt tabindex="-1" hidden>
    <h3 class="kop-3">Dank je wel<span data-bedankt-naam></span>.</h3>
    <p data-bedankt-tekst>Iemand neemt ${site.contact.reactietermijn} contact met je op.</p>
  </div>`;
  if (status === 'voorbeeld') {
    return html`<details class="voorbeeldformulier" id="voorbeeldformulier">
      <summary class="voorbeeldformulier-kop">Bekijk hoe het contactformulier eruit gaat zien <span class="klein">(voorbeeld, verstuurt niets)</span></summary>
      ${form}
    </details>`;
  }
  return form;
}

export function inhoud(ctx) {
  const { site } = ctx;
  return html`
${paginaKop({
  boven: 'Samen naar de kerk',
  titel: 'Samen gaan is vaak <em>makkelijker.</em>',
  lead: 'Neem iemand mee die je kent. Wil je dat iemand van een kerk je ontvangt of met je meegaat? Vraag het dan aan die kerk zelf. Via deze website kun je dat niet aanvragen.',
  lijnNaam: 'samen'
})}

<section class="voorbereiden" aria-labelledby="handig-kop">
  <div class="voorbereiden-binnen">
    <h2 class="kop-2" id="handig-kop">Handig om te weten</h2>
    <ul class="tips-lijst">
      ${TIPS.map(([kop, tekst]) => html`<li class="tip onthul"><h3 class="kop-3">${kop}</h3><p>${tekst}</p></li>`)}
    </ul>
    <p class="knoppen"><a class="knop knop--vol" href="/#kerken">Bekijk de kerken op de kaart</a> <a class="knop" href="/#ochtend">Hoe gaat een kerkdienst ongeveer?</a></p>
  </div>
</section>

<section class="praten" aria-labelledby="contact-kop">
  <div class="praten-binnen">
    <div class="praten-uitleg" id="samen">
      <h2 class="kop-2" id="contact-kop">Een vraag aan een kerk?</h2>
      <p>Elke kerk heeft een eigen website met contactgegevens. Daar kun je terecht met een vraag, of als je een gesprek wilt met een predikant, pastor of pastoor.</p>
      <p><a class="pijllink pijllink--sterk" href="/kerken/">Naar de kerken en hun contactgegevens</a></p>
    </div>
    ${site.contact.status === 'uit' ? '' : html`<div class="praten-formulier">${formulier(ctx)}</div>`}
  </div>
</section>

<section class="anders" aria-labelledby="anders-kop">
  <div class="anders-binnen">
    <div>
      <h2 class="kop-3" id="anders-kop">Ben je nieuwsgierig, maar nog niet toe aan een dienst?</h2>
      <p>Er zijn ook andere plekken om kennis te maken: een maaltijd, een cursus of een avond waar ruimte is voor vragen.</p>
      <p><a class="pijllink pijllink--sterk" href="/activiteiten/">Bekijk de activiteiten</a></p>
    </div>
    ${hulplijnen(site)}
  </div>
</section>
`;
}
