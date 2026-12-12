import Image from "next/image";
import MenuSection from "../components/menu/MenuSection";
import ProductCard from "../components/menu/ProductCard";
import { products } from "../data/products";

export default function Home() {
  const popularProducts = products.slice(0, 6);
  const comboProducts = products.filter(p => p.kind === 'combo' || p.categoryId === 'combo').slice(0, 4);
  return (
    <div className="flex flex-col bg-[var(--color-background)] text-[var(--color-foreground)]">
      {/* Hero */}
      <section
        id="home"
        className="relative flex items-center justify-center text-center min-h-[70vh] md:min-h-[80vh] overflow-hidden"
      >
        <Image
          src="/images/products/pizza-4-cheese.jpg"
          alt="Аппетитная пицца"
          fill
          loading="eager" sizes="100vw" className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center p-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
            Вкусный день
          </h1>
          <h2 className="text-xl md:text-2xl font-medium mb-4 text-white">
            Настоящий вкус Италии в каждом кусочке
          </h2>
          <p className="text-base md:text-lg mb-6 max-w-2xl mx-auto text-white">
            Закажите любимые блюда онлайн — быстро, удобно и вкусно.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#menu"
              className="bg-[var(--color-olive)] text-white font-semibold px-6 py-3 rounded-full hover:bg-[var(--color-olive)]/90 transition"
            >
              Посмотреть меню
            </a>
            <a
              href="#offers"
              className="bg-[var(--color-olive)] text-white font-semibold px-6 py-3 rounded-full hover:bg-[var(--color-olive)]/90 transition"
            >
              Наши предложения
            </a>
          </div>
        </div>
      </section>

      {/* Popular dishes */}
      <section id="popular" className="py-16 px-4 bg-[var(--color-background)]">
        <div className="max-w-5xl mx-auto text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-olive)] mb-4">
            Популярное в нашем меню
          </h2>
          <p className="text-lg text-[var(--color-foreground)] max-w-2xl mx-auto">
            Откройте для себя наши любимые позиции, приготовленные из свежих ингредиентов.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {popularProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <a
            href="#menu"
            className="bg-[var(--color-olive)] text-white font-semibold px-6 py-3 rounded-full hover:bg-[var(--color-olive)]/90 transition"
          >
            Смотреть всё меню
          </a>
        </div>
      </section>

      {/* Advantages */}
      <section id="advantages" className="py-16 px-4 bg-[var(--color-background)]">
        <div className="max-w-5xl mx-auto text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-olive)] mb-4">
            Почему выбирают нас?
          </h2>
          <p className="text-lg text-[var(--color-foreground)] max-w-2xl mx-auto">
            Мы делаем всё, чтобы ваш вечер был вкусным и комфортным.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Fresh ingredients */}
          <div className="flex flex-col items-center text-center p-6 bg-[var(--color-card)] rounded-lg transition hover:shadow-lg">
            <svg className="w-12 h-12 text-[var(--color-olive)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 7 7 13 7 13s7-6 7-13c0-3.87-3.13-7-7-7z" />
            </svg>
            <h3 className="text-xl font-semibold text-[var(--color-foreground)] mt-4 mb-2">Свежие ингредиенты</h3>
            <p className="text-[var(--color-foreground)]">Готовим из качественных продуктов и не используем залежавшиеся заготовки.</p>
          </div>
          {/* Fast delivery */}
          <div className="flex flex-col items-center text-center p-6 bg-[var(--color-card)] rounded-lg transition hover:shadow-lg">
            <svg className="w-12 h-12 text-[var(--color-olive)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
            <h3 className="text-xl font-semibold text-[var(--color-foreground)] mt-4 mb-2">Быстрая доставка</h3>
            <p className="text-[var(--color-foreground)]">Стараемся доставлять горячую пиццу максимально быстро.</p>
          </div>
          {/* Made with love */}
          <div className="flex flex-col items-center text-center p-6 bg-[var(--color-card)] rounded-lg transition hover:shadow-lg">
            <svg className="w-12 h-12 text-[var(--color-olive)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21C12 21 5 13.5 5 8.5C5 5.42 7.42 3 10.5 3C12.24 3 13.91 3.81 15 5.09C16.09 3.81 17.76 3 19.5 3C22.58 3 25 5.42 25 8.5C25 13.5 18 21 18 21H12Z" />
            </svg>
            <h3 className="text-xl font-semibold text-[var(--color-foreground)] mt-4 mb-2">Готовим с любовью</h3>
            <p className="text-[var(--color-foreground)]">Каждое блюдо готовится непосредственно перед отправкой.</p>
          </div>
          {/* Wide selection */}
          <div className="flex flex-col items-center text-center p-6 bg-[var(--color-card)] rounded-lg transition hover:shadow-lg">
            <svg className="w-12 h-12 text-[var(--color-olive)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <h3 className="text-xl font-semibold text-[var(--color-foreground)] mt-4 mb-2">Большой выбор</h3>
            <p className="text-[var(--color-foreground)]">Пицца, закуски, напитки и комбо на любой вкус.</p>
          </div>
        </div>
      </section>

      {/* Offers */}
      <section id="offers" className="py-16 px-4 bg-[var(--color-background)]">
        <div className="max-w-5xl mx-auto text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-olive)] mb-4">
            Выгодные предложения
          </h2>
          <p className="text-lg text-[var(--color-foreground)] max-w-2xl mx-auto">
            Сочетайте вкус и выгоду – выбирайте готовые комбо‑наборы.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {comboProducts.map(product => (
            <div key={product.id} className="relative bg-[var(--color-olive)] bg-opacity-5 rounded-lg">
              <span className="absolute top-2 left-2 bg-[var(--color-olive)] text-white text-xs font-semibold px-2 py-1 rounded">
                Комбо
              </span>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <a
            href="#menu"
            className="bg-[var(--color-olive)] text-white font-semibold px-6 py-3 rounded-full hover:bg-[var(--color-olive)]/90 transition"
          >
            Смотреть всё меню
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 px-4 bg-[var(--color-background)]">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-full md:w-1/2 h-64 md:h-96">
              <Image
                src="/images/products/pizza-margherita.jpg"
                alt="Пицца Маргарита в дровяной печи"
                fill sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover rounded-lg"
              />
            </div>
            <div className="md:w-1/2 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-olive)] mb-4">
                Больше, чем просто пицца
              </h2>
              <p className="text-lg text-[var(--color-foreground)] mb-4">
                В «Вкусный день» мы ценим каждый момент, проведённый за столом. Наша команда
                сочетает традиционные итальянские рецепты с лучшими местными продуктами:
                от ароматных томатов до свежей моцареллы от проверенных фермеров.
                Пицца готовится в печи на дровах, а тесто нежно поднимается 24 часа,
                чтобы достичь идеального вкуса и текстуры.
              </p>
              <p className="text-lg text-[var(--color-foreground)] mb-6">
                Мы уверены, что хороший ужин – это не только еда, но и атмосфера.
                Поэтому каждый наш уголок продуман до мелочей: от уютного освещения
                до музыкального сопровождения, создающего атмосферу настоящего ресторана.
              </p>
              <a
                href="#menu"
                className="bg-[var(--color-olive)] text-white font-semibold px-6 py-3 rounded-full hover:bg-[var(--color-olive)]/90 transition"
              >
                Перейти к меню
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery and Payment */}
      <section id="delivery" className="py-16 px-4 bg-[var(--color-background)]">
        <div className="max-w-5xl mx-auto text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-olive)] mb-4">
            Доставка и оплата
          </h2>
          <p className="text-lg text-[var(--color-foreground)] max-w-2xl mx-auto">
            Примерные условия для демонстрационного проекта.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid gap-8 sm:grid-cols-2">
          {/* Delivery */}
          <div className="flex flex-col items-center text-center p-6 bg-[var(--color-card)] rounded-lg transition hover:shadow-lg">
            <svg className="w-12 h-12 text-[var(--color-olive)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3h13l3 8v7a1 1 0 01-1 1H4a1 1 0 01-1-1V5a2 2 0 012-2z" />
              <circle cx="9" cy="20" r="2" />
              <circle cx="18" cy="20" r="2" />
            </svg>
            <h3 className="text-xl font-semibold text-[var(--color-foreground)] mt-4 mb-2">Доставка</h3>
            <p className="text-[var(--color-foreground)] mb-2">Горячая пицца к вам за 30–60 минут. (Demo)</p>
            <p className="text-[var(--color-foreground)] mb-2">Бесплатная доставка от 1500 ₽ (пример, Demo).</p>
            <p className="text-[var(--color-foreground)]">Самовывоз из ресторана – тоже вариант. (Demo)</p>
          </div>
          {/* Payment */}
          <div className="flex flex-col items-center text-center p-6 bg-[var(--color-card)] rounded-lg transition hover:shadow-lg">
            <svg className="w-12 h-12 text-[var(--color-olive)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
              <line x1="1" y1="10" x2="23" y2="10" />
              <path d="M7 15h.01" />
              <path d="M11 15h2" />
            </svg>
            <h3 className="text-xl font-semibold text-[var(--color-foreground)] mt-4 mb-2">Оплата</h3>
            <p className="text-[var(--color-foreground)] mb-2">Банковская карта (Visa, MasterCard). (Demo)</p>
            <p className="text-[var(--color-foreground)] mb-2">Наличные курьеру при получении. (Demo)</p>
            <p className="text-[var(--color-foreground)]">Онлайн‑оплата через наш сайт. (Demo)</p>
          </div>
        </div>
      </section>


      <section id="reviews" className="py-16 px-4 bg-[var(--color-background)]">
        <div className="max-w-5xl mx-auto text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-olive)] mb-4">
            Что говорят наши гости?
          </h2>
          <p className="text-lg text-[var(--color-foreground)] max-w-2xl mx-auto">
            Демонстрационные отзывы от наших «клиентов». Не являются реальными.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Review 1 */}
          <div className="bg-[var(--color-card)] rounded-lg p-6 transition hover:shadow-lg">
            <h3 className="text-xl font-semibold text-[var(--color-foreground)] mb-2">Алексей Петров</h3>
            <div className="flex items-center mb-2 text-[var(--color-olive)]">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
            </div>
            <p className="text-[var(--color-foreground)] mb-2">Отличный сервис! Пицца пришла горячей, а вкус — как в Италии.</p>
            <p className="text-sm text-[var(--color-foreground)]">23 марта 2026</p>
          </div>
          {/* Review 2 */}
          <div className="bg-[var(--color-card)] rounded-lg p-6 transition hover:shadow-lg">
            <h3 className="text-xl font-semibold text-[var(--color-foreground)] mb-2">Мария Иванова</h3>
            <div className="flex items-center mb-2 text-[var(--color-olive)]">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
            </div>
            <p className="text-[var(--color-foreground)] mb-2">Всё понравилось: от удобного меню до быстрой доставки.</p>
            <p className="text-sm text-[var(--color-foreground)]">5 апреля 2026</p>
          </div>
          {/* Review 3 */}
          <div className="bg-[var(--color-card)] rounded-lg p-6 transition hover:shadow-lg">
            <h3 className="text-xl font-semibold text-[var(--color-foreground)] mb-2">Иван Смирнов</h3>
            <div className="flex items-center mb-2 text-[var(--color-olive)]">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
            </div>
            <p className="text-[var(--color-foreground)] mb-2">Вкусная пицца, быстрая доставка, обязательно закажу снова.</p>
            <p className="text-sm text-[var(--color-foreground)]">15 мая 2026</p>
          </div>
          {/* Review 4 */}
          <div className="bg-[var(--color-card)] rounded-lg p-6 transition hover:shadow-lg">
            <h3 className="text-xl font-semibold text-[var(--color-foreground)] mb-2">Ольга Смирнова</h3>
            <div className="flex items-center mb-2 text-[var(--color-olive)]">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.782 1.401 8.168L12 18.896l-7.335 3.863 1.401-8.168L.132 9.209l8.2-1.191L12 .587z"/></svg>
            </div>
            <p className="text-[var(--color-foreground)] mb-2">Отличный сервис, вкусные напитки и уютная атмосфера.</p>
            <p className="text-sm text-[var(--color-foreground)]">28 июня 2026</p>
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section id="contacts" className="py-16 px-4 bg-[var(--color-background)]">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-olive)] mb-4">
                Мы всегда на связи
              </h2>
              <p className="text-lg text-[var(--color-foreground)] mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-[var(--color-olive)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 7 7 13 7 13s7-6 7-13c0-3.87-3.13-7-7-7z" />
                </svg>
                <strong>Адрес:</strong> 12345, Демонстрационный проспект, 1 (Demo)
              </p>
              <p className="text-lg text-[var(--color-foreground)] mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-[var(--color-olive)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92V20a2 2 0 01-2.18 2c-9-1-16-8-16-16A2 2 0 015 2h3.09a2 2 0 001.77-1.07L12 2l2.14 4.93a2 2 0 001.77 1.07H19a2 2 0 012 2v3.09a2 2 0 001.07 1.77L22 12z" />
                </svg>
                <strong>Телефон:</strong> <a href="tel:+71234567890" className="text-[var(--color-olive)] hover:underline">+7 (123) 456‑78‑90</a> (Demo)
              </p>
              <p className="text-lg text-[var(--color-foreground)] mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-[var(--color-olive)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 12H8m0 0l4-4m-4 4l4 4" />
                </svg>
                <strong>Email:</strong> <a href="mailto:demo@vkusnyden.ru" className="text-[var(--color-olive)] hover:underline">demo@vkusnyden.ru</a> (Demo)
              </p>
              <p className="text-lg text-[var(--color-foreground)] mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-[var(--color-olive)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 7h8M8 12h8M8 17h8" />
                </svg>
                <strong>График работы:</strong> Пн‑Вс — 10:00‑22:00
              </p>
              <p className="text-lg text-[var(--color-foreground)] mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-[var(--color-olive)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z" />
                  <path d="M12 14c-5.33 0-8 2.67-8 8h16c0-5.33-2.67-8-8-8z" />
                </svg>
                <strong>Соцсети:</strong> <a href="https://t.me/demo" target="_blank" rel="noopener noreferrer" className="text-[var(--color-olive)] hover:underline">Telegram</a>, <a href="https://vk.com/demo" target="_blank" rel="noopener noreferrer" className="text-[var(--color-olive)] hover:underline">VK</a> (Demo)
              </p>
            </div>
            <div className="relative w-full md:w-1/2 h-64 md:h-96 bg-gray-200 flex items-center justify-center rounded-lg">
              <span className="text-gray-500">Карта‑заглушка</span>
            </div>
          </div>
        </div>
      </section>

      <MenuSection />
    </div>
  );
}
