export interface Category {
  id: string;
  name: string;
}

export type PriceConfidence = 'confirmed' | 'estimated';

export interface ProductVariant {
  id: string;
  label: string;
  price: number; // in RUB
  priceConfidence: PriceConfidence;
  note?: string;
}

export type ProductKind = 'regular' | 'pizza' | 'combo';

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  kind: ProductKind;
  description?: string;
  weight?: string; // e.g., "200 г"
  image?: string; // local image path
  variants: ProductVariant[];
}

export const categories: Category[] = [
  { id: 'pizza', name: 'Пицца' },
  { id: 'khachapuri', name: 'Хачапури' },
  { id: 'ossetian-pies', name: 'Осетинские пироги' },
  { id: 'potato-snacks', name: 'Картофель и закуски' },
  { id: 'wings-nuggets-strips', name: 'Крылья, наггетсы и стрипсы' },
  { id: 'shrimp', name: 'Креветки в кляре' },
  { id: 'sandwiches-burgers', name: 'Сэндвичи и бургеры' },
  { id: 'rolls', name: 'Роллы' },
  { id: 'sauces', name: 'Соусы' },
  { id: 'combo', name: 'Комбо' },
];

export const products: Product[] = [
  // Пицца
  {
    id: 'pizza-4-cheese',
    categoryId: 'pizza',
    name: '4 сыра',
    kind: 'pizza',
    image: '/images/products/pizza-4-cheese.jpg',
    variants: [
      { id: 'main', label: 'Основной размер', price: 600, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-pepperoni',
    categoryId: 'pizza',
    name: 'Пепперони',
    kind: 'pizza',
    image: '/images/products/pizza-pepperoni.jpg',
    variants: [
      { id: 'main', label: 'Основной размер', price: 700, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-pepperoni-light',
    categoryId: 'pizza',
    name: 'Пепперони Лайт',
    kind: 'pizza',
    image: '/images/products/pizza-pepperoni-light.jpg',
    variants: [
      { id: 'main', label: 'Основной размер', price: 700, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-ham-mushrooms',
    categoryId: 'pizza',
    name: 'Ветчина-грибы',
    kind: 'pizza',
    image: '/images/products/pizza-ham-mushrooms.jpg',
    variants: [
      { id: 'main', label: 'Основной размер', price: 700, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-chicken-bbq',
    categoryId: 'pizza',
    name: 'Цыплёнок барбекю',
    image: '/images/products/pizza-chicken-bbq.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 700, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-seafood',
    categoryId: 'pizza',
    name: 'С морепродуктами',
    image: '/images/products/pizza-seafood.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 800, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-cheeseburger',
    categoryId: 'pizza',
    name: 'Чизбургер',
    image: '/images/products/pizza-cheeseburger.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 800, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-margherita',
    categoryId: 'pizza',
    name: 'Маргарита',
    image: '/images/products/pizza-margherita.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 600, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-spicy',
    categoryId: 'pizza',
    name: 'Острая',
    image: '/images/products/pizza-spicy.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 700, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-assorted',
    categoryId: 'pizza',
    name: 'Ассорти',
    image: '/images/products/pizza-assorted.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 700, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-caesar',
    categoryId: 'pizza',
    name: 'Цезарь',
    kind: 'pizza',
    image: '/images/products/pizza-caesar.jpg',
    variants: [
      { id: 'main', label: 'Основной размер', price: 700, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-pineapple',
    categoryId: 'pizza',
    name: 'С ананасами',
    image: '/images/products/pizza-pineapple.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 700, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-salami',
    categoryId: 'pizza',
    name: 'Салями',
    image: '/images/products/pizza-salami.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 700, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-don-bacon',
    categoryId: 'pizza',
    name: 'Дон-Бекон',
    image: '/images/products/pizza-don-bacon.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 750, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-julienne',
    categoryId: 'pizza',
    name: 'Жульен',
    image: '/images/products/pizza-julienne.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 750, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-carbonara',
    categoryId: 'pizza',
    name: 'Карбонара',
    image: '/images/products/pizza-carbonara.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 750, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-4-seasons',
    categoryId: 'pizza',
    name: '4 сезона',
    image: '/images/products/pizza-4-seasons.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 850, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-sicily',
    categoryId: 'pizza',
    name: 'Сицилия',
    image: '/images/products/pizza-sicily.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 800, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-georgian',
    categoryId: 'pizza',
    name: 'Грузинская',
    kind: 'pizza',
    image: '/images/products/pizza-georgian.jpg',
    variants: [
      { id: 'main', label: 'Основной размер', price: 800, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-felicita',
    categoryId: 'pizza',
    name: 'Феличита',
    kind: 'pizza',
    image: '/images/products/pizza-felicita.jpg',
    variants: [
      { id: 'main', label: 'Основной размер', price: 800, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-italian-salciccia',
    categoryId: 'pizza',
    name: 'Итальянский сальчичони',
    image: '/images/products/pizza-italian-salciccia.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 800, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-meat-smoke',
    categoryId: 'pizza',
    name: 'Мясная с дымком',
    image: '/images/products/pizza-meat-smoke.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 750, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-cheese-chicken',
    categoryId: 'pizza',
    name: 'Сырная курочка',
    image: '/images/products/pizza-cheese-chicken.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 750, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },
  {
    id: 'pizza-chicken-bacon',
    categoryId: 'pizza',
    name: 'Курица-бекон',
    image: '/images/products/pizza-chicken-bacon.jpg',
    kind: 'pizza',
    variants: [
      { id: 'main', label: 'Основной размер', price: 800, priceConfidence: 'confirmed' },
      { id: '28', label: '28 см', price: 550, priceConfidence: 'estimated', note: 'Цена предварительная' },
    ],
  },

  // Хачапури
  {
    id: 'khachapuri-adjarian',
    categoryId: 'khachapuri',
    name: 'По-аджарски',
    image: '/images/products/khachapuri-adjarian.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 600, priceConfidence: 'confirmed' }],
  },

  // Осетинские пироги
  {
    id: 'ossetian-pie-potato',
    categoryId: 'ossetian-pies',
    name: 'С картофелем',
    image: '/images/products/ossetian-pie-potato.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 650, priceConfidence: 'confirmed' }],
  },
  {
    id: 'ossetian-pie-herbs',
    categoryId: 'ossetian-pies',
    name: 'С зеленью',
    kind: 'regular',
    image: '/images/products/ossetian-pie-herbs.jpg',
    variants: [{ id: 'standard', label: '', price: 650, priceConfidence: 'confirmed' }],
  },
  {
    id: 'ossetian-pie-cheese',
    categoryId: 'ossetian-pies',
    name: 'С сыром',
    kind: 'regular',
    image: '/images/products/ossetian-pie-cheese.jpg',
    variants: [{ id: 'standard', label: '', price: 650, priceConfidence: 'confirmed' }],
  },

  // Картофель и закуски
  {
    id: 'fries',
    categoryId: 'potato-snacks',
    name: 'Картофель фри',
    image: '/images/products/fries.jpg',
    kind: 'regular',
    weight: '200 г',
    variants: [{ id: 'standard', label: '', price: 400, priceConfidence: 'confirmed' }],
  },
  {
    id: 'country-potato',
    categoryId: 'potato-snacks',
    name: 'Картофель по-деревенски',
    image: '/images/products/country-potato.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 400, priceConfidence: 'confirmed' }],
  },
  {
    id: 'royal-fries',
    categoryId: 'potato-snacks',
    name: 'Роял фри',
    kind: 'regular',
    image: '/images/products/royal-fries.jpg',
    variants: [{ id: 'standard', label: '', price: 450, priceConfidence: 'confirmed' }],
  },

  // Крылья, наггетсы и стрипсы
  {
    id: 'wings-kfc',
    categoryId: 'wings-nuggets-strips',
    name: 'Крылья КФС',
    image: '/images/products/wings-kfc.jpg',
    kind: 'regular',
    variants: [
      { id: '6', label: '6 шт.', price: 400, priceConfidence: 'confirmed' },
      { id: '9', label: '9 шт.', price: 500, priceConfidence: 'confirmed' },
    ],
  },
  {
    id: 'nuggets',
    categoryId: 'wings-nuggets-strips',
    name: 'Наггетсы',
    image: '/images/products/nuggets.jpg',
    kind: 'regular',
    variants: [{ id: '8', label: '8 шт.', price: 400, priceConfidence: 'confirmed' }],
  },
  {
    id: 'strips',
    categoryId: 'wings-nuggets-strips',
    name: 'Стрипсы',
    image: '/images/products/strips.jpg',
    kind: 'regular',
    variants: [
      { id: '6', label: '6 шт.', price: 400, priceConfidence: 'confirmed' },
      { id: '9', label: '9 шт.', price: 500, priceConfidence: 'confirmed' },
    ],
  },

  // Креветки в кляре
  {
    id: 'shrimp-battered',
    categoryId: 'shrimp',
    name: 'Креветки в кляре',
    image: '/images/products/shrimp-battered.jpg',
    kind: 'regular',
    variants: [
      { id: '3', label: '3 шт.', price: 350, priceConfidence: 'confirmed' },
      { id: '6', label: '6 шт.', price: 550, priceConfidence: 'confirmed' },
      { id: '9', label: '9 шт.', price: 700, priceConfidence: 'confirmed' },
    ],
  },

  // Сэндвичи и бургеры
  {
    id: 'sandwich',
    categoryId: 'sandwiches-burgers',
    name: 'Сэндвич',
    image: '/images/products/sandwich.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 350, priceConfidence: 'confirmed' }],
  },
  {
    id: 'sandwich-cheese-ham',
    categoryId: 'sandwiches-burgers',
    name: 'Сэндвич с сыром и ветчиной',
    image: '/images/products/sandwich-cheese-ham.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 350, priceConfidence: 'confirmed' }],
  },
  {
    id: 'burger-chicken',
    categoryId: 'sandwiches-burgers',
    name: 'Бургер с куриной котлетой',
    image: '/images/products/burger-chicken.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 400, priceConfidence: 'confirmed' }],
  },
  {
    id: 'burger-egg-bacon',
    categoryId: 'sandwiches-burgers',
    name: 'Бургер с яйцом и беконом',
    image: '/images/products/burger-egg-bacon.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 500, priceConfidence: 'confirmed' }],
  },
  {
    id: 'burger-fish',
    categoryId: 'sandwiches-burgers',
    name: 'Бургер Филе-О-Фиш',
    kind: 'regular',
    image: '/images/products/burger-fish.jpg',
    variants: [{ id: 'standard', label: '', price: 350, priceConfidence: 'confirmed' }],
  },
  {
    id: 'burger-spicy',
    categoryId: 'sandwiches-burgers',
    name: 'Бургер острый',
    image: '/images/products/burger-spicy.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 400, priceConfidence: 'confirmed' }],
  },
  {
    id: 'burger-pork-beef',
    categoryId: 'sandwiches-burgers',
    name: 'Бургер со свино-говяжьей котлетой',
    image: '/images/products/beef pork burger.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 450, priceConfidence: 'confirmed' }],
  },

  // Роллы
  {
    id: 'roll-caesar',
    categoryId: 'rolls',
    name: 'Цезарь ролл',
    image: '/images/products/caesar wrap roll.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 350, priceConfidence: 'confirmed' }],
  },
  {
    id: 'roll-boxmaster',
    categoryId: 'rolls',
    name: 'БоксМастер',
    kind: 'regular',
    image: '/images/products/roll-boxmaster.jpg',
    variants: [{ id: 'standard', label: '', price: 400, priceConfidence: 'confirmed' }],
  },
  {
    id: 'roll-ai-twister-cheese',
    categoryId: 'rolls',
    name: 'Ай-Твистер Чиз',
    kind: 'regular',
    image: '/images/products/roll-ai-twister-cheese.jpg',
    variants: [{ id: 'standard', label: '', price: 250, priceConfidence: 'confirmed' }],
  },
  {
    id: 'roll-caesar-tempura-shrimp',
    categoryId: 'rolls',
    name: 'Цезарь ролл с темпурной креветкой',
    kind: 'regular',
    image: '/images/products/roll-caesar-tempura-shrimp.jpg',
    variants: [{ id: 'standard', label: '', price: 400, priceConfidence: 'confirmed' }],
  },

  // Соусы
  {
    id: 'sauce-cheese',
    categoryId: 'sauces',
    name: 'Сырный',
    image: '/images/products/sauce-cheese.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 50, priceConfidence: 'confirmed' }],
  },
  {
    id: 'sauce-bbq',
    categoryId: 'sauces',
    name: 'Барбекю',
    image: '/images/products/sauce-bbq.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 50, priceConfidence: 'confirmed' }],
  },
  {
    id: 'sauce-ketchup',
    categoryId: 'sauces',
    name: 'Кетчуп',
    image: '/images/products/sauce-ketchup.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 50, priceConfidence: 'confirmed' }],
  },
  {
    id: 'sauce-white',
    categoryId: 'sauces',
    name: 'Белый',
    image: '/images/products/sauce-white.jpg',
    kind: 'regular',
    variants: [{ id: 'standard', label: '', price: 50, priceConfidence: 'confirmed' }],
  },
  {
    id: 'sauce-sweet-sour',
    categoryId: 'sauces',
    name: 'Кисло-сладкий',
    kind: 'regular',
    image: '/images/products/sauce-sweet-sour.jpg',
    variants: [{ id: 'standard', label: '', price: 50, priceConfidence: 'confirmed' }],
  },

  // Комбо
  {
    id: 'combo-tasty',
    categoryId: 'combo',
    name: 'Вкусное комбо',
    image: '/images/products/combo-tasty.jpg',
    kind: 'combo',
    variants: [{ id: 'standard', label: '', price: 2100, priceConfidence: 'confirmed' }],
  },
  {
    id: 'combo-pizza-fries',
    categoryId: 'combo',
    name: 'Пицца + фри',
    kind: 'combo',
    image: '/images/products/combo-pizza-fries.jpg',
    variants: [{ id: 'standard', label: '', price: 1500, priceConfidence: 'confirmed' }],
  },
  {
    id: 'combo-3-pizzas-2000',
    categoryId: 'combo',
    name: 'Комбо из 3-х пицц',
    image: '/images/products/combo-3-pizzas-2000.jpg',
    kind: 'combo',
    variants: [{ id: 'standard', label: '', price: 2000, priceConfidence: 'confirmed' }],
  },
  {
    id: 'combo-don-bacon',
    categoryId: 'combo',
    name: 'Комбо Дон-Бекон',
    image: '/images/products/combo-don-bacon.jpg',
    kind: 'combo',
    variants: [{ id: 'standard', label: '', price: 1950, priceConfidence: 'confirmed' }],
  },
  {
    id: 'combo-kids',
    categoryId: 'combo',
    name: 'Детское комбо',
    kind: 'combo',
    image: '/images/products/combo-kids.jpg',
    variants: [{ id: 'standard', label: '', price: 1400, priceConfidence: 'confirmed' }],
  },
  {
    id: 'combo-for-two',
    categoryId: 'combo',
    name: 'Комбо для двоих',
    kind: 'combo',
    image: '/images/products/combo-for-two.jpg',
    variants: [{ id: 'standard', label: '', price: 1050, priceConfidence: 'confirmed' }],
  },
  {
    id: 'combo-3-pizzas-1750',
    categoryId: 'combo',
    name: 'Комбо 3 пиццы',
    kind: 'combo',
    image: '/images/products/combo-3-pizzas-1750.jpg',
    variants: [{ id: 'standard', label: '', price: 1750, priceConfidence: 'confirmed' }],
  },
  {
    id: 'combo-for-four',
    categoryId: 'combo',
    name: 'Комбо на четверых',
    kind: 'combo',
    image: '/images/products/combo-for-four.jpg',
    variants: [{ id: 'standard', label: '', price: 1900, priceConfidence: 'confirmed' }],
  },
  {
    id: 'combo-sytny',
    categoryId: 'combo',
    name: 'Комбо-набор «Сытный»',
    kind: 'combo',
    image: '/images/products/combo-sytny.jpg',
    variants: [{ id: 'standard', label: '', price: 2100, priceConfidence: 'confirmed' }],
  },
];
