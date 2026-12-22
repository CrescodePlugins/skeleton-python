// Runs without Crescode: node --test
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const { loadPlugin, makeDesign, makeFunction } = require('./testing.js');

const python = (design) => loadPlugin(__dirname).exports.python({ design, language: 'en', project: { name: 'Test' } });

test('writes a function with its types, purpose and calls', () => {
  const login = makeFunction('login', {
    role: 'Signs a user in.',
    returns: 'bool',
    params: [{ id: 'p', name: 'email', type: 'str', description: '' }],
  });
  const { files, message } = python(makeDesign([login, makeFunction('find_user', { y: 92 })], ['login > find_user']));
  assert.equal(message, undefined);
  assert.equal(files[0].path, 'app.py');
  assert.equal(files[0].content, `from __future__ import annotations


def login(email: str) -> bool:
    """Signs a user in."""
    # Calls: find_user (app.py)
    raise NotImplementedError


def find_user():
    raise NotImplementedError
`);
});

test('leaves out files that are not Python and says so', () => {
  const design = makeDesign(['main']);
  design.files[0].name = 'index.ts';
  assert.deepEqual(python(design).files, []);
  assert.match(python(design).message, /index\.ts/);
});

// Crescode refuses a ZIP that breaks these rules.
test('texts, plugin.json and main.js fit together', () => {
  const json = (name) => JSON.parse(readFileSync(join(__dirname, name), 'utf8'));
  const [ja, en, manifest] = [json('ja.json'), json('en.json'), json('plugin.json')];
  assert.match(manifest.id, /^[a-z0-9][a-z0-9-]{0,49}$/);
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  assert.deepEqual(Object.keys(ja).sort(), Object.keys(en).sort());
  for (const key of ['name', 'description']) assert.ok(en[key], key);
  const plugin = loadPlugin(__dirname);
  for (const kind of ['marks', 'exports', 'commands']) {
    for (const item of manifest[kind] ?? []) {
      assert.ok(en[item.label], item.label);
      assert.equal(typeof plugin[kind]?.[item.id], 'function', `${kind}.${item.id}`);
    }
  }
  if (manifest.panel) assert.equal(typeof plugin.panel, 'function');
});
