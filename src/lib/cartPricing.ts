import type { Product, ProductVariant } from '../data/products.ts';

/**
 * Минимальные данные строки корзины, необходимые для расчёта цены.
 * Совместимо с `CartItem` из `cart.ts`, но не создаёт циклического импорта.
 */
export interface CartLineRef {
  dishId: string;
  variantId: string;
}

export interface CartLineWithQty extends CartLineRef {
  qty: number;
}

/**
 * Находит товар по ID. Возвращает `null`, если товар не найден.
 * Никаких значений по умолчанию: неизвестный товар не должен получать цену.
 */
export function findProduct(
  products: readonly Product[],
  dishId: string
): Product | null {
  if (!Array.isArray(products) || typeof dishId !== 'string' || dishId === '') {
    return null;
  }
  return products.find((product) => product.id === dishId) ?? null;
}

/**
 * Находит вариант строго по паре `dishId` + `variantId`.
 * Fallback на первый вариант запрещён: `null` означает «вариант неизвестен».
 */
export function findVariant(
  products: readonly Product[],
  dishId: string,
  variantId: string
): ProductVariant | null {
  if (typeof variantId !== 'string' || variantId === '') {
    return null;
  }
  const product = findProduct(products, dishId);
  if (!product || !Array.isArray(product.variants)) {
    return null;
  }
  return product.variants.find((variant) => variant.id === variantId) ?? null;
}

/**
 * Цена одной единицы товара в выбранном варианте.
 * `null`, если товар или вариант не найдены либо цена некорректна.
 */
export function getCartLineUnitPrice(
  line: CartLineRef,
  products: readonly Product[]
): number | null {
  if (!line || typeof line !== 'object') {
    return null;
  }
  const variant = findVariant(products, line.dishId, line.variantId);
  if (!variant || !Number.isFinite(variant.price)) {
    return null;
  }
  return variant.price;
}

/**
 * Стоимость строки: цена варианта × количество.
 * `null`, если цену определить нельзя.
 */
export function getCartLineTotal(
  line: CartLineWithQty,
  products: readonly Product[]
): number | null {
  const unitPrice = getCartLineUnitPrice(line, products);
  if (unitPrice === null) {
    return null;
  }
  const qty = Number(line.qty);
  if (!Number.isFinite(qty) || qty <= 0) {
    return null;
  }
  return unitPrice * qty;
}

/**
 * Сумма стоимости всех строк корзины (без доставки).
 * Строки с неизвестным товаром/вариантом не получают цену и не входят в сумму.
 */
export function getCartGoodsTotal(
  cart: readonly CartLineWithQty[],
  products: readonly Product[]
): number {
  if (!Array.isArray(cart)) {
    return 0;
  }
  return cart.reduce((sum, line) => sum + (getCartLineTotal(line, products) ?? 0), 0);
}

/**
 * Общее количество единиц товара в корзине.
 */
export function getCartTotalItems(cart: readonly { qty: number }[]): number {
  if (!Array.isArray(cart)) {
    return 0;
  }
  return cart.reduce((sum, line) => {
    const qty = Number(line?.qty);
    return Number.isFinite(qty) && qty > 0 ? sum + qty : sum;
  }, 0);
}
