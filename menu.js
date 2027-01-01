// МЕНЮ И ЦЕНЫ. Всё, что касается блюд, меняется только в этом файле.
//
// Как поменять цену: найди блюдо и исправь число после слова price.
// Пиши число без пробелов и без знака тенге: 2290, а не "2 290 ₸".
// id менять не нужно: по нему сайт узнаёт блюдо.

// Ник в Telegram, куда приходят заказы. Пиши без @, например: "golden_crunch".
const SHOP = {
  name: "Golden Crunch",
  telegram: "AbuBakr0ne",
};

// Добавки. group связывает добавку с блюдами, у которых есть extras.
const EXTRAS = {
  cheese: { name: "Сыр", price: 300 },
  hotsauce: { name: "Острый соус", price: 150 },
  meat: { name: "Двойное мясо", price: 800 },
  noonion: { name: "Без лука", price: 0 },
};

const MENU = [
  {
    id: "chicken",
    title: "Курица и бургеры",
    tab: "Курица",
    items: [
      { id: "burger-golden", name: "Бургер Golden Crunch", about: "Хрустящее куриное филе, салат, маринованный огурец, фирменный соус", price: 2290, picture: "burger", photo: "photos/menu-burger-golden.webp", extras: ["cheese", "hotsauce", "meat"] },
      { id: "burger-hot", name: "Острый чикенбургер", about: "Филе в острой панировке, халапеньо, салат, острый соус", price: 2390, picture: "burger", photo: "photos/menu-burger-hot.webp", hot: true, extras: ["cheese", "hotsauce", "meat"] },
      { id: "wings", name: "Куриные ножки, 6 шт.", about: "Куриные голени в хрустящей панировке", price: 1990, picture: "wings", photo: "photos/legs-menu.webp" },
      { id: "strips", name: "Стрипсы, 5 шт.", about: "Полоски куриного филе в хрустящей панировке", price: 1890, picture: "strips", photo: "photos/menu-strips.webp" },
    ],
  },
  {
    id: "combo",
    title: "Комбо-наборы",
    tab: "Комбо",
    items: [
      { id: "combo-big", name: "Большое комбо", about: "Бургер Golden Crunch, стрипсы 5 шт., картофель фри и лимонад", price: 4990, picture: "burger", photo: "photos/menu-combo-big.webp" },
      { id: "combo-medium", name: "Среднее комбо", about: "Бургер Golden Crunch, картофель фри и лимонад", price: 3590, picture: "burger", photo: "photos/menu-combo-medium.webp" },
      { id: "combo-kids", name: "Детское комбо", about: "Стрипсы 3 шт., маленький картофель фри и лимонад", price: 2290, picture: "strips", photo: "photos/menu-combo-kids.webp" },
    ],
  },
  {
    id: "pizza",
    title: "Пицца",
    tab: "Пицца",
    items: [
      { id: "pizza-chicken", name: "Пицца с курицей", about: "Курица, сыр, томатный соус, перец, 30 см", price: 3290, picture: "pizza", photo: "photos/menu-pizza-chicken.webp", extras: ["cheese", "hotsauce"] },
      { id: "pizza-pepperoni", name: "Пепперони", about: "Колбаски пепперони, сыр, томатный соус, 30 см", price: 3190, picture: "pizza", photo: "photos/menu-pizza-pepperoni.webp", extras: ["cheese", "hotsauce"] },
    ],
  },
  {
    id: "shawarma",
    title: "Шаурма",
    tab: "Шаурма",
    items: [
      { id: "shawarma-crispy", name: "Хрустящая с курицей", about: "Лаваш, хрустящая курица, капуста, помидор, лук, чесночный соус", price: 2190, picture: "wrap", photo: "photos/menu-shawarma-crispy.webp", extras: ["cheese", "hotsauce", "meat", "noonion"] },
      { id: "shawarma-hot", name: "Острая с курицей", about: "Лаваш, курица, халапеньо, помидор, лук, острый соус", price: 2290, picture: "wrap", photo: "photos/menu-shawarma-hot.webp", hot: true, extras: ["cheese", "hotsauce", "meat", "noonion"] },
    ],
  },
  {
    id: "snacks",
    title: "Закуски",
    tab: "Закуски",
    items: [
      { id: "fries", name: "Картофель фри", about: "Картофель, соль", price: 890, picture: "fries", photo: "photos/menu-fries.webp" },
      { id: "rings", name: "Луковые кольца", about: "Лук в хрустящей панировке", price: 990, picture: "rings", photo: "photos/menu-rings.webp" },
      { id: "sauce", name: "Соус на выбор", about: "Чесночный, сырный или острый", price: 250, picture: "sauce", photo: "photos/menu-sauce.webp", choices: ["Чесночный", "Сырный", "Острый"] },
    ],
  },
  {
    id: "drinks",
    title: "Напитки",
    tab: "Напитки",
    items: [
      { id: "lemonade", name: "Лимонад", about: "Лимон, мята, газированная вода, сахар", price: 790, picture: "lemonade", photo: "photos/menu-lemonade.webp" },
      { id: "ayran", name: "Айран", about: "Кисломолочный напиток, соль", price: 490, picture: "ayran", photo: "photos/menu-ayran.webp" },
      { id: "tea", name: "Чай", about: "Чёрный чай, лимон по желанию", price: 390, picture: "tea", photo: "photos/menu-tea.webp" },
    ],
  },
];

// Блок «Советуем попробовать» в начале всего меню: сюда пишутся id блюд.
const RECOMMENDED = ["burger-golden", "combo-medium", "shawarma-crispy", "wings"];
