import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';
import { demoRoute, directoryDemo } from '../src/lib/demo-routes.mjs';

const { outputText } = ts.transpileModule(
  readFileSync(new URL('../src/lib/window-history.ts', import.meta.url), 'utf8'),
  { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } }
);

function setup(navigation, length = 6) {
  const actions = [];
  const api = {};
  const history = { length, go: n => actions.push(n) };
  vm.runInNewContext(outputText, { exports: api, history, window: { navigation } });
  return { ...api, actions, fallback: () => actions.push('fallback') };
}

const folder = { slug: 'tilth', key: 'folder' };
const media = key => ({ ...folder, key });
const smart = { slug: 'smartphrase-builder', key: '/demo/smartphrase-builder/?example=follow-up' };

test('workstation URLs preserve the public app link and distinguish each game view', () => {
  const { windowHash } = setup();
  assert.equal(windowHash(smart), 'project-smartphrase-builder');
  assert.equal(windowHash(folder), 'project-tilth');
  for (const key of ['poster', 'play', 'trailer', 'wiki'])
    assert.equal(windowHash(media(key)), 'project-tilth/' + key);
  assert.equal(windowHash({ ...media('play'), practice: 'living' }), 'project-tilth/practice-living');
});

test('shared Atlas addresses restore the exact lesson without a saved workstation entry', () => {
  const { windowHash, atlasView } = setup();
  const slug = 'productivity-methods-atlas';
  const path = '/demo/' + slug + '/';
  for (const id of ['top', 'visual-cognitive-load-redesign', 'playground-cynefin-ooda',
    'playground-value-stream-lean', 'case-time-blocking', 'map', 'gc_method_value-stream-mapping']) {
    const url = path + (id === 'top' ? '' : '#' + id);
    const hash = windowHash({ slug, key: demoRoute(url).url });
    assert.equal(hash, 'project-' + slug + '/' + id);
    const restored = atlasView(slug, hash.split('/')[1]);
    assert.equal(restored.slug, slug);
    assert.equal(restored.key, url);
  }
  assert.equal(atlasView(slug, 'playground-value-stream-lean').key, directoryDemo(path));
  assert.equal(windowHash({ slug, key: 'folder' }), 'project-' + slug);
});

test('Atlas targets cannot change the demo path or capture other project views', () => {
  const { atlasView } = setup();
  for (const id of ['', 'overview', 'wiki', 'playground-../outside', 'case-foo?new=1',
    'case-foo%2Fother', 'https://example.org', 'case-foo#other'])
    assert.equal(atlasView('productivity-methods-atlas', id), undefined);
  assert.equal(atlasView('tilth', 'playground-value-stream-lean'), undefined);
});

test('resuming the same view avoids duplicate steps while distinct lessons stay reachable', () => {
  const { sameView } = setup();
  assert.equal(sameView(undefined, smart), false);
  assert.equal(sameView({ ...smart, parentKey: 'a' }, smart), true);
  assert.equal(sameView(smart, { ...smart, key: '/demo/smartphrase-builder/' }), false);
  assert.equal(sameView(media('play'), { ...media('play'), practice: 'cozy' }), false);
});

test('closing media returns through its own folder, stopping at a different app', () => {
  const { windowStart, returnToParent, actions, fallback } = setup();
  const trail = [smart, folder, media('wiki'), media('play')];
  const start = windowStart(trail);
  assert.equal(start, 1);
  returnToParent(trail[start], trail.length - start, fallback);
  assert.deepEqual(actions, [-3]);
  assert.equal(windowStart([smart]), 0);
});

test('a shared app never sends Close outside, even with unrelated browser history', () => {
  const { returnToParent, fallback, actions } = setup();
  returnToParent({ ...folder, direct: true }, 1, fallback);
  returnToParent({ ...smart, direct: true }, 1, fallback);
  returnToParent(smart, 10, fallback);
  assert.deepEqual(actions, ['fallback', 'fallback', 'fallback']);
});

test('a known navigation key targets the parent across frame activity and rejects stale or forward keys', () => {
  const targets = [];
  const { returnToParent, parentKey, fallback, actions } = setup({
    currentEntry: { key: 'poster', index: 9 },
    entries: () => [{ key: 'desktop', index: 3 }, { key: 'next', index: 10 }],
    traverseTo: key => { targets.push(key); return { committed: Promise.resolve() }; }
  });
  assert.equal(parentKey(), 'poster');
  for (const key of ['desktop', 'missing', 'next'])
    returnToParent({ ...folder, parentKey: key }, 2, fallback);
  assert.deepEqual(targets, ['desktop']);
  assert.deepEqual(actions, ['fallback', 'fallback']);
});
