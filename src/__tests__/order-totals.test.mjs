import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../data/products.ts';
import { deliveryDistricts } from '../data/delivery.ts';

/**
 * Red-тесты для будущего модуля `src/lib/orderTotals.ts` (этап B1.5).
 *
 * Контракт из `reports/order_totals_plan.md`:
 *
 *   getOrderTotals(cart, products, district) -> {
 *     goodsTotal,
 *     deliveryFee,
 *     grandTotal,
 *     excludedLines,
 *   }
 *
 * Модуль на красной фазе ещё не создан, поэтому каждый тест падает
 * с сообщением об отсутствующем модуле, а не ломается на синтаксисе.
 * После реализации файла тесты должны пройти без изменений.
 */

const ORDER_TOTALS_PATH = '../lib/orderTotals.ts';

async function loadOrderTotalsModule() {
  const url = new URL(ORDER_TOTALS_PATH, import.meta.url).href;
  try {
    return await import(url);
  } catch (error) {
    assert.fail(
      `Не реализован модуль src/lib/orderTotals.ts (${error?.code ?? error?.message})`
    );
  }
}

async function callOrderTotals(cart, catalog, district) {
  const module = await loadOrderTotalsModule();
  if (typeof module.getOrderTotals !== 'function') {
    assert.fail('В src/lib/orderTotals.ts отсутствует экспорт getOrderTotals()');
  }
  return module.getOrderTotals(cart, catalog, district);
}

/** Вызов с реальным каталогом по умолчанию. */
function totals(cart, district = null) {
  return callOrderTotals(cart, products, district);
}

/** Строка корзины в формате новой модели. */
function line(dishId, variantId, qty) {
  return { lineId: `${dishId}:${variantId}`, dishId, variantId, qty };
}

/** Реальный район из `delivery.ts`; id не выдумываем. */
function district(id) {
  const found = deliveryDistricts.find((item) => item.id === id);
  assert.ok(found, `В delivery.ts нет района '${id}'`);
  return found;
}

/**
 * Проверяет публичный контракт результата, не заглядывая в реализацию:
 * четыре числа, конечные, неотрицательные, итог = товары + доставка.
 */
function assertValidTotals(result, label = '') {
  assert.ok(result && typeof result === 'object', `${label}: результат — не объект`);
  for (const key of ['goodsTotal', 'deliveryFee', 'grandTotal', 'excludedLines']) {
    assert.equal(typeof result[key], 'number', `${label}: ${key} должен быть числом`);
    assert.ok(Number.isFinite(result[key]), `${label}: ${key} должен быть конечным (${result[key]})`);
    assert.ok(result[key] >= 0, `${label}: ${key} не может быть отрицательным (${result[key]})`);
  }
  assert.ok(
    Number.isInteger(result.excludedLines),
    `${label}: excludedLines должен быть целым (${result.excludedLines})`
  );
  assert.equal(
    result.grandTotal,
    result.goodsTotal + result.deliveryFee,
    `${label}: grandTotal должен равняться goodsTotal + deliveryFee`
  );
}

test('1. пустая корзина без района', async () => {
  const result = await totals([], null);
  assertValidTotals(result, 'пустая корзина');
  assert.equal(result.goodsTotal, 0);
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.grandTotal, 0);
  assert.equal(result.excludedLines, 0);
});

test('2. пустая корзина с районом доставки', async () => {
  const result = await totals([], district('smolenskaya'));
  assertValidTotals(result, 'пустая корзина + район');
  assert.equal(result.goodsTotal, 0);
  assert.equal(result.deliveryFee, 100);
  assert.equal(result.grandTotal, 100);
  assert.equal(result.excludedLines, 0);
});

test('3. один товар', async () => {
  const result = await totals([line('khachapuri-adjarian', 'standard', 1)]);
  assertValidTotals(result, 'один товар');
  assert.equal(result.goodsTotal, 600);
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.grandTotal, 600);
  assert.equal(result.excludedLines, 0);
});

test('4. несколько товаров', async () => {
  const result = await totals([
    line('fries', 'standard', 2),
    line('wings-kfc', '9', 1),
  ]);
  assertValidTotals(result, 'несколько товаров');
  assert.equal(result.goodsTotal, 1300, '400 × 2 + 500');
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.grandTotal, 1300);
  assert.equal(result.excludedLines, 0);
});

test('5. разные варианты одного товара', async () => {
  const result = await totals([
    line('pizza-4-cheese', 'main', 1),
    line('pizza-4-cheese', '28', 1),
  ]);
  assertValidTotals(result, 'варианты одной пиццы');
  assert.equal(result.goodsTotal, 1150, '600 (main) + 550 (28 см)');
  assert.equal(result.grandTotal, 1150);
  assert.equal(result.excludedLines, 0, 'оба варианта существуют');
});

test('6. предварительная цена входит в сумму как обычная', async () => {
  const result = await totals([line('pizza-4-cheese', '28', 2)]);
  assertValidTotals(result, 'предварительная цена');
  assert.equal(result.goodsTotal, 1100, '550 × 2');
  assert.equal(result.grandTotal, 1100);
  assert.equal(result.excludedLines, 0, 'вариант 28 существует, несмотря на priceConfidence');
});

test('7. все четыре района доставки', async () => {
  const cases = [
    { id: 'smolenskaya', fee: 100 },
    { id: 'grigoryevskaya', fee: 250 },
    { id: 'stavropolskaya', fee: 350 },
    { id: 'krepostnaya', fee: 350 },
  ];

  for (const { id, fee } of cases) {
    const result = await totals([line('khachapuri-adjarian', 'standard', 1)], district(id));
    assertValidTotals(result, `район ${id}`);
    assert.equal(result.goodsTotal, 600);
    assert.equal(result.deliveryFee, fee, `стоимость доставки района ${id}`);
    assert.equal(result.grandTotal, 600 + fee, `итог района ${id}`);
    assert.equal(result.excludedLines, 0);
  }

  // Районы различаются стоимостью: 100 / 250 / 350 / 350.
  assert.deepEqual(
    cases.map((item) => district(item.id).fee),
    [100, 250, 350, 350]
  );
});

test('8. район не выбран', async () => {
  const result = await totals([line('wings-kfc', '6', 2)], null);
  assertValidTotals(result, 'без района');
  assert.equal(result.goodsTotal, 800, '400 × 2');
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.grandTotal, 800);
  assert.equal(result.excludedLines, 0);
});

test('9. неизвестный товар не входит в сумму', async () => {
  const result = await totals([
    line('ghost-dish', 'standard', 1),
    line('fries', 'standard', 1),
  ]);
  assertValidTotals(result, 'неизвестный товар');
  assert.equal(result.goodsTotal, 400, 'только Картофель фри');
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.grandTotal, 400);
  assert.equal(result.excludedLines, 1);
});

test('10. неизвестный вариант не входит в сумму', async () => {
  const result = await totals([
    line('pizza-4-cheese', 'does-not-exist', 1),
    line('fries', 'standard', 1),
  ]);
  assertValidTotals(result, 'неизвестный вариант');
  assert.equal(result.goodsTotal, 400, 'fallback на variants[0] запрещён');
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.grandTotal, 400);
  assert.equal(result.excludedLines, 1);
});

test('11. некорректное количество не даёт NaN и не ломает сумму', async () => {
  const result = await totals([
    line('fries', 'standard', 0),
    line('fries', 'standard', -2),
    line('fries', 'standard', Number.NaN),
    line('khachapuri-adjarian', 'standard', 1),
  ]);
  assertValidTotals(result, 'некорректное количество');
  assert.equal(result.goodsTotal, 600, 'аномальные строки не дают суммы');
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.grandTotal, 600);
  assert.doesNotMatch(String(result.goodsTotal), /NaN|Infinity/);
});

test('12. согласованность grandTotal = goodsTotal + deliveryFee', async () => {
  const cases = [
    { cart: [], district: null },
    { cart: [line('fries', 'standard', 1)], district: district('smolenskaya') },
    {
      cart: [line('pizza-4-cheese', 'main', 1), line('pizza-4-cheese', '28', 1)],
      district: district('stavropolskaya'),
    },
    {
      cart: [line('ghost-dish', 'standard', 1), line('wings-kfc', '9', 1)],
      district: district('grigoryevskaya'),
    },
  ];

  for (const [index, entry] of cases.entries()) {
    const result = await totals(entry.cart, entry.district);
    assertValidTotals(result, `случай ${index + 1}`);
    assert.equal(
      result.grandTotal,
      result.goodsTotal + result.deliveryFee,
      `случай ${index + 1}: арифметика итога`
    );
  }
});

test('13. мусорные значения на входе не роняют расчёт', async () => {
  const result = await callOrderTotals(null, null, null);
  assertValidTotals(result, 'null-вход');
  assert.equal(result.goodsTotal, 0);
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.grandTotal, 0);
  assert.equal(result.excludedLines, 0);

  const resultUndefined = await callOrderTotals(undefined, undefined, undefined);
  assertValidTotals(resultUndefined, 'undefined-вход');
  assert.equal(resultUndefined.grandTotal, 0);
});

test('14. нечисловая стоимость доставки приводится к нулю', async () => {
  const result = await totals([line('fries', 'standard', 1)], {
    id: 'test-district',
    name: 'Тестовый район',
    fee: Number.NaN,
  });
  assertValidTotals(result, 'NaN в fee');
  assert.equal(result.goodsTotal, 400);
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.grandTotal, 400);
});

test('15. отрицательная стоимость доставки приводится к нулю', async () => {
  const result = await totals([line('fries', 'standard', 1)], {
    id: 'test-district',
    name: 'Тестовый район',
    fee: -50,
  });
  assertValidTotals(result, 'отрицательный fee');
  assert.equal(result.goodsTotal, 400);
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.grandTotal, 400);
});

test('16. входные данные не изменяются', async () => {
  const cart = [
    line('fries', 'standard', 2),
    line('pizza-4-cheese', '28', 1),
  ];
  const cartSnapshot = structuredClone(cart);
  const districtSmolenskaya = district('smolenskaya');
  const districtSnapshot = structuredClone(districtSmolenskaya);

  const result = await totals(cart, districtSmolenskaya);
  assertValidTotals(result, 'иммутабельность');
  assert.equal(result.goodsTotal, 1350, '400 × 2 + 550');
  assert.equal(result.deliveryFee, 100);
  assert.equal(result.grandTotal, 1450);

  assert.deepEqual(cart, cartSnapshot, 'корзина не должна мутировать');
  assert.deepEqual(districtSmolenskaya, districtSnapshot, 'район не должен мутировать');
});
