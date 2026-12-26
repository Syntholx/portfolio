// AI-assisted smoke checks of source, data and build files, not browser interactions.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { translations } from './test-translations.mjs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const exists = (path) => existsSync(new URL(path, import.meta.url));

test('PL, NL and EN have matching keys and non-empty nested text', () => {
  assert.deepEqual(Object.keys(translations).sort(), ['en', 'nl', 'pl']);
  const keys = Object.keys(translations.pl).sort();
  function check(value, path) {
    if (typeof value === 'string') assert.ok(value.trim().length > 0, path);
    else {
      assert.ok(value && typeof value === 'object', path);
      assert.ok(Object.keys(value).length > 0, path);
      for (const [key, child] of Object.entries(value)) check(child, `${path}.${key}`);
    }
  }
  for (const [language, texts] of Object.entries(translations)) {
    assert.deepEqual(Object.keys(texts).sort(), keys, language);
    check(texts, language);
  }
});

test('retired Polish TSM screenshots are absent', () => {
  assert.ok(!read('./src/pages/TsmProjectPage.tsx').includes('/images/tsm/'));
  for (const image of ['list', 'details', 'archive']) {
    assert.ok(!exists(`./public/images/tsm/tsm-ticket-${image}.png`));
    assert.ok(!exists(`./dist/images/tsm/tsm-ticket-${image}.png`));
  }
});

test('React declares home, about, project and fallback routes', () => {
  const source = read('./src/App.tsx');
  for (const route of ['/', '/o-mnie', '/projekty/tsm/', '/projekty/luma/', '*']) {
    assert.ok(source.includes(`path="${route}"`), route);
  }
});

test('retired demo redirects are retained and copied into dist', () => {
  const redirects = read('./public/_redirects');
  const rules = redirects.split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith('#'));
  assert.deepEqual(rules.sort(), [
    '/tsm-demo /#projekty 302', '/tsm-demo/* /#projekty 302',
    '/tsm /#projekty 302', '/tsm/* /#projekty 302',
  ].sort());
  assert.equal(read('./dist/_redirects'), redirects);
});

test('build contains bundled assets and allows Cloudflare default SPA fallback', () => {
  const html = read('./dist/index.html');
  assert.match(html, /id="root"/);
  assert.ok(!html.includes('src/main.tsx'));
  const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"\s]+)"/g)];
  assert.ok(assets.length >= 2, 'Expected JavaScript and CSS assets');
  for (const [, asset] of assets) assert.ok(exists(`./dist${asset}`), asset);
  assert.ok(!exists('./dist/404.html'), 'A root 404.html disables default SPA routing');
  for (const historicalFile of ['script.js', 'styles.css', 'tsm-demo/index.html']) {
    assert.ok(!exists(`./dist/${historicalFile}`), historicalFile);
  }
});

test('retired TSM mockup is absent from source and deployment', () => {
  assert.ok(!exists('./tsm-demo/index.html'));
  assert.ok(!exists('./tsm-demo/local.html'));
  assert.ok(!exists('./dist/tsm-demo'));
});

test('project previews are included in the production build', () => {
  for (const image of ['hero/luma-store.webp', 'projects/tsm-dashboard.webp']) {
    assert.ok(exists('./dist/images/' + image), image);
  }
});
