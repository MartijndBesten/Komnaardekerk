// Instellingen en kerkenlijst voor de Worker, rechtstreeks uit content/ (esbuild bundelt de JSON mee).
import site from '../content/site.json' with { type: 'json' };
import kerkenData from '../content/kerken.json' with { type: 'json' };

export const INSTELLINGEN = site.reacties;
// Alle kerken in kerken.json (ook in modus 'productie' kan een kerk die nog niet getoond wordt reageren).
export const KERKEN = kerkenData.kerken.map((k) => ({ id: k.id, naam: k.naam, plaats: k.plaats }));
