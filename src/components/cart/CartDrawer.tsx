'use client';



import React, { useState } from 'react';
import { useCart } from './CartProvider';
import { products } from '../../data/products';
import {
  findProduct,
  findVariant,
  getCartLineUnitPrice,
  getCartLineTotal,
} from '../../lib/cartPricing';
import CheckoutForm from '../checkout/CheckoutForm';


export default function CartDrawer() {
  const {
    cart,
    isOpen,
    closeCart,
    totalPrice,
    totalItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    migrationReport,
    dismissMigrationReport,
  } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).id === 'cart-overlay') {
      closeCart();
    }
  };

  const migrationNames = migrationReport
    ? migrationReport.skipped.map((item) => `${item.name} (${item.qty} шт.)`).join(', ')
    : '';

  return (
    <div
      id="cart-overlay"
      className="fixed inset-0 bg-black/40 flex justify-end z-50"
      onClick={handleOverlayClick}
    >
      <aside className="w-full max-w-sm h-full bg-[var(--color-background)] p-4 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-[var(--color-foreground)]">
            Корзина ({totalItems})
          </h2>
          <button onClick={closeCart} aria-label="Закрыть корзину">
            <span className="text-[var(--color-foreground)] text-xl">✖</span>
          </button>
        </div>

        {/* Migration notice: shown also above the empty state */}
        {!showCheckout && migrationReport && (
          <div className="mb-4 p-3 rounded border border-[var(--color-error)] bg-[var(--color-muted)] text-sm text-[var(--color-foreground)]">
            <p className="mb-2">
              Часть позиций не перенесена: {migrationNames}. Добавьте их заново с нужным
              вариантом.
            </p>
            <button
              onClick={dismissMigrationReport}
              className="text-[var(--color-error)] underline"
            >
              Понятно
            </button>
          </div>
        )}

        {/* Content */}
        {showCheckout ? (
          <CheckoutForm onCancel={() => setShowCheckout(false)} />
        ) : cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-[var(--color-foreground)]">
            <p className="mb-4">Ваша корзина пуста.</p>
            <button
              onClick={closeCart}
              className="bg-[var(--color-primary)] text-white px-4 py-2 rounded"
            >
              Выбрать блюда
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto space-y-4">
            {cart.map((item) => {
              // Товар и вариант ищутся строго по паре dishId + variantId,
              // без подстановки первого варианта.
              const product = findProduct(products, item.dishId);
              const variant = findVariant(products, item.dishId, item.variantId);
              const unitPrice = getCartLineUnitPrice(item, products);
              const lineTotal = getCartLineTotal(item, products);
              const isUnavailable = !product || !variant || unitPrice === null || lineTotal === null;
              const variantLabel = variant?.label.trim() ?? '';
              const title = product
                ? variantLabel
                  ? `${product.name} (${variantLabel})`
                  : product.name
                : 'Позиция недоступна';

              return (
                <div
                  key={item.lineId}
                  className="flex items-center border-b pb-2 border-[var(--color-border)]"
                >
                  
  
    
  
      

<div className="flex-1">
                    <h3 className="text-[var(--color-foreground)] font-medium">
                      {title}
                    </h3>
                    {product?.weight && (
                      <p className="text-sm text-[var(--color-foreground)]">
                        {product.weight}
                      </p>
                    )}
                    {isUnavailable ? (
                      <p className="text-sm text-[var(--color-error)]">
                        Цена недоступна: вариант больше не существует
                      </p>
                    ) : (
                      <p className="text-sm text-[var(--color-primary)] font-bold">
                        {unitPrice} ₽ × {item.qty} = {lineTotal} ₽
                        {variant?.priceConfidence === 'estimated' && (
                          <span className="block text-xs font-normal text-[var(--color-error)]">
                            {variant.note ?? 'Цена предварительная'}
                          </span>
                        )}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-center space-y-1">
                    <button
                      onClick={() => updateQuantity(item.lineId, item.qty + 1)}
                      className="text-[var(--color-primary)] p-1 min-w-[40px] min-h-[40px] flex items-center justify-center"
                      aria-label="Увеличить количество"
                    >
                      +
                    </button>
                    <span className="text-[var(--color-foreground)]">{item.qty}</span>
                    <button
                      onClick={() => updateQuantity(item.lineId, item.qty - 1)}
                      className="text-[var(--color-primary)] p-1 min-w-[40px] min-h-[40px] flex items-center justify-center"
                      aria-label="Уменьшить количество"
                    >
                      –
                    </button>
                    <button
                      onClick={() => removeFromCart(item.lineId)}
                      className="mt-2 text-[var(--color-error)] p-1 min-w-[40px] min-h-[40px] flex items-center justify-center"
                      aria-label="Удалить позицию"
                    >
                      <span className="text-[var(--color-error)]">🗑️</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer summary */}
        {!showCheckout && cart.length > 0 && (
          <div className="border-t pt-4 mt-4 border-[var(--color-border)]">
            <p className="text-lg font-semibold text-[var(--color-foreground)] mb-2">
              Итого: {totalPrice} ₽
            </p>
            <button
              onClick={clearCart}
              className="w-full bg-[var(--color-secondary)] text-white py-2 rounded"
            >
              Очистить корзину
            </button>
            <button
              onClick={() => setShowCheckout(true)}
              className="w-full bg-[var(--color-primary)] text-white py-2 rounded mt-2"
            >
              Оформить заказ
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
