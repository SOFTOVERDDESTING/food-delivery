import type { CartItem } from './cart.ts';
import type { Product } from '../data/products.ts';
import type { DeliveryDistrict } from '../data/delivery.ts';
import { findProduct, findVariant, getCartLineUnitPrice, getCartLineTotal } from './cartPricing.ts';
import { getOrderTotals } from './orderTotals.ts';

export interface UserData {
  name: string;
  phone: string;
  address: string;
  comment?: string;
}

/**
 * Формирует текст сообщения заказа.
 * Структура:
 *   Новый заказ
 *   Имя: ...
 *   Телефон: ...
 *   Адрес: ...
 *   Комментарий: ... (если есть)
 *   
 *   Заказ:
 *   Блюдо 1 — qty шт. × price ₽ = total ₽
 *   ...
 *   Итого: total ₽
 */
export function formatOrderMessage(
  cart: CartItem[],
  user: UserData,
  products: Product[],
  delivery: DeliveryDistrict | null,
  method: 'delivery' | 'pickup' = 'delivery',
  paymentMethod: 'cash' | 'card' = 'cash'
): string {
  const lines: string[] = [];
  lines.push('Новый заказ');
  lines.push(`Имя: ${user.name}`);
  lines.push(`Телефон: ${user.phone}`);
  lines.push(`Способ получения: ${method === 'delivery' ? 'Доставка' : 'Самовывоз'}`);
  lines.push(`Способ оплаты: ${paymentMethod === 'cash' ? 'Наличные' : 'Банковская карта при получении'}`);
  if (method === 'delivery') {
    lines.push(`Адрес: ${user.address}`);
  } else {
    lines.push('Самовывоз: заказ будет забран самостоятельно');
  }
  const comment = (user.comment ?? '').trim();
  // Always output the comment line. If a comment is present, prepend a space.
  lines.push(`Комментарий:${comment ? ' ' + comment : ''}`);
  lines.push('');
  if (delivery !== null) {
  lines.push(`Район доставки: ${delivery.name}`);
}
lines.push('Заказ:');
  cart.forEach((item) => {
    const product = findProduct(products, item.dishId);
    const variant = findVariant(products, item.dishId, item.variantId);
    const unitPrice = getCartLineUnitPrice(item, products);
    const lineTotal = getCartLineTotal(item, products);
    if (!product || !variant || unitPrice === null || lineTotal === null) {
      return;
    }
    let variantPart = '';
    const label = variant.label?.trim() ?? '';
    if (label) {
      variantPart = ` (${label}`;
      if (variant.priceConfidence === 'estimated') {
        variantPart += ', цена предварительная';
      }
      variantPart += ')';
    } else if (variant.priceConfidence === 'estimated') {
      variantPart = ' (цена предварительная)';
    }
    lines.push(`${product.name}${variantPart} — ${item.qty} шт. × ${unitPrice} ₽ = ${lineTotal} ₽`);
  });
  const totals = getOrderTotals(cart, products, delivery);
  if (delivery !== null || totals.goodsTotal === 0) {
    lines.push(`Сумма блюд: ${totals.goodsTotal} ₽`);
  }
  if (delivery !== null) {
    lines.push(`Доставка: ${totals.deliveryFee} ₽`);
  }
  lines.push(`Итого: ${totals.grandTotal} ₽`);

  return lines.join('\n');
}

/**
 * Генерирует полную ссылку на WhatsApp с предзаполненным текстом.
 * Номер получателя — демонстрационный: 79991112233.
 */
export function generateWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  const phone = '79991112233';
  return `https://wa.me/${phone}?text=${encoded}`;
}
