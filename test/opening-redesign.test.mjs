import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const page = fs.readFileSync('src/pagina.mjs', 'utf8');
const css = fs.readFileSync('src/beatriz.css', 'utf8');
const build = fs.readFileSync('scripts/build.mjs', 'utf8');

test('a página abre logo, sem filme a tapar o primeiro ecrã', () => {
  assert.doesNotMatch(page + build, /class="intro|intro-video/);
  assert.match(page, /O cesto encheu\. A Beatriz passa\./);
});

test('irmãs, não gémeas: a Beatriz tem letra e cores próprias e a Elite guarda as dela', () => {
  assert.match(css, /--ink:#00365a/);
  assert.match(css, /--rose:#d61a5c/);
  assert.match(css, /body\{[^}]*Nunito/);
  assert.match(css, /\.casa-elite\{[^}]*DM/);
});

test('os ícones vêm de um conjunto profissional e o WhatsApp é o oficial', () => {
  const icones = fs.readFileSync('src/icones.mjs', 'utf8');
  assert.match(icones, /Tabler Icons/);
  assert.match(icones, /M17\.472 14\.382/);
  assert.doesNotMatch(page, /const s = \{/);
});

test('sem fotografias de fora nem numeração decorativa', () => {
  assert.doesNotMatch(page + build, /unsplash|pexels/);
  assert.doesNotMatch(page, />0[1-9]</);
});
