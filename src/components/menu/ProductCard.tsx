'use client';

import { useState } from 'react';
import Image from "next/image";
import { Product } from '../../data/products';
import { useCart } from '../cart/CartProvider';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  // Начальный выбор — первый вариант списка. Для товара с единственным
  // вариантом это и есть его единственный variantId, отдельная ветка не нужна.
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    () => product.variants[0]?.id ?? null
  );

  // Без fallback: если вариант не найден среди вариантов товара, он считается
  // отсутствующим — цена не показывается, добавление блокируется.
  const selectedVariant =
    product.variants.find((variant) => variant.id === selectedVariantId) ?? null;
  const hasMultipleVariants = product.variants.length > 1;
  const canAddToCart = selectedVariant !== null;

  return (
    <div className="border border-[var(--color-border)] rounded-lg overflow-hidden shadow-lg bg-[var(--color-muted)] flex flex-col">
      {/* Product image – uses next/image; fallback to emoji placeholder */}
      <div className="w-full aspect-square relative">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div
            className="w-full h-40 flex items-center justify-center bg-[var(--color-background)] text-4xl grayscale opacity-50 select-none"
            role="img" aria-label="Нет изображения"
          >
            🍽️
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-medium mb-2 text-[var(--color-foreground)] line-clamp-2">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-sm mb-2 text-[var(--color-foreground)]">{product.description}</p>
        )}

        {product.weight && (
          <p className="text-sm mb-2 text-[var(--color-foreground)]">Вес: {product.weight}</p>
        )}

        {hasMultipleVariants && (
          <div
            className="flex flex-wrap gap-2 mb-2"
            role="group"
            aria-label={`Вариант: ${product.name}`}
          >
            {product.variants.map((variant) => {
              const isSelected = variant.id === selectedVariantId;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  aria-pressed={isSelected}
                  className={`px-2.5 py-2 rounded text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] ${
                    isSelected
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'bg-[var(--color-background)] text-[var(--color-foreground)] border border-[var(--color-border)]'
                  }`}
                >
                  {variant.label}
                  {variant.priceConfidence === 'estimated' ? ' *' : ''}
                </button>
              );
            })}
          </div>
        )}

        {selectedVariant && (
          <p className="text-[var(--color-primary)] font-bold mb-2">
            {selectedVariant.price} ₽
            {selectedVariant.priceConfidence === 'estimated' && (
              <span className="block text-xs font-normal text-[var(--color-secondary)]">
                {selectedVariant.note ?? 'Цена предварительная'}
              </span>
            )}
          </p>
        )}

        <button
          onClick={() => {
            // Ядро дополнительно проверяет вариант по каталогу.
            if (!selectedVariant) return;
            addToCart(product.id, selectedVariant.id);
          }}
          disabled={!canAddToCart}
          className="mt-auto w-full flex-auto block max-w-none bg-[var(--color-primary)] text-white font-semibold px-4 py-2 rounded hover:bg-[var(--color-primary)]/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Добавить
        </button>
      </div>
    </div>
  );
}
