'use client';

import React, { useState, useRef, useEffect } from 'react';
import { categories, products } from '../../data/products';
import ProductCard from './ProductCard';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<string>(categories[0].id);
  const filteredProducts = products.filter((product) => product.categoryId === activeCategory);

  // Refs for the scroll container and the slider track
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Ratio of scroll position (0 = left, 1 = right)
  const [scrollRatio, setScrollRatio] = useState(0);

  // Update scrollRatio on container scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const update = () => {
      const max = container.scrollWidth - container.clientWidth;
      const ratio = max > 0 ? container.scrollLeft / max : 0;
      setScrollRatio(ratio);
    };
    container.addEventListener('scroll', update);
    update();
    return () => container.removeEventListener('scroll', update);
  }, []);

  // Keep the active category button in view
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const btn = container.querySelector(`button[data-cat-id="${activeCategory}"]`);
    (btn as HTMLElement)?.scrollIntoView({ behavior: 'smooth', inline: 'center' });
  }, [activeCategory]);

  // Handle clicks/touches on the slider track (move proportionally)
  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = e.currentTarget;
    const rect = track.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    if (containerRef.current) {
      const max = containerRef.current.scrollWidth - containerRef.current.clientWidth;
      containerRef.current.scrollLeft = ratio * max;
    }
  };

  // Handle dragging of the thumb
  const handleKnobPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const track = sliderRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();

    const onMove = (moveEvt: PointerEvent) => {
      let ratio = (moveEvt.clientX - rect.left) / rect.width;
      ratio = Math.max(0, Math.min(1, ratio));
      if (containerRef.current) {
        const max = containerRef.current.scrollWidth - containerRef.current.clientWidth;
        containerRef.current.scrollLeft = ratio * max;
      }
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };


  return (
    <section id="menu" className="py-16 px-4 bg-[var(--color-background)]">
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-8 text-[var(--color-primary)]">
        Наше меню
      </h2>

      {/* Category tabs: horizontal scroll keeps all 10 categories reachable on mobile */}
      <div className="max-w-5xl mx-auto mb-8">
        <div ref={containerRef} data-testid="category-container" className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center sm:overflow-visible">
          {categories.map((cat) => (
            <button
              key={cat.id}
              data-cat-id={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 px-4 py-2 rounded transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] 
                ${activeCategory === cat.id
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'bg-[var(--color-muted)] text-[var(--color-foreground)]'}
              `}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Slider track – visible only on mobile */}
      <div className="max-w-5xl mx-auto sm:hidden mt-2 px-4">
        <div
          ref={sliderRef}
          className="relative h-2 bg-[var(--color-muted)] rounded-full"
          onPointerDown={handleTrackPointerDown}
        >
          <div
            className="absolute top-1/2 -translate-y-1/2 h-4 w-4 bg-[var(--color-primary)] rounded-full shadow"
            style={{ left: `${scrollRatio * 100}%`, transform: 'translateX(-50%)' }}
            onPointerDown={handleKnobPointerDown}
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
