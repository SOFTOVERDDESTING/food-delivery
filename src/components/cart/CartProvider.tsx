'use client';

import React, { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react';
import { products } from '../../data/products';
import {
  addToCart as addCartLine,
  removeFromCart as removeCartLine,
  updateQuantity as updateCartQuantity,
  loadCart,
  saveCart,
  getCartTotalItems,
  type CartItem,
  type MigrationReport,
} from '../../lib/cart';
import { getCartGoodsTotal } from '../../lib/cartPricing';

// Тип переэкспортируется для существующих потребителей (`whatsapp.ts`).
// Каноническое определение — в `src/lib/cart.ts`.
export type { CartItem } from '../../lib/cart';

interface CartContextValue {
  cart: CartItem[];
  totalItems: number;
  /** Сумма товаров без доставки. */
  totalPrice: number;
  /**
   * `variantId` обязателен по контракту ядра. Необязательность параметра —
   * временная совместимость с `ProductCard` до этапа A3: без варианта
   * ядро не добавляет строку.
   */
  addToCart: (dishId: string, variantId?: string) => void;
  removeFromCart: (lineId: string) => void;
  updateQuantity: (lineId: string, qty: number) => void;
  clearCart: () => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  /** Позиции старой корзины, которые не удалось однозначно перенести. */
  migrationReport: MigrationReport | null;
  dismissMigrationReport: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
};

interface Props {
  children: ReactNode;
}

/**
 * Возвращает localStorage или `null`, если доступ к нему заблокирован
 * (приватный режим, запрет storage, SSR).
 */
function getLocalStorage(): Storage | null {
  try {
    if (typeof window === 'undefined') {
      return null;
    }
    return window.localStorage;
  } catch {
    return null;
  }
}

export default function CartProvider({ children }: Props) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [migrationReport, setMigrationReport] = useState<MigrationReport | null>(null);

  // Защита от повторной загрузки/миграции при повторном монтировании эффектов
  // (в том числе двойном вызове в StrictMode).
  const didLoadRef = useRef(false);

  // Загрузка и миграция выполняются один раз на клиенте.
  useEffect(() => {
    if (didLoadRef.current) return;
    didLoadRef.current = true;

    const storage = getLocalStorage();
    if (!storage) {
      // SSR или storage недоступен: корзина живёт только в памяти.
      setHasLoaded(true);
      return;
    }

    try {
      const { items, report } = loadCart(storage, products);
      setCart(items);
      setMigrationReport(report);
    } catch {
      // Чтение не должно ронять приложение; начинаем с пустой корзины.
    } finally {
      setHasLoaded(true);
    }
  }, []);

  // Запись V2 только после завершения загрузки: пустая корзина не должна
  // перезаписать сохранённые данные до того, как они прочитаны.
  useEffect(() => {
    if (!hasLoaded) return;
    const storage = getLocalStorage();
    if (!storage) return;
    // `saveCart` сам перехватывает ошибки `setItem`.
    saveCart(storage, cart);
  }, [cart, hasLoaded]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addToCart = (dishId: string, variantId?: string) => {
    // Ядро проверяет товар и вариант и не добавляет неизвестные.
    setCart((prev) => addCartLine(prev, dishId, variantId));
    openCart(); // поведение сохранено: drawer открывается после добавления
  };

  const removeFromCart = (lineId: string) => {
    setCart((prev) => removeCartLine(prev, lineId));
  };

  const updateQuantity = (lineId: string, qty: number) => {
    setCart((prev) => updateCartQuantity(prev, lineId, qty));
  };

  const clearCart = () => {
    setCart([]);
    setMigrationReport(null);
  };

  const dismissMigrationReport = () => setMigrationReport(null);

  const totalItems = getCartTotalItems(cart);
  const totalPrice = getCartGoodsTotal(cart, products);

  const value: CartContextValue = {
    cart,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isOpen,
    openCart,
    closeCart,
    migrationReport,
    dismissMigrationReport,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
