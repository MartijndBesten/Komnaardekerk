// Permanente doorverwijzing naar het hoofddomein (zelfde pad en zoekvraag), of null.
// regels = { hoofd, altijd: [...], naActivering: [...] } uit content/site.json (via scripts/bundel.mjs).
// 'naActivering' geldt pas als de Worker HOOFDDOMEIN_ACTIEF=ja heeft (gezet door scripts/uitrol-preview.mjs).
export function omleiding(url, env = {}, regels) {
  if (!regels?.hoofd || url.hostname === regels.hoofd) return null;
  const actief = env.HOOFDDOMEIN_ACTIEF === 'ja';
  if ((regels.altijd || []).includes(url.hostname) || (actief && (regels.naActivering || []).includes(url.hostname))) {
    return `https://${regels.hoofd}${url.pathname}${url.search}`;
  }
  return null;
}
