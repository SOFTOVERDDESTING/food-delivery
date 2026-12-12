import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert';
import { applyTheme, getInitialTheme } from '../lib/themeHelpers.js';

let originalDocument;
let originalLocalStorage;

function setMocks() {
  const documentMock = { documentElement: { dataset: {} } };
  global.document = documentMock;

  const store = {};
  const localStorageMock = {
    getItem(key) { return key in store ? store[key] : null; },
    setItem(key, value) { store[key] = value; },
    removeItem(key) { delete store[key]; },
    clear() { for (const k in store) delete store[k]; },
  };
  global.localStorage = localStorageMock;
}

beforeEach(() => {
  originalDocument = global.document;
  originalLocalStorage = global.localStorage;
  setMocks();
});

afterEach(() => {
  if (originalDocument !== undefined) global.document = originalDocument;
  if (originalLocalStorage !== undefined) global.localStorage = originalLocalStorage;
});

test('initial theme detection defaults to light', () => {
  assert.strictEqual(getInitialTheme(), 'light');
});

test('initial theme detection respects data-theme attribute', () => {
  document.documentElement.dataset.theme = 'dark';
  assert.strictEqual(getInitialTheme(), 'dark');
});

test('applyTheme updates dataset and localStorage', () => {
  applyTheme('dark');
  assert.strictEqual(document.documentElement.dataset.theme, 'dark');
  assert.strictEqual(localStorage.getItem('theme'), 'dark');
  applyTheme('light');
  assert.strictEqual(document.documentElement.dataset.theme, 'light');
  assert.strictEqual(localStorage.getItem('theme'), 'light');
});

test('applyTheme tolerates missing localStorage', () => {
  delete global.localStorage;
  assert.doesNotThrow(() => applyTheme('dark'));
  assert.strictEqual(document.documentElement.dataset.theme, 'dark');
});
