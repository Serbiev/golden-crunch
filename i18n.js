// ПЕРЕВОДЫ. Слева русская надпись, справа: [английский, арабский].
// Если меняешь название или состав блюда в menu.js, поправь ту же строку и здесь.
// Цены тут не пишутся: они только в menu.js. Текст заказа в Telegram всегда на русском.

const WORDS = {
  // Шапка, первый экран, контакты, подвал
  "Golden Crunch: хрустящая курица, бургеры и шаурма в Алматы": ["Golden Crunch: crispy chicken, burgers and shawarma in Almaty", "Golden Crunch: دجاج مقرمش وبرغر وشاورما في ألماتي"],
  "Главное меню": ["Main menu", "القائمة الرئيسية"],
  "Меню": ["Menu", "المنيو"],
  "Контакты": ["Contacts", "اتصل بنا"],
  "Корзина": ["Cart", "السلة"],
  "Язык": ["Language", "اللغة"],
  "Куриный бургер с летящей хрустящей крошкой": ["Chicken burger with flying crispy crumbs", "برغر دجاج مع فتات مقرمش متطاير"],
  "Хрустящая курица, бургеры и шаурма в Алматы": ["Crispy chicken, burgers and shawarma in Almaty", "دجاج مقرمش وبرغر وشاورما في ألماتي"],
  "Собрать заказ": ["Start your order", "اطلب الآن"],
  "Часы работы": ["Opening hours", "ساعات العمل"],
  "Учебный адрес": ["Sample address", "عنوان تعليمي"],
  "ул. Примерная, 1": ["1 Primernaya St.", "شارع بريميرنايا، 1"],
  "Алматы, ул. Примерная, 1": ["1 Primernaya St., Almaty", "ألماتي، شارع بريميرنايا، 1"],
  "Каждый день, 10:00–23:00": ["Every day, 10:00–23:00", "كل يوم، 10:00–23:00"],
  "Открыть карту Алматы": ["Open the Almaty map", "افتح خريطة ألماتي"],
  "Учебный проект.": ["Student project.", "مشروع تعليمي."],
  "Заведение, адрес, меню и цены выдуманы.": ["The shop, address, menu and prices are fictional.", "المطعم والعنوان والمنيو والأسعار خيالية."],
  "Фото бургера:": ["Burger photo:", "صورة البرغر:"],
  ", для личного использования.": [", for personal use.", "، للاستخدام الشخصي."],

  // Разделы меню
  "Разделы меню": ["Menu sections", "أقسام المنيو"],
  "Всё меню": ["Full menu", "كل المنيو"],
  "Советуем попробовать": ["We recommend", "ننصح بتجربتها"],
  "Курица и бургеры": ["Chicken and burgers", "الدجاج والبرغر"],
  "Курица": ["Chicken", "دجاج"],
  "Комбо-наборы": ["Combo meals", "وجبات كومبو"],
  "Комбо": ["Combos", "كومبو"],
  "Пицца": ["Pizza", "بيتزا"],
  "Шаурма": ["Shawarma", "شاورما"],
  "Закуски": ["Snacks", "مقبلات"],
  "Напитки": ["Drinks", "مشروبات"],

  // Блюда
  "Бургер Golden Crunch": ["Golden Crunch Burger", "برغر Golden Crunch"],
  "Хрустящее куриное филе, салат, маринованный огурец, фирменный соус": ["Crispy chicken fillet, lettuce, pickle, house sauce", "فيليه دجاج مقرمش، خس، خيار مخلل، صوص خاص"],
  "Острый чикенбургер": ["Spicy Chicken Burger", "برغر دجاج حار"],
  "Филе в острой панировке, халапеньо, салат, острый соус": ["Spicy breaded fillet, jalapeño, lettuce, hot sauce", "فيليه بتتبيلة حارة، هالابينو، خس، صوص حار"],
  "Куриные ножки, 6 шт.": ["Chicken drumsticks, 6 pcs", "أفخاذ دجاج، 6 قطع"],
  "Куриные голени в хрустящей панировке": ["Drumsticks in crispy breading", "دبابيس دجاج مقرمشة"],
  "Стрипсы, 5 шт.": ["Chicken strips, 5 pcs", "ستربس دجاج، 5 قطع"],
  "Полоски куриного филе в хрустящей панировке": ["Crispy breaded chicken fillet strips", "شرائح فيليه دجاج مقرمشة"],
  "Большое комбо": ["Big Combo", "كومبو كبير"],
  "Бургер Golden Crunch, стрипсы 5 шт., картофель фри и лимонад": ["Golden Crunch burger, 5 strips, fries and lemonade", "برغر Golden Crunch، 5 ستربس، بطاطس وليموناضة"],
  "Среднее комбо": ["Medium Combo", "كومبو وسط"],
  "Бургер Golden Crunch, картофель фри и лимонад": ["Golden Crunch burger, fries and lemonade", "برغر Golden Crunch، بطاطس وليموناضة"],
  "Детское комбо": ["Kids Combo", "كومبو للأطفال"],
  "Стрипсы 3 шт., маленький картофель фри и лимонад": ["3 strips, small fries and lemonade", "3 ستربس، بطاطس صغيرة وليموناضة"],
  "Пицца с курицей": ["Chicken Pizza", "بيتزا الدجاج"],
  "Курица, сыр, томатный соус, перец, 30 см": ["Chicken, cheese, tomato sauce, pepper, 30 cm", "دجاج، جبن، صلصة طماطم، فلفل، 30 سم"],
  "Пепперони": ["Pepperoni", "بيبروني"],
  "Колбаски пепперони, сыр, томатный соус, 30 см": ["Pepperoni, cheese, tomato sauce, 30 cm", "بيبروني، جبن، صلصة طماطم، 30 سم"],
  "Хрустящая с курицей": ["Crispy Chicken Shawarma", "شاورما دجاج مقرمش"],
  "Лаваш, хрустящая курица, капуста, помидор, лук, чесночный соус": ["Lavash, crispy chicken, cabbage, tomato, onion, garlic sauce", "خبز، دجاج مقرمش، ملفوف، طماطم، بصل، ثومية"],
  "Острая с курицей": ["Spicy Chicken Shawarma", "شاورما دجاج حارة"],
  "Лаваш, курица, халапеньо, помидор, лук, острый соус": ["Lavash, chicken, jalapeño, tomato, onion, hot sauce", "خبز، دجاج، هالابينو، طماطم، بصل، صوص حار"],
  "Картофель фри": ["French fries", "بطاطس مقلية"],
  "Картофель, соль": ["Potato, salt", "بطاطس، ملح"],
  "Луковые кольца": ["Onion rings", "حلقات البصل"],
  "Лук в хрустящей панировке": ["Onion in crispy breading", "بصل بقرمشة ذهبية"],
  "Соус на выбор": ["Sauce of your choice", "صوص من اختيارك"],
  "Чесночный, сырный или острый": ["Garlic, cheese or hot", "ثوم أو جبن أو حار"],
  "Лимонад": ["Lemonade", "ليموناضة"],
  "Лимон, мята, газированная вода, сахар": ["Lemon, mint, sparkling water, sugar", "ليمون، نعناع، ماء غازي، سكر"],
  "Айран": ["Ayran", "عيران"],
  "Кисломолочный напиток, соль": ["Cultured milk drink, salt", "لبن رائب مملح"],
  "Чай": ["Tea", "شاي"],
  "Чёрный чай, лимон по желанию": ["Black tea, lemon on request", "شاي أسود، ليمون حسب الرغبة"],

  // Добавки и соусы
  "Сыр": ["Cheese", "جبن"],
  "Острый соус": ["Hot sauce", "صوص حار"],
  "Двойное мясо": ["Double meat", "لحم مضاعف"],
  "Без лука": ["No onion", "بدون بصل"],
  "Чесночный": ["Garlic", "ثوم"],
  "Сырный": ["Cheese sauce", "صوص جبن"],
  "Острый": ["Hot", "حار"],

  // Корзина и заказ
  "Убрать из корзины": ["Remove one", "إزالة من السلة"],
  "В корзину": ["Add to cart", "أضف إلى السلة"],
  "в корзине": ["added to cart", "أضيف إلى السلة"],
  "Меньше": ["Less", "أقل"],
  "Больше": ["More", "أكثر"],
  "Удалить": ["Remove", "حذف"],
  "+ Добавки": ["+ Extras", "+ إضافات"],
  "Выбрать соус": ["Choose sauce", "اختر الصوص"],
  "Сохранить": ["Save", "حفظ"],
  "Позиций": ["Items", "العناصر"],
  "Только для одной порции из": ["Only for one portion out of", "لقطعة واحدة فقط من"],
  "Закрыть": ["Close", "إغلاق"],
  "Пока пусто.": ["Your cart is empty.", "السلة فارغة."],
  "Повторить прошлый заказ": ["Repeat last order", "كرر الطلب السابق"],
  "Итого:": ["Total:", "المجموع:"],
  "Очистить корзину": ["Clear cart", "إفراغ السلة"],
  "Имя": ["Name", "الاسم"],
  "Как получить": ["How to get it", "طريقة الاستلام"],
  "Самовывоз": ["Pickup", "استلام من المطعم"],
  "Доставка": ["Delivery", "توصيل"],
  "Адрес": ["Address", "العنوان"],
  "Комментарий": ["Comment", "ملاحظة"],
  "Заказать": ["Place order", "اطلب"],
  "Скопировать заказ": ["Copy order", "انسخ الطلب"],
  "Текст заказа": ["Order text", "نص الطلب"],
  "Корзина пустая. Сначала добавьте что-нибудь из меню.": ["Your cart is empty. Add something from the menu first.", "السلة فارغة. أضف شيئًا من المنيو أولًا."],
  "Напишите, как вас зовут.": ["Please enter your name.", "اكتب اسمك من فضلك."],
  "Для доставки нужен адрес.": ["An address is needed for delivery.", "التوصيل يحتاج إلى عنوان."],
  "Ник Telegram ещё не указан в menu.js. Пока нажмите «Скопировать заказ».": ["The Telegram name is not set in menu.js. Press “Copy order” for now.", "لم يُحدد حساب تيليجرام. اضغط «انسخ الطلب»."],
  "Нажмите «Отправить» в Telegram.": ["Press “Send” in Telegram.", "اضغط «إرسال» في تيليجرام."],
  "Заказ скопирован. Вставьте его в чат и отправьте.": ["Order copied. Paste it into the chat and send.", "تم نسخ الطلب. الصقه في المحادثة وأرسله."],
  "Выделил текст заказа: скопируйте его и отправьте в чат.": ["The order text is selected: copy it and send it to the chat.", "تم تحديد نص الطلب: انسخه وأرسله في المحادثة."],
};

const LANG_KEY = "golden-crunch-lang";
const LANGS = ["ru", "en", "ar"];

function readLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return LANGS.includes(saved) ? saved : "ru";
  } catch {
    return "ru";
  }
}

const lang = readLang();

// Перевод одной надписи. Чего нет в списке, остаётся как есть.
function t(text) {
  const found = lang !== "ru" && Object.hasOwn(WORDS, text) ? WORDS[text] : null;
  return found ? found[lang === "en" ? 0 : 1] : text;
}

// Переводит всё, что уже написано в index.html.
function translatePage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t(document.title);

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const text = node.nodeValue.trim().replace(/\s+/g, " ");
    if (text && t(text) !== text) node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), t(text));
  }
  for (const name of ["aria-label", "alt"]) {
    for (const element of document.querySelectorAll(`[${name}]`)) {
      element.setAttribute(name, t(element.getAttribute(name)));
    }
  }
}

translatePage();

// Смена языка: запоминаем выбор и открываем страницу заново. Корзина сохраняется.
for (const button of document.querySelectorAll("#lang button")) {
  button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  button.addEventListener("click", () => {
    if (button.dataset.lang === lang) return;
    try {
      localStorage.setItem(LANG_KEY, button.dataset.lang);
    } catch {
      return;
    }
    location.reload();
  });
}
