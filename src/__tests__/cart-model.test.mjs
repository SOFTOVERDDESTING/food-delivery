import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../data/products.ts';

const PIZZA = 'pizza-4-cheese';
const WINGS = 'wings-kfc';
const SINGLE_VARIANT = 'khachapuri-adjarian';

/**
 * Новая модель корзины ещё не реализована. Тесты фиксируют контракт:
 *   src/lib/cart.ts        — операции над CartItem и загрузка localStorage
 *   src/lib/cartPricing.ts — расчёт цены по точному variantId
 *
 * Пока модулей нет, каждый тест падает с понятным сообщением, а не с общим
 * падением всего файла. После реализации модулей тесты должны проходить.
 */
async function loadModule(relativePath) {
  const url = new URL(relativePath, import.meta.url).href;
  try {
    return await import(url);
  } catch (error) {
    assert.fail(
      `Не реализована новая модель корзины: отсутствует ${relativePath} ` +
        `(${error.code ?? error.message})`
    );
  }
}

const loadCartModule = () => loadModule('../lib/cart.ts');
const loadPricingModule = () => loadModule('../lib/cartPricing.ts');

function storageFrom(values) {
  return {
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(values, key) ? values[key] : null;
    },
  };
}

test('1. добавление товара с конкретным вариантом', async () => {
  const { addToCart } = await loadCartModule();

  const cart = addToCart([], PIZZA, 'main');

  assert.equal(cart.length, 1);
  assert.deepEqual(cart[0], {
    lineId: `${PIZZA}:main`,
    dishId: PIZZA,
    variantId: 'main',
    qty: 1,
  });
});

test('2. повторное добавление того же варианта увеличивает количество', async () => {
  const { addToCart } = await loadCartModule();

  const once = addToCart([], PIZZA, '28');
  const twice = addToCart(once, PIZZA, '28');

  assert.equal(twice.length, 1);
  assert.equal(twice[0].qty, 2);
});

test('3. разные варианты одного товара создают разные строки', async () => {
  const { addToCart } = await loadCartModule();

  const cart = addToCart(addToCart([], PIZZA, 'main'), PIZZA, '28');

  assert.equal(cart.length, 2);
  assert.deepEqual(
    cart.map((item) => item.variantId),
    ['main', '28']
  );
  assert.notEqual(cart[0].lineId, cart[1].lineId);
});

test('4. удаление строки по lineId', async () => {
  const { addToCart, removeFromCart } = await loadCartModule();

  const cart = addToCart(addToCart([], PIZZA, 'main'), PIZZA, '28');
  const mainLineId = cart.find((item) => item.variantId === 'main').lineId;

  const result = removeFromCart(cart, mainLineId);

  assert.equal(result.length, 1);
  assert.equal(result[0].variantId, '28');
});

test('5. изменение количества по lineId', async () => {
  const { addToCart, updateQuantity } = await loadCartModule();

  const cart = addToCart(addToCart([], PIZZA, 'main'), PIZZA, '28');
  const mainLineId = cart.find((item) => item.variantId === 'main').lineId;

  const updated = updateQuantity(cart, mainLineId, 5);

  assert.equal(updated.find((item) => item.variantId === 'main').qty, 5);
  assert.equal(updated.find((item) => item.variantId === '28').qty, 1);
});

test('5a. количество 0 удаляет строку', async () => {
  const { addToCart, updateQuantity } = await loadCartModule();

  const cart = addToCart([], PIZZA, 'main');
  const lineId = cart[0].lineId;

  assert.deepEqual(updateQuantity(cart, lineId, 0), []);
});

test('6. корректный расчёт стоимости разных вариантов', async () => {
  const { getCartLineUnitPrice, getCartGoodsTotal } = await loadPricingModule();

  assert.equal(getCartLineUnitPrice({ dishId: PIZZA, variantId: 'main' }, products), 600);
  assert.equal(getCartLineUnitPrice({ dishId: PIZZA, variantId: '28' }, products), 550);
  assert.equal(getCartLineUnitPrice({ dishId: WINGS, variantId: '9' }, products), 500);

  const cart = [
    { lineId: `${PIZZA}:28`, dishId: PIZZA, variantId: '28', qty: 2 },
    { lineId: `${WINGS}:9`, dishId: WINGS, variantId: '9', qty: 1 },
  ];

  assert.equal(getCartGoodsTotal(cart, products), 550 * 2 + 500);
});

test('7. корректный расчёт общего количества товаров', async () => {
  const { getCartTotalItems } = await loadCartModule();

  const cart = [
    { lineId: `${PIZZA}:main`, dishId: PIZZA, variantId: 'main', qty: 2 },
    { lineId: `${PIZZA}:28`, dishId: PIZZA, variantId: '28', qty: 3 },
  ];

  assert.equal(getCartTotalItems(cart), 5);
  assert.equal(getCartTotalItems([]), 0);
});

test('8. товар с одним вариантом получает обязательный variantId', async () => {
  const { addToCart } = await loadCartModule();
  const { getCartLineUnitPrice } = await loadPricingModule();

  const cart = addToCart([], SINGLE_VARIANT, 'standard');

  assert.equal(cart.length, 1);
  assert.equal(cart[0].variantId, 'standard');
  assert.equal(cart[0].lineId, `${SINGLE_VARIANT}:standard`);
  assert.equal(getCartLineUnitPrice(cart[0], products), 600);
});

test('8a. добавление без variantId не подставляет вариант по умолчанию', async () => {
  const { addToCart } = await loadCartModule();

  const cart = addToCart([], SINGLE_VARIANT);

  assert.deepEqual(cart, []);
});

test('9. неизвестный variantId не получает цену через fallback', async () => {
  const { getCartLineUnitPrice, getCartGoodsTotal } = await loadPricingModule();

  assert.equal(
    getCartLineUnitPrice({ dishId: PIZZA, variantId: 'does-not-exist' }, products),
    null
  );
  assert.equal(getCartLineUnitPrice({ dishId: 'unknown-product', variantId: 'main' }, products), null);

  const cart = [
    { lineId: `${PIZZA}:does-not-exist`, dishId: PIZZA, variantId: 'does-not-exist', qty: 1 },
  ];

  assert.equal(getCartGoodsTotal(cart, products), 0);
});

test('10. повреждённые данные localStorage не ломают приложение', async () => {
  const { loadCart } = await loadCartModule();

  assert.deepEqual(loadCart(storageFrom({ foodDayCart: '{broken' }), products).items, []);
  assert.deepEqual(loadCart(storageFrom({ foodDayCartV2: 'not json' }), products).items, []);
  assert.deepEqual(
    loadCart(
      storageFrom({ foodDayCart: JSON.stringify([null, 42, 'text', { dishId: 'fries', qty: 'x' }]) }),
      products
    ).items,
    []
  );

  const throwingStorage = {
    getItem() {
      throw new Error('storage is blocked');
    },
  };

  assert.doesNotThrow(() => loadCart(throwingStorage, products));
  assert.deepEqual(loadCart(throwingStorage, products).items, []);
});

test('10a. повреждённый foodDayCartV2 не восстанавливает старую корзину', async () => {
  const { loadCart } = await loadCartModule();

  const storage = storageFrom({
    foodDayCartV2: '{broken',
    foodDayCart: JSON.stringify([{ dishId: 'fries', qty: 2 }]),
  });

  assert.deepEqual(loadCart(storage, products).items, []);
});

test('11. миграция старой записи с однозначным вариантом', async () => {
  const { loadCart } = await loadCartModule();
  const { getCartGoodsTotal } = await loadPricingModule();

  const storage = storageFrom({
    foodDayCart: JSON.stringify([{ dishId: 'fries', qty: 2 }]),
  });

  const { items, report } = loadCart(storage, products);

  assert.equal(items.length, 1);
  assert.equal(items[0].dishId, 'fries');
  assert.equal(items[0].variantId, 'standard');
  assert.equal(items[0].lineId, 'fries:standard');
  assert.equal(items[0].qty, 2);
  assert.equal(report?.skipped?.length ?? 0, 0);
  assert.equal(getCartGoodsTotal(items, products), 800);
});

test('12. неоднозначная старая запись не получает вариант автоматически', async () => {
  const { loadCart } = await loadCartModule();

  const pizzaStorage = storageFrom({
    foodDayCart: JSON.stringify([{ dishId: PIZZA, qty: 1 }]),
  });

  const pizzaResult = loadCart(pizzaStorage, products);

  assert.deepEqual(pizzaResult.items, []);
  assert.equal(pizzaResult.report?.skipped?.length, 1);
  assert.equal(pizzaResult.report.skipped[0].dishId, PIZZA);
  assert.equal(pizzaResult.report.skipped[0].reason, 'ambiguous-variant');
  assert.equal(pizzaResult.report.skipped[0].variantId, undefined);

  const demoStorage = storageFrom({
    foodDayCart: JSON.stringify([{ dishId: 'borscht', qty: 1 }]),
  });

  const demoResult = loadCart(demoStorage, products);

  assert.deepEqual(demoResult.items, []);
  assert.equal(demoResult.report?.skipped?.[0]?.reason, 'unknown-product');
});

test('13. наличие foodDayCartV2 блокирует повторную миграцию старой корзины', async () => {
  const { loadCart } = await loadCartModule();

  const storage = storageFrom({
    foodDayCartV2: JSON.stringify({
      version: 2,
      items: [
        { lineId: 'fries:standard', dishId: 'fries', variantId: 'standard', qty: 1 },
      ],
    }),
    foodDayCart: JSON.stringify([{ dishId: 'fries', qty: 5 }]),
  });

  const { items } = loadCart(storage, products);

  assert.equal(items.length, 1);
  assert.equal(items[0].qty, 1);
});

test('14. пустая корзина V2 не восстанавливает старые записи', async () => {
  const { loadCart } = await loadCartModule();

  const storage = storageFrom({
    foodDayCartV2: JSON.stringify({ version: 2, items: [] }),
    foodDayCart: JSON.stringify([{ dishId: 'fries', qty: 2 }]),
  });

  assert.deepEqual(loadCart(storage, products).items, []);
});

test('15. WhatsApp различает варианты и берёт цену выбранного варианта', async () => {
  const { formatOrderMessage } = await loadModule('../lib/whatsapp.ts');

  const cart = [
    { lineId: `${PIZZA}:main`, dishId: PIZZA, variantId: 'main', qty: 1 },
    { lineId: `${PIZZA}:28`, dishId: PIZZA, variantId: '28', qty: 1 },
  ];

  const message = formatOrderMessage(
    cart,
    { name: 'Тест', phone: '+7 999 111-22-33', address: 'ул. Тестовая, 1' },
    products,
    null
  );

  assert.match(message, /4 сыра \(Основной размер\) — 1 шт\. × 600 ₽ = 600 ₽/);
  assert.match(message, /4 сыра \(28 см, цена предварительная\) — 1 шт\. × 550 ₽ = 550 ₽/);
  assert.doesNotMatch(message, /NaN|undefined/);
});
