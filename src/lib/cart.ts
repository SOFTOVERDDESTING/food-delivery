import { products } from '../data/products.ts';
import type { Product } from '../data/products.ts';
import { findProduct, findVariant, getCartTotalItems } from './cartPricing.ts';

export { getCartTotalItems } from './cartPricing.ts';

/**
 * Строка корзины. `variantId` обязателен всегда, в том числе для товаров
 * с единственным вариантом: цена никогда не подставляется «по умолчанию».
 */
export interface CartItem {
  lineId: string;
  dishId: string;
  variantId: string;
  qty: number;
}

export type MigrationSkipReason =
  | 'unknown-product'
  | 'unknown-variant'
  | 'ambiguous-variant'
  | 'invalid-data';

export interface SkippedCartItem {
  dishId: string;
  name: string;
  qty: number;
  reason: MigrationSkipReason;
}

export interface MigrationReport {
  skipped: SkippedCartItem[];
}

export interface CartStorage {
  getItem(key: string): string | null;
}

export interface LoadCartResult {
  items: CartItem[];
  report: MigrationReport | null;
}

export const CART_STORAGE_KEY = 'foodDayCart';
export const CART_STORAGE_KEY_V2 = 'foodDayCartV2';
export const CART_STORAGE_VERSION = 2;

/**
 * Минимальный интерфейс хранилища для записи корзины.
 */
export interface CartStorageWriter {
  setItem(key: string, value: string): void;
}

const UNKNOWN_NAME = 'Позиция из старой корзины';

/**
 * `lineId` однозначно определяется парой `dishId` + `variantId`.
 * ID товаров и вариантов не содержат `:`, поэтому разделитель безопасен.
 */
export function buildLineId(dishId: string, variantId: string): string {
  return `${dishId}:${variantId}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeQuantity(value: unknown): number | null {
  if (typeof value !== 'number' && typeof value !== 'string') {
    return null;
  }
  const qty = Number(value);
  if (!Number.isFinite(qty)) {
    return null;
  }
  const normalized = Math.floor(qty);
  return normalized >= 1 ? normalized : null;
}

function mergeLine(
  lines: Map<string, CartItem>,
  dishId: string,
  variantId: string,
  qty: number
): void {
  const lineId = buildLineId(dishId, variantId);
  const existing = lines.get(lineId);
  if (existing) {
    existing.qty += qty;
    return;
  }
  lines.set(lineId, { lineId, dishId, variantId, qty });
}

/**
 * Добавляет товар в выбранном варианте.
 *
 * - повторное добавление того же варианта увеличивает `qty`;
 * - разные варианты одного товара дают разные строки;
 * - без `variantId`, с неизвестным товаром или вариантом корзина не меняется.
 *
 * Функция чистая: возвращает новый массив и не мутирует входной.
 */
export function addToCart(
  cart: CartItem[],
  dishId: string,
  variantId?: string
): CartItem[] {
  if (!Array.isArray(cart)) {
    return [];
  }
  if (typeof dishId !== 'string' || dishId === '') {
    return cart;
  }
  // Вариант не подставляется автоматически даже при единственном варианте.
  if (typeof variantId !== 'string' || variantId === '') {
    return cart;
  }
  if (!findVariant(products, dishId, variantId)) {
    return cart;
  }

  const lineId = buildLineId(dishId, variantId);
  const existing = cart.find((item) => item.lineId === lineId);
  if (existing) {
    return cart.map((item) =>
      item.lineId === lineId ? { ...item, qty: item.qty + 1 } : item
    );
  }
  return [...cart, { lineId, dishId, variantId, qty: 1 }];
}

/**
 * Удаляет ровно одну строку по `lineId`.
 */
export function removeFromCart(cart: CartItem[], lineId: string): CartItem[] {
  if (!Array.isArray(cart)) {
    return [];
  }
  return cart.filter((item) => item.lineId !== lineId);
}

/**
 * Устанавливает количество для строки `lineId`.
 *
 * - `qty <= 0` удаляет строку;
 * - нечисловое значение оставляет корзину без изменений;
 * - количество приводится к целому вниз.
 */
export function updateQuantity(
  cart: CartItem[],
  lineId: string,
  qty: number
): CartItem[] {
  if (!Array.isArray(cart)) {
    return [];
  }
  if (typeof qty !== 'number' || !Number.isFinite(qty)) {
    return cart;
  }
  const normalized = Math.floor(qty);
  if (normalized <= 0) {
    return removeFromCart(cart, lineId);
  }
  return cart.map((item) =>
    item.lineId === lineId ? { ...item, qty: normalized } : item
  );
}

/**
 * Проверяет, что строку можно безопасно сохранить в V2.
 * Некорректные строки (без ID, с пустыми строками, с дробным/нулевым qty)
 * отбрасываются, а не записываются в повреждённом виде.
 */
function isPersistableLine(value: unknown): value is CartItem {
  if (!isRecord(value)) {
    return false;
  }
  const { dishId, variantId, qty } = value;
  return (
    typeof dishId === 'string' &&
    dishId !== '' &&
    typeof variantId === 'string' &&
    variantId !== '' &&
    typeof qty === 'number' &&
    Number.isInteger(qty) &&
    qty >= 1
  );
}

/**
 * Сериализует корзину в V2-конверт `{ version: 2, items }`.
 *
 * - исходный массив не изменяется;
 * - `lineId` пересчитывается из `dishId` + `variantId`;
 * - некорректные строки не попадают в результат;
 * - для не-массива возвращает `null`, чтобы вызывающая сторона не записала мусор.
 */
export function serializeCart(cart: CartItem[]): string | null {
  if (!Array.isArray(cart)) {
    return null;
  }

  const items: CartItem[] = [];
  for (const item of cart) {
    if (!isPersistableLine(item)) {
      continue;
    }
    items.push({
      lineId: buildLineId(item.dishId, item.variantId),
      dishId: item.dishId,
      variantId: item.variantId,
      qty: item.qty,
    });
  }

  return JSON.stringify({ version: CART_STORAGE_VERSION, items });
}

/**
 * Сохраняет корзину в `foodDayCartV2`.
 *
 * - не трогает legacy-ключ `foodDayCart`;
 * - при ошибке `storage.setItem` возвращает `false` и не бросает исключение;
 * - при неудачной сериализации (`null`) ничего не записывает.
 */
export function saveCart(
  storage: CartStorageWriter,
  cart: CartItem[]
): boolean {
  const serialized = serializeCart(cart);
  if (serialized === null) {
    return false;
  }
  if (!storage || typeof storage.setItem !== 'function') {
    return false;
  }
  try {
    storage.setItem(CART_STORAGE_KEY_V2, serialized);
    return true;
  } catch {
    return false;
  }
}

function skippedLine(
  dishId: string,
  name: string,
  qty: number,
  reason: MigrationSkipReason
): SkippedCartItem {
  return { dishId, name, qty, reason };
}

function reportOf(skipped: SkippedCartItem[]): MigrationReport | null {
  return skipped.length > 0 ? { skipped } : null;
}

interface ParsedCart {
  items: CartItem[];
  skipped: SkippedCartItem[];
}

/**
 * Читает v2-конверт `{ version: 2, items: [...] }`.
 * `lineId` всегда пересчитывается из `dishId` + `variantId`,
 * сохранённому значению не доверяем.
 */
function readV2(items: unknown[], catalog: readonly Product[]): ParsedCart {
  const lines = new Map<string, CartItem>();
  const skipped: SkippedCartItem[] = [];

  for (const raw of items) {
    if (!isRecord(raw)) {
      skipped.push(skippedLine('', UNKNOWN_NAME, 0, 'invalid-data'));
      continue;
    }

    const dishId = typeof raw.dishId === 'string' ? raw.dishId : '';
    const variantId = typeof raw.variantId === 'string' ? raw.variantId : '';
    const qty = normalizeQuantity(raw.qty);
    const product = findProduct(catalog, dishId);

    if (!product) {
      skipped.push(skippedLine(dishId, UNKNOWN_NAME, qty ?? 0, 'unknown-product'));
      continue;
    }
    if (!variantId || !findVariant(catalog, dishId, variantId)) {
      skipped.push(skippedLine(dishId, product.name, qty ?? 0, 'unknown-variant'));
      continue;
    }
    if (qty === null) {
      skipped.push(skippedLine(dishId, product.name, 0, 'invalid-data'));
      continue;
    }

    mergeLine(lines, dishId, variantId, qty);
  }

  return { items: [...lines.values()], skipped };
}

/**
 * Мигрирует старый формат `[{ dishId, qty }]`.
 *
 * Вариант назначается только если он единственный и потому однозначный.
 * Для товаров с несколькими вариантами выбор пользователя восстановить нельзя,
 * поэтому строка пропускается с причиной `ambiguous-variant`, а не получает
 * цену первого варианта.
 */
function migrateLegacy(entries: unknown[], catalog: readonly Product[]): ParsedCart {
  const lines = new Map<string, CartItem>();
  const skipped: SkippedCartItem[] = [];

  for (const raw of entries) {
    if (!isRecord(raw)) {
      skipped.push(skippedLine('', UNKNOWN_NAME, 0, 'invalid-data'));
      continue;
    }

    const dishId = typeof raw.dishId === 'string' ? raw.dishId : '';
    const qty = normalizeQuantity(raw.qty);
    const product = findProduct(catalog, dishId);

    if (!product) {
      skipped.push(skippedLine(dishId, UNKNOWN_NAME, qty ?? 0, 'unknown-product'));
      continue;
    }
    if (qty === null) {
      skipped.push(skippedLine(dishId, product.name, 0, 'invalid-data'));
      continue;
    }
    if (!Array.isArray(product.variants) || product.variants.length === 0) {
      skipped.push(skippedLine(dishId, product.name, qty, 'invalid-data'));
      continue;
    }
    if (product.variants.length > 1) {
      skipped.push(skippedLine(dishId, product.name, qty, 'ambiguous-variant'));
      continue;
    }

    mergeLine(lines, dishId, product.variants[0].id, qty);
  }

  return { items: [...lines.values()], skipped };
}

/**
 * Загружает корзину из хранилища и при необходимости мигрирует старый формат.
 *
 * Приоритет:
 * 1. Если `foodDayCartV2` существует, читается только он. Пустой или
 *    повреждённый v2 не «воскрешает» старые записи.
 * 2. Иначе читается `foodDayCart` и мигрируется.
 *
 * Любая ошибка чтения или разбора приводит к пустой корзине без исключения.
 * Функция не пишет в хранилище.
 */
export function loadCart(
  storage: CartStorage,
  catalog: readonly Product[] = products
): LoadCartResult {
  let rawV2: string | null;
  let rawLegacy: string | null;

  try {
    rawV2 = storage.getItem(CART_STORAGE_KEY_V2);
    rawLegacy = rawV2 === null ? storage.getItem(CART_STORAGE_KEY) : null;
  } catch {
    return { items: [], report: null };
  }

  if (rawV2 !== null) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawV2);
    } catch {
      return { items: [], report: null };
    }
    if (!isRecord(parsed) || parsed.version !== 2 || !Array.isArray(parsed.items)) {
      return { items: [], report: null };
    }
    const { items, skipped } = readV2(parsed.items, catalog);
    return { items, report: reportOf(skipped) };
  }

  if (rawLegacy !== null) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawLegacy);
    } catch {
      return { items: [], report: null };
    }
    if (!Array.isArray(parsed)) {
      return { items: [], report: null };
    }
    const { items, skipped } = migrateLegacy(parsed, catalog);
    return { items, report: reportOf(skipped) };
  }

  return { items: [], report: null };
}
