
import { Product, SchemaTable, Seller, Review } from './types';

export const TRANSLATIONS = {
  ru: {
    appTitle: 'СтройЭкспресс',
    searchPlaceholder: 'Начните вводить название товара или бренда...',
    categories: 'Категории',
    wholesale: 'Оптом',
    retail: 'Розница',
    addToCart: 'В корзину',
    loaderService: 'Услуги грузчика',
    checkout: 'Оформить заказ',
    total: 'Итого',
    grandTotal: 'Общая сумма',
    minQty: 'Мин. кол-во:',
    soldMonthly: 'продано за месяц',
    leftInStock: 'в наличии',
    verifiedPurchase: 'Проверенный отзыв',
    pros: 'Плюсы',
    cons: 'Минусы',
    comment: 'Комментарий',
    allSpecs: 'Характеристики',
    reviews: 'Отзывы',
    appMode: 'Приложение',
    schemaMode: 'Архитектор',
    partnerProgram: 'Партнерка',
    referralText: 'Приглашайте друзей и получайте 1% от их заказов.',
    copyCode: 'Копировать код',
    yourOrder: 'Ваша корзина',
    emptyCart: 'В корзине пока пусто',
    lowStock: 'Мало на складе',
    buyRetail: 'Купить в розницу',
    orderWholesale: 'Заказать оптом',
    details: 'Подробнее',
    bestQuality: 'Лучшее качество',
    history: 'История заказов',
    favorites: 'Избранное',
    settings: 'Настройки',
    logout: 'Выйти',
    askSeller: 'Написать продавцу',
    chatWithSeller: 'Чат с продавцом',
    techSupport: 'Техподдержка',
    supportOnline: 'Онлайн 24/7',
    home: 'Главная',
    materials: 'Материалы',
    tools: 'Инструменты',
    electrical: 'Электрика',
    finishing: 'Отделка',
    plumbing: 'Сантехника',
    wholesaleLots: 'Оптовых партий',
    remainder: 'Остаток',
    fillToNextLot: 'Дополнить до партии',
    nextLotIn: 'До след. партии:',
    unitsShort: 'шт',
    otherSellers: 'Другие предложения',
    sellerInfo: 'О продавце',
    deliveryTime: 'Срок доставки',
    location: 'Местоположение',
    productReviews: 'Отзывы о товаре',
    sellerReviews: 'Отзывы о магазине',
    noResults: 'По вашему запросу вариантов не найдено.',
    popularRequests: 'Популярно сейчас',
    variantsFound: 'найдено вариантов',
    messages: 'Сообщения',
    sellerAnswer: 'Ответ продавца',
    writeMessage: 'Напишите сообщение...',
    noMessages: 'У вас пока нет активных диалогов.',
    postResponse: 'Опубликовать ответ',
    writeResponsePlaceholder: 'Ваш ответ как продавца...',
    deliveryAddress: 'Адрес доставки',
    addAddress: 'Добавить адрес',
    editProfile: 'Редактировать профиль',
    userName: 'Ваше имя',
    userPhone: 'Номер телефона',
    saveChanges: 'Сохранить изменения',
    remove: 'Удалить',
    itemsCount: 'товаров',
    continueShopping: 'Продолжить покупки',
    paymentMethod: 'Способ оплаты'
  },
  uz: {
    appTitle: 'StroyExpress',
    searchPlaceholder: 'Mahsulot yoki brend nomini kiriting...',
    categories: 'Kategoriyalar',
    wholesale: 'Ulgurji',
    retail: 'Chakana',
    addToCart: 'Savatga',
    loaderService: 'Yuk tashuvchi xizmati',
    checkout: 'Buyurtma berish',
    total: 'Jami',
    grandTotal: 'Umumiy summa',
    minQty: 'Min. miqdor:',
    soldMonthly: 'oyiga sotilgan',
    leftInStock: 'mavjud',
    verifiedPurchase: 'Tasdiqlangan sharh',
    pros: 'Afzalliklari',
    cons: 'Kamchiliklari',
    comment: 'Izoh',
    allSpecs: 'Xususiyatlari',
    reviews: 'Sharhlar',
    appMode: 'Ilova',
    schemaMode: 'Arxitektor',
    partnerProgram: 'Hamkorlik',
    referralText: 'Do\'stlarni taklif qiling va 1% balansingizga oling.',
    copyCode: 'Kodni nushalash',
    yourOrder: 'Sizning savatingiz',
    emptyCart: 'Savat bo\'sh',
    lowStock: 'Omborda kam',
    buyRetail: 'Chakana sotib olish',
    orderWholesale: 'Ulgurji buyurtma',
    details: 'Batafsil',
    bestQuality: 'Eng yaxshi sifat',
    history: 'Buyurtmalar tarixi',
    favorites: 'Saralanganlar',
    settings: 'Sozlamalar',
    logout: 'Chiqish',
    askSeller: 'Sotuvchiga yozish',
    chatWithSeller: 'Sotuvchi bilan chat',
    techSupport: 'Texnik yordam',
    supportOnline: 'Onlayn 24/7',
    home: 'Asosiy',
    materials: 'Materiallar',
    tools: 'Asboblar',
    electrical: 'Elektr',
    finishing: 'Pardozlash',
    plumbing: 'Santexnika',
    wholesaleLots: 'Ulgurji partiyalar',
    remainder: 'Qoldiq',
    fillToNextLot: 'Partiyagacha to\'ldirish',
    nextLotIn: 'Keyingi partiyaga:',
    unitsShort: 'dona',
    otherSellers: 'Boshqa takliflar',
    sellerInfo: 'Sotuvchi haqida',
    deliveryTime: 'Yetkazish vaqti',
    location: 'Manzil',
    productReviews: 'Mahsulot sharhlari',
    sellerReviews: 'Do\'kon sharhlari',
    noResults: 'So\'rovingiz bo\'yicha variantlar topilmadi.',
    popularRequests: 'Ommabop so\'rovlar',
    variantsFound: 'variant topildi',
    messages: 'Xabarlar',
    sellerAnswer: 'Sotuvchi javobi',
    writeMessage: 'Xabar yozing...',
    noMessages: 'Sizda hali faol muloqotlar yo\'q.',
    postResponse: 'Javobni chop etish',
    writeResponsePlaceholder: 'Sotuvchi sifatida javobingiz...',
    deliveryAddress: 'Yetkazib berish manzili',
    addAddress: 'Manzil qo\'shish',
    editProfile: 'Profilni tahrirlash',
    userName: 'Ismingiz',
    userPhone: 'Telefon raqamingiz',
    saveChanges: 'O\'zgarishlarni saqlash',
    remove: 'O\'chirish',
    itemsCount: 'mahsulotlar',
    continueShopping: 'Xaridni davom ettirish',
    paymentMethod: 'To\'lov turi'
  }
};

export const MOCK_SELLERS: Seller[] = [
  { id: 's1', name: 'StroyMarket №1', logo: 'https://images.unsplash.com/photo-1590608897129-79da98d15969?auto=format&fit=crop&q=80&w=100', rating: 4.9, totalReviews: 1250, isVerified: true, joinedDate: '2021-05-12', deliveryTime: { ru: '2-4 часа', uz: '2-4 soat' }, location: { ru: 'Ташкент, Яшнабад', uz: 'Toshkent, Yashnobod' } },
  { id: 's2', name: 'Artel Build Store', logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=100', rating: 4.7, totalReviews: 840, isVerified: true, joinedDate: '2022-01-15', deliveryTime: { ru: 'В течение дня', uz: 'Kun damomida' }, location: { ru: 'Ташкент, Чиланзар', uz: 'Toshkent, Chilonzor' } },
  { id: 's3', name: 'Elite Construction', logo: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=100', rating: 4.5, totalReviews: 210, isVerified: false, joinedDate: '2023-08-20', deliveryTime: { ru: '1-2 дня', uz: '1-2 kun' }, location: { ru: 'Самарканд', uz: 'Samarqand' } },
  { id: 's4', name: 'Santeh-Lux Uzbekistan', logo: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=100', rating: 4.8, totalReviews: 450, isVerified: true, joinedDate: '2022-11-05', deliveryTime: { ru: '3-5 часов', uz: '3-5 soat' }, location: { ru: 'Ташкент, Мирзо-Улугбек', uz: 'Toshkent, Mirzo-Ulug\'бек' } },
  { id: 's5', name: 'ElectroWorld Central', logo: 'https://images.unsplash.com/photo-1558444455-57028e847675?auto=format&fit=crop&q=80&w=100', rating: 4.6, totalReviews: 670, isVerified: true, joinedDate: '2020-03-25', deliveryTime: { ru: '1-3 часа', uz: '1-3 soat' }, location: { ru: 'Ташкент, Юнусабад', uz: 'Toshkent, Yunusobod' } }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    userId: 'u1',
    userName: 'Алишер К.',
    rating: 5,
    date: '12.03.2024',
    isVerified: true,
    pros: 'Отличное качество, быстрая доставка',
    cons: 'Нет',
    comment: 'Заказывал гипсокартон Knauf, привезли вовремя, все целое.',
    type: 'product',
    targetId: 'knauf-gipsum-9.5',
    sellerResponse: {
      text: 'Спасибо за отзыв! Рады, что вам все понравилось. Ждем вас снова!',
      date: '13.03.2024'
    }
  },
  {
    id: 'r2',
    userId: 'u2',
    userName: 'Dilshod R.',
    rating: 4,
    date: '10.03.2024',
    isVerified: true,
    pros: 'Цена ниже чем на рынке',
    cons: 'Долго искали адрес',
    comment: 'Sement sifatli ekan, lekin yetkazib berishda ozgina qiynaldik.',
    type: 'product',
    targetId: 'cement-m450-50kg',
    sellerResponse: {
      text: 'Учтем ваше замечание по логистике. Спасибо за покупку!',
      date: '11.03.2024'
    }
  }
];

const generateProducts = (): Product[] => {
  const p: Product[] = [];
  const sellers = MOCK_SELLERS.map(s => s.id);

  const productTemplates = {
    materials: [
      { brand: 'Knauf', type: 'Гипсокартон', model: 'ГСП-А / 2500х1200х9.5мм / Стандарт', slug: 'knauf-gipsum-9.5', img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400', basePrice: 68000 },
      { brand: 'Euro Cement', type: 'Цемент', model: 'М450-Д20 / Экстра Про / 50кг', slug: 'cement-m450-50kg', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400', basePrice: 48500 },
      { brand: 'Steel-UZ', type: 'Арматура', model: 'А500С / 12мм / Сталь-3 / 12м', slug: 'armatura-12mm', img: 'https://images.unsplash.com/photo-1563906267088-b029e7101114?auto=format&fit=crop&q=80&w=400', basePrice: 94000 },
      { brand: 'TermoPol', type: 'Пеноплекс', model: '35 / 1200х600х50мм / Теплоизоляция', slug: 'penoplex-50mm', img: 'https://images.unsplash.com/photo-1590060153000-880949d8d641?auto=format&fit=crop&q=80&w=400', basePrice: 34500 }
    ],
    tools: [
      { brand: 'Makita', type: 'Перфоратор', model: 'HR2470 / 800Вт / SDS-Plus / 2.7Дж', slug: 'makita-hr2470', img: 'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?auto=format&fit=crop&q=80&w=400', basePrice: 1950000 },
      { brand: 'Bosch', type: 'Шуруповерт', model: 'GSR 18V-50 / Brushless / 18V / 2.0Ah', slug: 'bosch-gsr18v', img: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400', basePrice: 1450000 },
      { brand: 'DeWalt', type: 'УШМ (Болгарка)', model: 'DWE4151 / 900Вт / 125мм / Компакт', slug: 'dewalt-dwe4151', img: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=400', basePrice: 1380000 }
    ],
    plumbing: [
      { brand: 'Grohe', type: 'Смеситель для раковины', model: 'Eurosmart 33265002 / Chrome / SilkMove', slug: 'grohe-eurosmart-faucet', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400', basePrice: 1650000 },
      { brand: 'Ariston', type: 'Водонагреватель', model: 'PRO1 ECO 80 V / 1.8K / Термостат', slug: 'ariston-pro1-80v', img: 'https://images.unsplash.com/photo-1620629761711-769ff9993cf2?auto=format&fit=crop&q=80&w=400', basePrice: 2650000 },
      { brand: 'Vitra', type: 'Унитаз-компакт', model: 'Zeta / С микролифтом / Горизонтальный', slug: 'vitra-zeta-toilet', img: 'https://images.unsplash.com/photo-1585624484081-7d373f2ec412?auto=format&fit=crop&q=80&w=400', basePrice: 1350000 },
      { brand: 'Geberit', type: 'Инсталляция', model: 'Duofix Delta / 4в1 / С кнопкой', slug: 'geberit-duofix-4in1', img: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=400', basePrice: 3200000 },
      { brand: 'Laufen', type: 'Раковина', model: 'Pro S / 60см / Подвесная / Керамика', slug: 'laufen-pro-s-sink', img: 'https://images.unsplash.com/photo-1610450949065-1f2841536c07?auto=format&fit=crop&q=80&w=400', basePrice: 850000 }
    ],
    electrical: [
      { brand: 'ABB', type: 'Автомат', model: 'S201 C16 / 1-полюсный / 6кА / Pro-M', slug: 'abb-s201-c16', img: 'https://images.unsplash.com/photo-1618341604724-5d9c792f462f?auto=format&fit=crop&q=80&w=400', basePrice: 52000 },
      { brand: 'Schneider', type: 'Розетка', model: 'AtlasDesign / С заземлением / Белый', slug: 'schneider-atlas-socket', img: 'https://images.unsplash.com/photo-1595185953535-710816999144?auto=format&fit=crop&q=80&w=400', basePrice: 32000 },
      { brand: 'Legrand', type: 'Выключатель', model: 'Valena Life / 2-клавишный / Слоновая кость', slug: 'legrand-valena-switch', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400', basePrice: 45000 }
    ],
    finishing: [
      { brand: 'Tikkurila', type: 'Краска', model: 'Euro Power 7 / Матовая / 9л / База А', slug: 'tikkurila-euro7-9l', img: 'https://images.unsplash.com/photo-1562591176-329309991181?auto=format&fit=crop&q=80&w=400', basePrice: 1250000 },
      { brand: 'Knauf', type: 'Штукатурка', model: 'Rotband / Гипсовая / Универсал / 30кг', slug: 'knauf-rotband-30kg', img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400', basePrice: 68000 }
    ]
  };

  let globalId = 1;

  Object.entries(productTemplates).forEach(([category, templates]) => {
    templates.forEach(t => {
      const numSellers = 4 + Math.floor(Math.random() * 2);
      const shuffledSellers = [...sellers].sort(() => 0.5 - Math.random());

      for (let i = 0; i < numSellers; i++) {
        const sellerId = shuffledSellers[i];
        const priceVariance = 0.9 + (Math.random() * 0.2);
        const retailPrice = Math.round(t.basePrice * priceVariance);

        p.push({
          id: `p-${globalId++}`,
          slug: t.slug,
          name: {
            ru: `${t.brand} ${t.type} / ${t.model}`,
            uz: `${t.brand} ${t.type} / ${t.model}`
          },
          category: category,
          description: { 
            ru: `Профессиональное решение от ${t.brand}. Данная модель ${t.type} отличается высокой надежностью и соответствует стандартам ГОСТ.`, 
            uz: `${t.brand}dan professional yechim. Ushbu ${t.type} modeli yuqori ishonchliligi bilan ajralib turadi va GOST standartlariga javob beradi.` 
          },
          image: t.img,
          priceRetail: retailPrice,
          priceWholesale: Math.round(retailPrice * 0.82),
          wholesaleMinQty: category === 'materials' ? 100 : 10,
          sellerId: sellerId,
          rating: 4.2 + (Math.random() * 0.8),
          totalReviews: 50 + Math.floor(Math.random() * 500),
          soldLastMonth: 20 + Math.floor(Math.random() * 1000),
          stock: 100 + Math.floor(Math.random() * 5000),
          attributes: [
            { key: 'brand', label: { ru: 'Бренд', uz: 'Brend' }, value: t.brand, isPrimary: true },
            { key: 'origin', label: { ru: 'Страна', uz: 'Davlat' }, value: 'Premium Quality', isPrimary: true }
          ]
        });
      }
    });
  });

  for (let i = 0; i < 30; i++) {
    const cats = Object.keys(productTemplates);
    const cat = cats[Math.floor(Math.random() * cats.length)];
    const brand = ['Makita', 'Artel', 'Knauf', 'Dewalt', 'Grohe', 'Bosch'][Math.floor(Math.random() * 6)];
    const price = 50000 + Math.floor(Math.random() * 2000000);
    p.push({
      id: `bulk-${i}`,
      slug: `unique-${i}`,
      name: { 
        ru: `${brand} Special Series ${i+200} / Limited Edition`, 
        uz: `${brand} Special Series ${i+200} / Limited Edition` 
      },
      category: cat,
      description: { ru: 'Дополнительные материалы высокого качества.', uz: 'Yuqori sifatli qo\'shimcha materiallar.' },
      image: `https://picsum.photos/seed/stroy${i}/400/400`,
      priceRetail: price,
      priceWholesale: Math.round(price * 0.8),
      wholesaleMinQty: 20,
      sellerId: sellers[Math.floor(Math.random() * sellers.length)],
      rating: 4.0 + (Math.random() * 1.0),
      totalReviews: Math.floor(Math.random() * 100),
      soldLastMonth: Math.floor(Math.random() * 200),
      stock: 500,
      attributes: [{ key: 'series', label: { ru: 'Серия', uz: 'Seriya' }, value: `S-${i}`, isPrimary: true }]
    });
  }

  return p;
};

export const MOCK_PRODUCTS: Product[] = generateProducts();

export const DB_SCHEMA: SchemaTable[] = [
  {
    name: 'Sellers',
    description: 'Vendor registry',
    columns: [
      { name: 'id', type: 'UUID', key: 'PK', description: 'Primary Key' },
      { name: 'name', type: 'String', description: 'Business Name' },
      { name: 'rating', type: 'Float', description: 'Avg Rating' },
      { name: 'is_verified', type: 'Boolean', description: 'Security Check Passed' }
    ]
  },
  {
    name: 'Products',
    description: 'Catalog items with global slug for grouping',
    columns: [
      { name: 'id', type: 'UUID', key: 'PK', description: 'Product ID' },
      { name: 'slug', type: 'String', description: 'Universal Item Identifier' },
      { name: 'category', type: 'String', description: 'Item Category' }
    ]
  }
];
