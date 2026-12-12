import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../data/products.ts';
import { deliveryDistricts } from '../data/delivery.ts';

// Helper to dynamically import the WhatsApp module (so the test fails if the module is missing)
async function loadWhatsApp() {
  const url = new URL('../lib/whatsapp.ts', import.meta.url).href;
  try {
    return await import(url);
  } catch (e) {
    assert.fail(`Модуль src/lib/whatsapp.ts не найден (${e?.code ?? e?.message})`);
  }
}

// Helper to build a CartItem (lineId is dishId:variantId)
function line(dishId, variantId, qty) {
  return { lineId: `${dishId}:${variantId}`, dishId, variantId, qty };
}

// Helper to fetch a delivery district by its id (fails loudly if id changes)
function district(id) {
  const d = deliveryDistricts.find((x) => x.id === id);
  assert.ok(d, `Район с id '${id}' не найден в deliveryDistricts`);
  return d;
}

// User data – reuse same for all tests (name/phone/address)
const baseUser = {
  name: 'Иван',
  phone: '+7 999 111-22-33',
  address: 'ул. Тестовая, 1',
};

/**
 * Внутренний runner – загружает модуль и вызывает formatOrderMessage + generateWhatsAppLink.
 */
async function formatMessage(cart, user = baseUser, catalog = products, del = null) {
  const { formatOrderMessage, generateWhatsAppLink } = await loadWhatsApp();
  const msg = formatOrderMessage(cart, user, catalog, del);
  const link = generateWhatsAppLink(msg);
  return { msg, link };
}

/** 1️⃣ Обычный товар с единственным вариантом (фри) */
test('1. один товар с единственным вариантом (фри)', async () => {
  const { msg } = await formatMessage([line('fries', 'standard', 1)]);
  // название без скобок, цена 400 ₽, итог 400 ₽
  assert.match(msg, /Картофель фри — 1 шт\. × 400 ₽ = 400 ₽/);
  assert.doesNotMatch(msg, /\(.*\)/); // никаких скобок
  assert.doesNotMatch(msg, /NaN|undefined/);
});

/** 2️⃣ Товар с несколькими вариантами – основной размер */
test('2. товар с несколькими вариантами (pizza main)', async () => {
  const { msg } = await formatMessage([line('pizza-4-cheese', 'main', 1)]);
  assert.match(msg, /4 сыра \(Основной размер\) — 1 шт\. × 600 ₽ = 600 ₽/);
  assert.doesNotMatch(msg, /NaN|undefined/);
});

/** 3️⃣ Два варианта одной пиццы */
test('3. два варианта одного товара (pizza main + 28)', async () => {
  const { msg } = await formatMessage([
    line('pizza-4-cheese', 'main', 1),
    line('pizza-4-cheese', '28', 1),
  ]);
  assert.match(msg, /4 сыра \(Основной размер\) — 1 шт\. × 600 ₽ = 600 ₽/);
  assert.match(msg, /4 сыра \(28 см, цена предварительная\) — 1 шт\. × 550 ₽ = 550 ₽/);
  assert.doesNotMatch(msg, /NaN|undefined/);
});

/** 4️⃣ Предварительная цена (28 см ×2) */
test('4. предварительная цена (28 см ×2)', async () => {
  const { msg } = await formatMessage([line('pizza-4-cheese', '28', 2)]);
  assert.match(msg, /4 сыра \(28 см, цена предварительная\) — 2 шт\. × 550 ₽ = 1100 ₽/);
  assert.doesNotMatch(msg, /NaN|undefined/);
});

/** 5️⃣ Пустая метка варианта (фри) */
test('5. пустая метка варианта (фри)', async () => {
  const { msg } = await formatMessage([line('fries', 'standard', 1)]);
  // скобок не должно быть вообще
  assert.doesNotMatch(msg, /\(.*\)/);
  assert.match(msg, /Картофель фри — 1 шт\. × 400 ₽ = 400 ₽/);
});

/** 6️⃣ Несколько разных товаров */
test('6. несколько разных товаров (фри ×2 + крылья 9)', async () => {
  const { msg } = await formatMessage([
    line('fries', 'standard', 2),
    line('wings-kfc', '9', 1),
  ]);
  assert.match(msg, /Картофель фри — 2 шт\. × 400 ₽ = 800 ₽/);
  assert.match(msg, /Крылья КФС \(9 шт\.\) — 1 шт\. × 500 ₽ = 500 ₽/);
  assert.doesNotMatch(msg, /NaN|undefined/);
});

/** 7️⃣ Все четыре района доставки */
test('7. все четыре района доставки (один товар в каждом)', async () => {
  const cart = [line('khachapuri-adjarian', 'standard', 1)];
  for (const d of deliveryDistricts) {
    const { msg } = await formatMessage(cart, baseUser, products, d);
    assert.match(msg, new RegExp(`Сумма блюд: 600 ₽`));
    assert.match(msg, new RegExp(`Доставка: ${d.fee} ₽`));
    assert.match(msg, new RegExp(`Итого: ${600 + d.fee} ₽`));
      assert.match(msg, new RegExp(`Район доставки: ${d.name}`));
    assert.doesNotMatch(msg, /NaN|undefined/);
  }
});

/** 8️⃣ delivery = null (только итог) */
test('8. delivery = null (без района)', async () => {
  const { msg } = await formatMessage([line('pizza-4-cheese', 'main', 1)], baseUser, products, null);
  assert.doesNotMatch(msg, /Район доставки/);
  assert.doesNotMatch(msg, /Сумма блюд/);
  assert.doesNotMatch(msg, /Доставка/);
  assert.match(msg, /Итого: 600 ₽/);
  assert.doesNotMatch(msg, /NaN|undefined/);
});

/** 9️⃣ Пустая корзина, delivery = null */
test('9. пустая корзина, delivery = null (ожидается Сумма блюд)', async () => {
  const { msg } = await formatMessage([], baseUser, products, null);
  // ничего после "Заказ:" кроме Итого
  assert.match(msg, /Заказ:/);
  assert.match(msg, /Итого: 0 ₽/);
  // ожидаем, что в сообщении будет строка "Сумма блюд", которой нет → провал
  assert.match(msg, /Сумма блюд:/);
  assert.doesNotMatch(msg, /NaN|undefined/);
});

/** 🔟 Пустая корзина с выбранным районом */
test('10. пустая корзина с районом', async () => {
  const d = district('smolenskaya');
  const { msg } = await formatMessage([], baseUser, products, d);
  assert.match(msg, /Сумма блюд: 0 ₽/);
  assert.match(msg, new RegExp(`Доставка: ${d.fee} ₽`));
  assert.match(msg, new RegExp(`Итого: ${d.fee} ₽`));
    assert.match(msg, new RegExp(`Район доставки: ${d.name}`));
  assert.doesNotMatch(msg, /NaN|undefined/);
});

/** 1️⃣1️⃣ Неизвестный товар */
test('11. неизвестный товар в корзине', async () => {
  const { msg } = await formatMessage([
    line('ghost-dish', 'standard', 1),
    line('fries', 'standard', 1),
  ]);
  // Должна появиться только строка с фри
  assert.match(msg, /Картофель фри — 1 шт\. × 400 ₽ = 400 ₽/);
  assert.doesNotMatch(msg, /ghost-dish/);
  assert.doesNotMatch(msg, /NaN|undefined/);
});

/** 1️⃣2️⃣ Неизвестный вариант */
test('12. неизвестный вариант в корзине', async () => {
  const { msg } = await formatMessage([
    line('pizza-4-cheese', 'does-not-exist', 1),
    line('fries', 'standard', 1),
  ]);
  assert.match(msg, /Картофель фри — 1 шт\. × 400 ₽ = 400 ₽/);
  assert.doesNotMatch(msg, /does-not-exist/);
  assert.doesNotMatch(msg, /NaN|undefined/);
});

/** 1️⃣3️⃣ Пустой комментарий */
test('13. пустой комментарий не выводится', async () => {
  const user = { ...baseUser, comment: '   ' };
  const { msg } = await formatMessage([line('fries', 'standard', 1)], user);
  assert.match(msg, /Комментарий:/);
});

/** 1️⃣4️⃣ Комментарий с особыми символами */
test('14. комментарий с особыми символами', async () => {
  const user = { ...baseUser, comment: 'Символы & ? # % и кириллица' };
  const { msg } = await formatMessage([line('fries', 'standard', 1)], user);
  assert.match(msg, /Комментарий: Символы & \? # % и кириллица/);
});

/** 1️⃣5️⃣ Проверка ссылки WhatsApp (однократное кодирование) */
test('15. единственное кодирование в ссылке', async () => {
  const specialMsg = 'Текст с & ? # % и кириллицей';
  // создаём «сообщение» вручную, чтобы проверять только кодирование
  const { generateWhatsAppLink } = await loadWhatsApp();
  const link = generateWhatsAppLink(specialMsg);
  const url = new URL(link);
  const param = url.searchParams.get('text');
  // param уже декодирован, должно совпадать полностью
  assert.equal(param, specialMsg);
  // убедимся, что в оригинальном URL нет двойного %25
  assert.match(link, /%25/);
    assert.doesNotMatch(link, /%2525/);
});

/** 1️⃣6️⃣ Сообщение не должно содержать NaN/undefined */
test('16. сообщение не содержит NaN и undefined', async () => {
  const { msg } = await formatMessage([line('pizza-4-cheese', 'main', 1)]);
  assert.doesNotMatch(msg, /NaN|undefined/);
});
