import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const page = fs.readFileSync('src/pagina.mjs', 'utf8');
const css = fs.readFileSync('src/beatriz.css', 'utf8');
const build = fs.readFileSync('scripts/build.mjs', 'utf8');

test('a página abre logo, sem filme a tapar o primeiro ecrã', () => {
  assert.doesNotMatch(page + build, /class="intro|intro-video/);
  assert.match(page, /A sua roupa, tratada como merece\./);
});

test('a Beatriz e a Elite partilham letra e azul, e cada uma guarda a sua cor', () => {
  assert.match(css, /--navy:#0a2958/);
  assert.match(css, /--rose:#c8174f/);
  assert.match(css, /font:17px\/1\.55 DM/);
  assert.match(css, /\.hero-elite/);
});

test('sem fotografias de fora nem numeração decorativa', () => {
  assert.doesNotMatch(page + build, /unsplash|pexels/);
  assert.doesNotMatch(page, />0[1-9]</);
});
