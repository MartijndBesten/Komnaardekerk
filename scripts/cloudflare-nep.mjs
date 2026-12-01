// Laat Node de Worker-bundel (.uitrol/komnaardekerk.mjs) importeren voor TEST_BUNDEL=1:
// de ingebouwde Cloudflare-modules worden vervangen door kleine nepversies. Alleen voor tests.
import { register } from 'node:module';

const NEP = {
  'cloudflare:workers': 'export class DurableObject { constructor(ctx, env) { this.ctx = ctx; this.env = env; } }',
  'cloudflare:sockets': "export function connect() { throw new Error('geen sockets in de test; gebruik env.__verbind'); }",
  'cloudflare:email': 'export class EmailMessage { constructor(from, to, raw) { Object.assign(this, { from, to, raw }); } }'
};
const hooks = `
const NEP = ${JSON.stringify(NEP)};
export async function resolve(specifier, context, next) {
  if (NEP[specifier]) return { url: 'nep:' + specifier, shortCircuit: true };
  return next(specifier, context);
}
export async function load(url, context, next) {
  if (url.startsWith('nep:')) return { format: 'module', source: NEP[url.slice(4)], shortCircuit: true };
  return next(url, context);
}`;
register(`data:text/javascript,${encodeURIComponent(hooks)}`);
