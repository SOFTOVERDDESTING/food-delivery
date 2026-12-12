import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../data/products.ts';
import { getCartLineUnitPrice, getCartGoodsTotal } from '../lib/cartPricing.ts';

const PIZZA = 'pizza-4-cheese';
const WINGS = 'wings-kfc';
const SINGLE_VARIANT = 'khachapuri-adjarian';
const LEGACY_KEY = 'foodDayCart';
const V2_KEY = 'foodDayCartV2';

/**
 * Интеграционные тесты модели корзины и localStorage.
 *
 * Контракт записи (ещё не реализован, см. reports/cart_integration_plan.md):
 *   serializeCart(cart) -> JSON-строка конверта { version: 2, items }
 *   saveCart(storage, cart) -> boolean, пишет в foodDayCartV2, не бросает исключений
 *
 * Читающая часть (loadCart) уже реализована в src/lib/cart.ts.
 * Тесты 1a–1c намеренно падают, пока функции записи отсутствуют: это фиксирует
 * разрыв между готовым чтением и отсутствующей записью V2.
 */

async function loadCartModule() {
  return import('../lib/cart.ts');
}

function requireExport(cartModule, name, purpose) {
  if (typeof cartModule[name] !== 'function') {
    assert.fail(
      `Не реализовано: ${purpose}. В src/lib/cart.ts отсутствует ${name}().`
    );
  }
}

/**
 * Минимальное хранилище с подсчётом записей.
 */
function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  let writes = 0;
  return {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      writes += 1;
      data.set(key, value);
    },
    get writes() {
      return writes;
    },
  };
}

function v2Envelope(items) {
  return JSON.stringify({ version: 2, items });
}

test('1a. serializeCart сохраняет CartItem в формате V2 и разделяет варианты', async () => {
  const cartModule = await loadCartModule();
  requireExport(cartModule, 'serializeCart', 'сериализация корзины в формат V2');

  const lineMain = { lineId: `${PIZZA}:main`, dishId: PIZZA, variantId: 'main', qty: 1 };
  const line28 = { lineId: `${PIZZA}:28`, dishId: PIZZA, variantId: '28', qty: 2 };

  const parsed = JSON.parse(cartModule.serializeCart([lineMain, line28]));

  assert.equal(parsed.version, 2);
  assert.equal(parsed.items.length, 2);
  assert.deepEqual(
    parsed.items.map((item) => item.variantId),
    ['main', '28']
  );
  assert.notEqual(parsed.items[0].lineId, parsed.items[1].lineId);
  assert.deepEqual(parsed.items[1], line28);
});

test('1b. saveCart записывает корзину в foodDayCartV2 и возвращает true', async () => {
  const cartModule = await loadCartModule();
  requireExport(cartModule, 'saveCart', 'запись корзины в localStorage');

  const storage = memoryStorage();
  const line = { lineId: `${PIZZA}:28`, dishId: PIZZA, variantId: '28', qty: 2 };

  const saved = cartModule.saveCart(storage, [line]);

  assert.equal(saved, true);
  assert.equal(storage.writes, 1);
  assert.equal(storage.getItem(LEGACY_KEY), null);

  const stored = JSON.parse(storage.getItem(V2_KEY));
  assert.equal(stored.version, 2);
  assert.deepEqual(stored.items, [line]);
});

test('1c. saveCart не бросает исключение при ошибке записи', async () => {
  const cartModule = await loadCartModule();
  requireExport(cartModule, 'saveCart', 'безопасная запись корзины');

  const storage = {
    setItem() {
      throw new Error('storage is blocked');
    },
  };

  let saved;
  assert.doesNotThrow(() => {
    saved = cartModule.saveCart(storage, []);
  });
  assert.equal(saved, false);
});

test('2. сохранённая V2-корзина читается с вариантами и количеством', async () => {
  const { loadCart } = await loadCartModule();

  const storage = memoryStorage({
    [V2_KEY]: v2Envelope([
      { lineId: `${PIZZA}:28`, dishId: PIZZA, variantId: '28', qty: 2 },
      { lineId: `${WINGS}:9`, dishId: WINGS, variantId: '9', qty: 1 },
    ]),
  });

  const { items, report } = loadCart(storage, products);

  assert.equal(report, null);
  assert.deepEqual(items, [
    { lineId: `${PIZZA}:28`, dishId: PIZZA, variantId: '28', qty: 2 },
    { lineId: `${WINGS}:9`, dishId: WINGS, variantId: '9', qty: 1 },
  ]);
  assert.equal(getCartGoodsTotal(items, products), 550 * 2 + 500);
});

test('3. старая корзина foodDayCart мигрирует при отсутствии V2', async () => {
  const { loadCart } = await loadCartModule();

  const storage = memoryStorage({
    [LEGACY_KEY]: JSON.stringify([{ dishId: 'fries', qty: 2 }]),
  });

  const { items, report } = loadCart(storage, products);

  assert.equal(report, null);
  assert.deepEqual(items, [
    { lineId: 'fries:standard', dishId: 'fries', variantId: 'standard', qty: 2 },
  ]);
  assert.equal(storage.writes, 0, 'чтение и миграция не должны писать в storage');
});

test('4. товар с единственным вариантом получает его при миграции', async () => {
  const { loadCart } = await loadCartModule();

  const storage = memoryStorage({
    [LEGACY_KEY]: JSON.stringify([{ dishId: SINGLE_VARIANT, qty: 1 }]),
  });

  const { items, report } = loadCart(storage, products);

  assert.equal(report, null);
  assert.deepEqual(items, [
    {
      lineId: `${SINGLE_VARIANT}:standard`,
      dishId: SINGLE_VARIANT,
      variantId: 'standard',
      qty: 1,
    },
  ]);
  assert.equal(getCartLineUnitPrice(items[0], products), 600);
});

test('5. товар с несколькими вариантами не получает вариант автоматически', async () => {
  const { loadCart } = await loadCartModule();

  const storage = memoryStorage({
    [LEGACY_KEY]: JSON.stringify([{ dishId: PIZZA, qty: 1 }]),
  });

  const { items, report } = loadCart(storage, products);

  assert.deepEqual(items, []);
  assert.equal(report.skipped.length, 1);
  assert.equal(report.skipped[0].dishId, PIZZA);
  assert.equal(report.skipped[0].reason, 'ambiguous-variant');
  assert.equal(report.skipped[0].variantId, undefined, 'вариант не должен назначаться');
});

test('5a. неизвестный товар пропускается с причиной unknown-product', async () => {
  const { loadCart } = await loadCartModule();

  const storage = memoryStorage({
    [LEGACY_KEY]: JSON.stringify([{ dishId: 'borscht', qty: 1 }]),
  });

  const { items, report } = loadCart(storage, products);

  assert.deepEqual(items, []);
  assert.equal(report.skipped[0].dishId, 'borscht');
  assert.equal(report.skipped[0].reason, 'unknown-product');
});

test('6. отчёт о пропущенных позициях и частичный перенос', async () => {
  const { loadCart } = await loadCartModule();

  const storage = memoryStorage({
    [LEGACY_KEY]: JSON.stringify([
      { dishId: PIZZA, qty: 1 },
      { dishId: 'fries', qty: 2 },
    ]),
  });

  const { items, report } = loadCart(storage, products);

  assert.equal(items.length, 1);
  assert.equal(items[0].lineId, 'fries:standard');
  assert.equal(report.skipped.length, 1);
  assert.deepEqual(report.skipped[0], {
    dishId: PIZZA,
    name: '4 сыра',
    qty: 1,
    reason: 'ambiguous-variant',
  });
});

test('7. наличие V2 блокирует повторную миграцию старой корзины', async () => {
  const { loadCart } = await loadCartModule();

  const storage = memoryStorage({
    [V2_KEY]: v2Envelope([
      { lineId: 'fries:standard', dishId: 'fries', variantId: 'standard', qty: 1 },
    ]),
    [LEGACY_KEY]: JSON.stringify([{ dishId: 'fries', qty: 5 }]),
  });

  const { items } = loadCart(storage, products);

  assert.equal(items.length, 1);
  assert.equal(items[0].qty, 1);
  assert.equal(storage.writes, 0);
});

test('8. пустая V2 не восстанавливает старую корзину', async () => {
  const { loadCart } = await loadCartModule();

  const storage = memoryStorage({
    [V2_KEY]: v2Envelope([]),
    [LEGACY_KEY]: JSON.stringify([{ dishId: 'fries', qty: 2 }]),
  });

  const { items, report } = loadCart(storage, products);

  assert.deepEqual(items, []);
  assert.equal(report, null);
});

test('9. повреждённая V2 не вызывает падения', async () => {
  const { loadCart } = await loadCartModule();

  const corruptedValues = ['{broken', 'null', '42', '"text"', JSON.stringify({ version: 2 })];

  for (const corrupted of corruptedValues) {
    const storage = memoryStorage({
      [V2_KEY]: corrupted,
      [LEGACY_KEY]: JSON.stringify([{ dishId: 'fries', qty: 2 }]),
    });

    let result;
    assert.doesNotThrow(() => {
      result = loadCart(storage, products);
    });
    assert.deepEqual(result.items, []);
    assert.equal(storage.writes, 0);
  }
});

test('10. разные варианты одного товара сохраняются отдельными строками V2', async () => {
  const { addToCart, loadCart } = await loadCartModule();

  const cart = addToCart(addToCart([], PIZZA, 'main'), PIZZA, '28');
  const storage = memoryStorage({ [V2_KEY]: v2Envelope(cart) });

  const { items, report } = loadCart(storage, products);

  assert.equal(report, null);
  assert.equal(items.length, 2);
  assert.deepEqual(
    items.map((item) => item.variantId),
    ['main', '28']
  );
  assert.notEqual(items[0].lineId, items[1].lineId);
  assert.equal(getCartLineUnitPrice(items[0], products), 600);
  assert.equal(getCartLineUnitPrice(items[1], products), 550);
});

test('11. повторное добавление варианта увеличивает qty после сохранения и чтения', async () => {
  const { addToCart, loadCart } = await loadCartModule();

  const twice = addToCart(addToCart([], PIZZA, '28'), PIZZA, '28');
  const storage = memoryStorage({ [V2_KEY]: v2Envelope(twice) });

  const { items } = loadCart(storage, products);

  assert.equal(items.length, 1);
  assert.equal(items[0].variantId, '28');
  assert.equal(items[0].qty, 2);
});

test('12. неизвестный variantId не получает цену и не попадает в V2', async () => {
  const { loadCart } = await loadCartModule();

  const storage = memoryStorage({
    [V2_KEY]: v2Envelope([
      { lineId: `${PIZZA}:does-not-exist`, dishId: PIZZA, variantId: 'does-not-exist', qty: 1 },
      { lineId: 'fries:standard', dishId: 'fries', variantId: 'standard', qty: 1 },
    ]),
  });

  const { items, report } = loadCart(storage, products);

  assert.equal(items.length, 1);
  assert.equal(items[0].lineId, 'fries:standard');
  assert.equal(report.skipped.length, 1);
  assert.equal(report.skipped[0].dishId, PIZZA);
  assert.equal(report.skipped[0].reason, 'unknown-variant');
  assert.equal(
    getCartLineUnitPrice({ dishId: PIZZA, variantId: 'does-not-exist' }, products),
    null
  );
  assert.equal(getCartGoodsTotal(items, products), 400);
});

test('13. loadCart не перезаписывает хранилище пустой корзиной', async () => {
  const { loadCart } = await loadCartModule();

  const emptyStorage = memoryStorage();
  const emptyResult = loadCart(emptyStorage, products);

  assert.deepEqual(emptyResult.items, []);
  assert.equal(emptyStorage.writes, 0, 'загрузка не должна ничего записывать');

  const storageWithLegacy = memoryStorage({
    [LEGACY_KEY]: JSON.stringify([{ dishId: PIZZA, qty: 1 }]),
  });

  loadCart(storageWithLegacy, products);

  assert.equal(
    storageWithLegacy.writes,
    0,
    'даже при пропуске позиций миграция не пишет в storage'
  );
});
