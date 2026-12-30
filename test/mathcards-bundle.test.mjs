import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

// Refresh both files from ppeck1/mathcards dist/ together. The portfolio's
// lesson and full Atlas links use the 0.35.0 build from commit c7754700.
const atlas = new URL('../public/demo/mathcards/', import.meta.url);

test('Math Atlas ships the reviewed offline app with its lesson and license', async () => {
  const manifest = JSON.parse(await readFile(new URL('build-manifest.json', atlas), 'utf8'));
  const app = await readFile(new URL('index.html', atlas));
  assert.equal(manifest.application_version, '0.35.0');
  assert.equal(manifest.index_sha256, 'f956e61ae4578450f9d8a07af7de68dd91f50d95e63806952086665fb0d0c649');
  assert.equal(createHash('sha256').update(app).digest('hex'), manifest.index_sha256);
  assert.ok(app.includes('card/ratio-scale'));
  assert.ok(app.includes('Copyright (c) 2020 Ron Kok'));
});
