'use client';

import React, { useState, FormEvent } from 'react';
import { useCart } from '../../components/cart/CartProvider';
import { products } from '../../data/products';
import { deliveryDistricts } from '../../data/delivery';
import { getOrderTotals } from '../../lib/orderTotals';
import { isValidRussianPhone } from '../../lib/validation';
import { formatOrderMessage, generateWhatsAppLink, UserData } from '../../lib/whatsapp';

interface CheckoutFormProps {
  onCancel: () => void;
}

export default function CheckoutForm({ onCancel }: CheckoutFormProps) {
  const { cart } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [comment, setComment] = useState('');
  const [districtId, setDistrictId] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [whatsAppLink, setWhatsAppLink] = useState<string | null>(null);
  const resetLink = () => {
    setWhatsAppLink(null);
    setOrderConfirmed(false);
  }
  const selectedDistrict = deliveryMethod === 'delivery' ? (deliveryDistricts.find((d) => d.id === districtId) ?? null) : null;
  const totals = getOrderTotals(cart, products, selectedDistrict);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Введите имя';
    if (deliveryMethod === 'delivery' && !address.trim()) newErrors.address = 'Введите адрес доставки';
    if (!phone.trim()) newErrors.phone = 'Введите телефон';
    else if (!isValidRussianPhone(phone)) newErrors.phone = 'Введите корректный российский номер';
    if (deliveryMethod === 'delivery' && !districtId) newErrors.district = 'Выберите район доставки';
    if (cart.length === 0) newErrors.cart = 'Корзина пуста';
    if (comment.length > 200) newErrors.comment = 'Комментарий не может быть длиннее 200 символов';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const user: UserData = {
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      comment: comment.trim() || undefined,
    };
    const message = formatOrderMessage(cart, user, products, selectedDistrict, deliveryMethod, paymentMethod);
    const link = generateWhatsAppLink(message);
    setWhatsAppLink(link);
    setOrderConfirmed(true);
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 text-[var(--color-foreground)]">Оформление заказа</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[var(--color-foreground)] mb-1" htmlFor="name">
            Имя*
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); resetLink(); }}
            className="w-full border border-[var(--color-border)] rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          />
          {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-[var(--color-foreground)] mb-1" htmlFor="phone">
            Телефон*
          </label>
          <input
            id="phone"
            type="text"
            placeholder="+7 (999) 111-22-33"
            value={phone}
            onChange={(e) => { setPhone(e.target.value); resetLink(); }}
            className="w-full border border-[var(--color-border)] rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          />
          {errors.phone && <p className="text-sm text-red-600 mt-1">{errors.phone}</p>}
        </div>
<div className="mb-4">
  <p className="block text-[var(--color-foreground)] mb-1">Способ получения*</p>
  <div className="flex gap-4">
    <label className="inline-flex items-center">
      <input
        type="radio"
        name="deliveryMethod"
        value="delivery"
        checked={deliveryMethod === 'delivery'}
        onChange={() => { setDeliveryMethod('delivery'); resetLink(); }}
        className="mr-1 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      />
      Доставка
    </label>
    <label className="inline-flex items-center">
      <input
        type="radio"
        name="deliveryMethod"
        value="pickup"
        checked={deliveryMethod === 'pickup'}
        onChange={() => { setDeliveryMethod('pickup'); resetLink(); }}
        className="mr-1 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      />
      Самовывоз
    </label>
  </div>
</div>
{deliveryMethod === 'delivery' && (
          <div>
            <label className="block text-[var(--color-foreground)] mb-1" htmlFor="address">
              Адрес доставки*
            </label>
            <input
              id="address"
              type="text"
              value={address}
              onChange={(e) => { setAddress(e.target.value); resetLink(); }}
              className="w-full border border-[var(--color-border)] rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
            />
            {errors.address && <p className="text-sm text-red-600 mt-1">{errors.address}</p>}
          </div>
        )}
        <div>
          <label className="block text-[var(--color-foreground)] mb-1" htmlFor="comment">
            Комментарий (необязательно)
          </label>
          <textarea
            id="comment"
            rows={3}
            maxLength={200}
            value={comment}
            onChange={(e) => { setComment(e.target.value); resetLink(); }}
            className="w-full border border-[var(--color-border)] rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          />
          {errors.comment && <p className="text-sm text-red-600 mt-1">{errors.comment}</p>}
        </div>
        {/* Payment method */}
        <div className="mb-4">
          <p className="block text-[var(--color-foreground)] mb-1">Способ оплаты*</p>
          <div className="flex gap-4">
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="paymentMethod"
                value="cash"
                checked={paymentMethod === 'cash'}
                onChange={() => { setPaymentMethod('cash'); resetLink(); }}
                className="mr-1 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              />
              Наличные
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={() => { setPaymentMethod('card'); resetLink(); }}
                className="mr-1 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              />
              Банковская карта при получении
            </label>
          </div>
        </div>
{deliveryMethod === 'delivery' && (
          <div className="mt-4">
            <label className="block text-[var(--color-foreground)] mb-1" htmlFor="district">
              Район доставки*
            </label>
            <select
              id="district"
              value={districtId}
              onChange={(e) => { setDistrictId(e.target.value); resetLink(); }}
              className="w-full border border-[var(--color-border)] rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-[var(--color-muted)] text-[var(--color-foreground)]"
            >
              <option value="" className="bg-[var(--color-muted)] text-[var(--color-foreground)]">Выберите район</option>
              {deliveryDistricts.map((d) => (
                <option key={d.id} value={d.id} className="bg-[var(--color-muted)] text-[var(--color-foreground)] hover:bg-[var(--color-primary)] hover:text-white">{d.name} ({d.fee} ₽)</option>
              ))}
            </select>
            {errors.district && <p className="text-sm text-red-600 mt-1">{errors.district}</p>}
          </div>
        )}
          <div className="border-t border-[var(--color-border)] pt-2">
            <p className="text-[var(--color-foreground)]">Сумма блюд: {totals.goodsTotal} ₽</p>
            {selectedDistrict && <p className="text-[var(--color-foreground)]">Доставка: {totals.deliveryFee} ₽</p>}
            <p className="text-[var(--color-foreground)] font-semibold">Итого: {totals.grandTotal} ₽</p>
          </div>
          {errors.cart && <p className="text-sm text-red-600 mt-1">{errors.cart}</p>}
        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={onCancel}
            className="text-[var(--color-foreground)] underline"
          >
            Назад к корзине
          </button>
          <button
            type="submit"
            className="bg-[var(--color-primary)] text-white font-semibold px-4 py-2 rounded"
          >
            Сформировать заказ
          </button>
        </div>
      </form>
      {orderConfirmed && whatsAppLink && (
        <div className="p-4 border border-[var(--color-border)] rounded mt-4 bg-[var(--color-background)]">
          <h3 className="text-xl font-semibold mb-2 text-[var(--color-foreground)]">Заказ сформирован</h3>
          <p className="text-[var(--color-foreground)] mb-2">Итого: {totals.grandTotal} ₽</p>
          <p className="text-[var(--color-foreground)] text-sm mb-4">
            Чтобы отправить заказ, нажмите кнопку и отправьте подготовленное сообщение в WhatsApp.
          </p>
          <a
            href={whatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-[var(--color-primary)] text-white text-center py-2 rounded mb-2"
          >
            Перейти в WhatsApp
          </a>
          <button
            type="button"
            onClick={() => { setOrderConfirmed(false); resetLink(); }}
            className="w-full bg-[var(--color-secondary)] text-white py-2 rounded"
          >
            Вернуться к редактированию
          </button>
        </div>
      )}
    </div>
  );
}
