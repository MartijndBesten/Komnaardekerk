import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { omleiding } from '../worker/omleiding.js';

const site = JSON.parse(readFileSync(new URL('../content/site.json', import.meta.url), 'utf8'));
const regels = { hoofd: site.hoofddomein, altijd: site.omleiden.altijd, naActivering: site.omleiden.naActivering };
const u = (s) => new URL(s);

test('hoofddomein is komnaardekerk.nu en wordt niet omgeleid', () => {
  assert.equal(site.hoofddomein, 'komnaardekerk.nu');
  assert.equal(site.domein, 'https://komnaardekerk.nu');
  assert.equal(omleiding(u('https://komnaardekerk.nu/kerken/'), { HOOFDDOMEIN_ACTIEF: 'ja' }, regels), null);
});

test('www gaat altijd met hetzelfde pad naar het hoofddomein', () => {
  assert.equal(omleiding(u('https://www.komnaardekerk.nu/kerken/sionkerk/?x=1'), {}, regels), 'https://komnaardekerk.nu/kerken/sionkerk/?x=1');
});

test('het oude subdomein stuurt pas door als het hoofddomein actief is', () => {
  const oud = u('https://komnaardekerk.martijndenbesten.com/voor-het-eerst/');
  assert.equal(omleiding(oud, {}, regels), null);
  assert.equal(omleiding(oud, { HOOFDDOMEIN_ACTIEF: 'nee' }, regels), null);
  assert.equal(omleiding(oud, { HOOFDDOMEIN_ACTIEF: 'ja' }, regels), 'https://komnaardekerk.nu/voor-het-eerst/');
});

test('zoekmachines: centrale schakelaar staat uit tot de lancering', () => {
  assert.equal(site.indexeren, false);
});
