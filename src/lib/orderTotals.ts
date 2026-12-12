import type { Product } from '../data/products.ts';
import type { DeliveryDistrict } from '../data/delivery.ts';
import {
  getCartGoodsTotal,
  getCartLineUnitPrice,
  type CartLineWithQty,
} from './cartPricing.ts';

/**
 * Итоги заказа: сумма блюд, доставка и общая сумма.
 *
 * Все денежные поля — конечные неотрицательные числа. `excludedLines` —
 * количество строк, которые не удалось оценить (неизвестный товар или вариант),
 * поэтому они не попали в `goodsTotal`.
 */
export interface OrderTotals {
  /** Сумма блюд по найденным вариантам. */
  goodsTotal: number;
  /** Стоимость доставки выбранного района; 0, если район не выбран. */
  deliveryFee: number;
  /** `goodsTotal + deliveryFee`. */
  grandTotal: number;
  /** Строки корзины, для которых не нашёлся вариант (в сумму не входят). */
  excludedLines: number;
}

/**
 * Приводит денежное значение к безопасному: только конечные положительные
 * числа, всё остальное (`NaN`, `Infinity`, отрицательные, не числа) — 0.
 */
function sanitizeAmount(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

/**
 * Считает итоги заказа по новой модели корзины.
 *
 * - сумма блюд считается существующим ядром (`getCartGoodsTotal`), без
 *   собственных формул цен и поиска вариантов;
 * - `excludedLines` определяется через `getCartLineUnitPrice`: строка с
 *   неизвестным товаром/вариантом не входит в сумму и учитывается в счётчике;
 * - стоимость доставки берётся только из переданного `DeliveryDistrict.fee`;
 * - `district === null` означает доставку за 0 ₽;
 * - при пустой корзине возвращается стоимость доставки: модуль — калькулятор,
 *   а недопустимость пустого заказа проверяет оформление;
 * - входные данные не изменяются, результат всегда безопасен для арифметики.
 */
export function getOrderTotals(
  cart: readonly CartLineWithQty[],
  products: readonly Product[],
  district: DeliveryDistrict | null
): OrderTotals {
  const lines = Array.isArray(cart) ? cart : [];
  const catalog = Array.isArray(products) ? products : [];

  const goodsTotal = sanitizeAmount(getCartGoodsTotal(lines, catalog));

  let excludedLines = 0;
  for (const line of lines) {
    if (getCartLineUnitPrice(line, catalog) === null) {
      excludedLines += 1;
    }
  }

  const deliveryFee = district ? sanitizeAmount(district.fee) : 0;

  return {
    goodsTotal,
    deliveryFee,
    grandTotal: goodsTotal + deliveryFee,
    excludedLines,
  };
}
