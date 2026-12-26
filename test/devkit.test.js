import test from 'node:test';
import assert from 'node:assert/strict';
import { formatJson, validateJson, slugify, checkEnv } from '../src/index.js';

test('formats JSON with two-space indentation', () => {
  assert.equal(formatJson('{"a":1}'), '{\n  "a": 1\n}');
});

test('rejects invalid indentation', () => {
  assert.throws(() => formatJson('{}', -1), RangeError);
});

test('validates JSON', () => {
  assert.deepEqual(validateJson('{"ok":true}'), { valid: true, error: null });
  assert.equal(validateJson('{bad').valid, false);
});

test('creates readable slugs', () => {
  assert.equal(slugify('Crème Brûlée & Tools!'), 'creme-brulee-tools');
});

test('checks required environment keys and ignores comments', () => {
  const result = checkEnv('# comment\nAPI_KEY=\nPORT=3000\n', { API_KEY: 'abc', PORT: '3000' });
  assert.deepEqual(result.missing, []);
  assert.equal(result.ok, true);
});
