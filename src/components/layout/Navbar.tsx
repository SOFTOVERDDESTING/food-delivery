'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

import { useCart } from '../cart/CartProvider';
import { useTheme } from '../ThemeProvider';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { totalItems, openCart } = useCart();
  const { theme, toggleTheme } = useTheme();

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [isOpen]);

  const navLinks = [
    { href: '#home', label: 'Главная' },
    { href: '#menu', label: 'Меню' },
    { href: '#delivery', label: 'Условия доставки' },
    { href: '#contacts', label: 'Контакты' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-[var(--color-muted)] border-b border-[var(--color-border)] z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="#home" className="text-2xl font-bold text-[var(--color-primary)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
          Вкусный день
        </Link>
        {/* Desktop links */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[var(--color-foreground)] hover:text-[var(--color-primary)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              {link.label}
            </Link>
          ))}
        </div>
        {/* Cart button for desktop */}
        <button
          onClick={openCart}
          className="hidden md:flex items-center relative border border-[var(--color-foreground)] rounded-md px-3 py-1 text-[var(--color-foreground)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors mr-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M6 6h15l-1.5 9h-13l-1.5-9z" />
            <circle cx="9" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
          <span>Корзина</span>
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-2 bg-[var(--color-primary)] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
          {/* Theme toggle button */}
          <button
            onClick={toggleTheme}
            aria-label={`Переключить тему, текущая: ${theme === 'dark' ? 'тёмная' : 'светлая'}`}
            className="ml-2 p-1 border border-[var(--color-foreground)] rounded text-[var(--color-foreground)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          >
            {theme === 'dark' ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364l-1.414-1.414M6.05 6.05L4.636 4.636m12.728 0l-1.414 1.414M6.05 17.95l-1.414 1.414M12 8a4 4 0 100 8 4 4 0 000-8z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3c0 .34.01.68.03 1.01A7 7 0 1020 12.79c.34-.01.68-.01 1.01-.02z" />
        </svg>
      )}
          </button>
          {/* Mobile cart button (mobile only) */}
<button
  onClick={openCart}
  className="flex md:hidden items-center relative border border-[var(--color-foreground)] rounded-md px-3 py-1 mr-2 text-[var(--color-foreground)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
  aria-label="Открыть корзину"
>
  <span>Корзина</span>
  {totalItems > 0 && (
    <span className="absolute -top-1 -right-2 bg-[var(--color-primary)] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
      {totalItems}
    </span>
  )}
</button>
{/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col items-center justify-center p-2 text-[var(--color-foreground)]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
        >
          <span className="block w-5 h-0.5 bg-current mb-1"></span>
          <span className="block w-5 h-0.5 bg-current mb-1"></span>
          <span className="block w-5 h-0.5 bg-current"></span>
        </button>
      </div>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-[var(--color-muted)] bg-opacity-95 flex flex-col items-center pt-20">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-lg text-[var(--color-foreground)] py-2 hover:text-[var(--color-primary)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
