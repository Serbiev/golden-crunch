// Показывает меню из menu.js, считает корзину и собирает заказ.

function formatPrice(price) {
  return price.toLocaleString("ru-RU") + "\u00A0₸";
}

function createElement(tag, className, text) {
  if (typeof text === "string") text = t(text);
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function createPicture(item) {
  const box = createElement("div", item.hot ? "dish-picture is-hot" : "dish-picture");
  if (item.photo) {
    // Фото вместо рисунка: путь задаётся в menu.js
    const image = createElement("img", "dish-photo");
    image.src = item.photo;
    image.alt = "";
    box.append(image);
  } else {
    box.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true"><use href="#pic-${item.picture}"></use></svg>`;
  }
  return box;
}

function createDish(item) {
  const dish = createElement("li", "dish");
  const text = createElement("div", "dish-text");
  text.append(
    createElement("h4", "dish-name", item.name),
    createElement("p", "dish-about", item.about),
    createElement("p", "dish-price", formatPrice(item.price))
  );
  dish.append(createPicture(item), text, createStepper(item));
  return dish;
}

// Счётчик под ценой: минус, сколько в корзине, плюс.
function createStepper(item) {
  const box = createElement("div", "stepper");
  box.dataset.id = item.id;
  const minus = createElement("button", "stepper-button stepper-minus", "−");
  minus.type = "button";
  minus.disabled = true;
  minus.setAttribute("aria-label", `${t("Убрать из корзины")}: ${t(item.name)}`);
  minus.addEventListener("click", () => removeOne(item.id));
  const plus = createElement("button", "stepper-button dish-add", "+");
  plus.type = "button";
  plus.setAttribute("aria-label", `${t("В корзину")}: ${t(item.name)}`);
  // Плюс добавляет сразу. Добавки и соус выбираются потом в корзине.
  plus.addEventListener("click", () => addToCart(item.id, [], item.choices ? item.choices[0] : ""));
  const qty = createElement("span", "stepper-qty", "0");
  qty.setAttribute("aria-live", "polite");
  box.append(minus, qty, plus);
  return box;
}

// Раздел меню. Видно только один, остальные открываются вкладками.
function createSection(section) {
  const block = createElement("section", "menu-section");
  block.id = section.id;
  block.setAttribute("role", "tabpanel");
  block.setAttribute("aria-labelledby", `tab-${section.id}`);
  const list = createElement("ul", "dishes");
  list.style.setProperty("--count", section.items.length);
  list.append(...section.items.map(createDish));
  block.append(createElement("h3", "menu-section-title", section.title), list);
  return block;
}

// Вкладка раздела с числом блюд.
function createTab(section) {
  const tab = createElement("button", "tab", section.tab);
  tab.type = "button";
  tab.id = `tab-${section.id}`;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", section.id);
  tab.append(createElement("span", "tab-count", String(section.items.length)));
  tab.addEventListener("click", () => openSection(section.id));
  return tab;
}

// Вкладка «Всё меню» показывает все разделы подряд, остальные вкладки по одному.
const recommended = {
  id: "recommended",
  title: "Советуем попробовать",
  items: MENU.flatMap((section) => section.items).filter((item) => RECOMMENDED.includes(item.id))
    .sort((a, b) => RECOMMENDED.indexOf(a.id) - RECOMMENDED.indexOf(b.id)),
};
const allTab = { id: "all", tab: "Всё меню", items: MENU.flatMap((section) => section.items) };
const TABS = [allTab, ...MENU];

function openSection(id) {
  const showAll = id === "all";
  for (const entry of TABS) {
    const tab = document.getElementById(`tab-${entry.id}`);
    tab.setAttribute("aria-selected", String(entry.id === id));
    tab.tabIndex = entry.id === id ? 0 : -1;
  }
  for (const section of [recommended, ...MENU]) {
    const block = document.getElementById(section.id);
    block.hidden = !showAll && section.id !== id;
  }
  document.getElementById("menu-list").classList.toggle("show-all", showAll);
}

const tabs = document.getElementById("menu-tabs");
tabs.append(...TABS.map(createTab));
tabs.firstElementChild.setAttribute("aria-controls", "menu-list");
document.getElementById("menu-list").append(...[recommended, ...MENU].map(createSection));
openSection("all");

// Вкладки можно листать стрелками на клавиатуре.
tabs.addEventListener("keydown", (event) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (!step) return;
  event.preventDefault();
  const current = TABS.findIndex((entry) => `tab-${entry.id}` === document.activeElement.id);
  const next = TABS[(current + step + TABS.length) % TABS.length];
  openSection(next.id);
  document.getElementById(`tab-${next.id}`).focus();
});

/* ---------- Корзина ---------- */

const CART_KEY = "golden-crunch-cart";
const LAST_KEY = "golden-crunch-last-order";
const MAX_QTY = 99;
const ITEMS = new Map(MENU.flatMap((section) => section.items).map((item) => [item.id, item]));

const byId = (id) => document.getElementById(id);

// Читает сохранённые строки. Всё непонятное или испорченное выбрасывается.
function loadLines(key) {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(key));
  } catch {
    return [];
  }
  if (!Array.isArray(saved)) return [];
  const lines = [];
  for (const raw of saved) {
    const item = raw && ITEMS.get(raw.id);
    if (!item || !Number.isInteger(raw.qty) || raw.qty < 1) continue;
    const extras = (item.extras || []).filter((id) => Array.isArray(raw.extras) && raw.extras.includes(id));
    const choice = item.choices ? (item.choices.includes(raw.choice) ? raw.choice : item.choices[0]) : "";
    lines.push({ id: item.id, extras, choice, qty: Math.min(raw.qty, MAX_QTY) });
  }
  return lines;
}

function saveLines(key, lines) {
  try {
    localStorage.setItem(key, JSON.stringify(lines));
  } catch {
    // Браузер запретил хранить данные: корзина работает до закрытия страницы.
  }
}

let cart = loadLines(CART_KEY);
let lastOrder = loadLines(LAST_KEY);

// Цены всегда берутся из menu.js, а не из сохранённой корзины.
function unitPrice(line) {
  return line.extras.reduce((sum, id) => sum + EXTRAS[id].price, ITEMS.get(line.id).price);
}
const linePrice = (line) => unitPrice(line) * line.qty;
const total = () => cart.reduce((sum, line) => sum + linePrice(line), 0);
const count = () => cart.reduce((sum, line) => sum + line.qty, 0);

function lineDetails(line, translate = t) {
  const parts = line.extras.map((id) => translate(EXTRAS[id].name).toLowerCase());
  if (line.choice) parts.unshift(translate(line.choice).toLowerCase());
  return parts.join(", ");
}

// Одинаковое блюдо с разными добавками — это разные строки.
function addToCart(id, extras, choice) {
  const same = cart.find((line) => line.id === id && line.choice === choice && line.extras.join() === extras.join());
  if (same) same.qty = Math.min(same.qty + 1, MAX_QTY);
  else cart.push({ id, extras, choice, qty: 1 });
  changed();
  announce(`${t(ITEMS.get(id).name)} — ${t("в корзине")}`);
}

// Минус на карточке убирает одну порцию из той строки блюда, что добавлена последней.
function removeOne(id) {
  const index = cart.map((line) => line.id).lastIndexOf(id);
  if (index < 0) return;
  cart[index].qty -= 1;
  if (cart[index].qty < 1) cart.splice(index, 1);
  changed();
}

// Числа на карточках совпадают с корзиной. На нуле минус не нажимается.
function renderSteppers() {
  for (const box of document.querySelectorAll(".stepper")) {
    const qty = cart.reduce((sum, line) => (line.id === box.dataset.id ? sum + line.qty : sum), 0);
    box.querySelector(".stepper-qty").textContent = String(qty);
    box.querySelector(".stepper-minus").disabled = qty === 0;
    box.classList.toggle("is-picked", qty > 0);
  }
}

function changed() {
  saveLines(CART_KEY, cart);
  renderCart();
}

let toastTimer;
function announce(text) {
  const toast = byId("toast");
  toast.textContent = text;
  toast.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 1800);
}

function smallButton(text, label, action) {
  const button = createElement("button", "small-button", text);
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.addEventListener("click", action);
  return button;
}

function createCartLine(line, index) {
  const name = ITEMS.get(line.id).name;
  const row = createElement("li", "cart-line");
  const info = createElement("div", "cart-info");
  info.append(createElement("p", "cart-name", name));
  if (lineDetails(line)) info.append(createElement("p", "cart-details", lineDetails(line)));

  const change = (step, which) => {
    line.qty = Math.min(Math.max(line.qty + step, 1), MAX_QTY);
    changed();
    // Список перерисован: возвращаем фокус на ту же кнопку.
    byId("cart-lines").children[index].querySelectorAll(".small-button")[which].focus();
  };
  const minus = smallButton("−", `${t("Меньше")}: ${t(name)}`, () => change(-1, 0));
  const plus = smallButton("+", `${t("Больше")}: ${t(name)}`, () => change(1, 1));
  minus.disabled = line.qty <= 1;
  plus.disabled = line.qty >= MAX_QTY;

  const controls = createElement("div", "cart-controls");
  const remove = createElement("button", "link-button", "Удалить");
  remove.type = "button";
  remove.setAttribute("aria-label", `${t("Удалить")}: ${t(name)}`);
  remove.addEventListener("click", () => {
    cart.splice(index, 1);
    changed();
    byId("cart-close").focus();
  });
  const count = createElement("div", "cart-count");
  count.append(minus, createElement("span", "cart-qty", String(line.qty)), plus);
  controls.append(count, remove);
  // Цена строки стоит под названием, чтобы не переносилась на узком экране
  info.append(createElement("strong", "cart-sum", formatPrice(linePrice(line))));

  const item = ITEMS.get(line.id);
  if (item.extras || item.choices) {
    const more = createElement("button", "line-options", item.choices ? "Выбрать соус" : "+ Добавки");
    more.type = "button";
    more.setAttribute("aria-label", `${more.textContent}: ${t(name)}`);
    more.addEventListener("click", () => openOptions(line));
    info.append(more);
  }

  const photo = ITEMS.get(line.id).photo;
  if (photo) {
    // Маленькое фото рядом с названием, чтобы было видно, что заказано
    const thumb = createElement("img", "cart-thumb");
    thumb.src = photo;
    thumb.alt = "";
    row.append(thumb);
  }
  row.append(info, controls);
  return row;
}

// Строки выезжают по очереди только при открытии, а не после каждого нажатия.
let introTimer = 0;
function openCart() {
  const dialog = byId("cart-dialog");
  dialog.classList.add("intro");
  dialog.showModal();
  clearTimeout(introTimer);
  introTimer = setTimeout(() => dialog.classList.remove("intro"), 900);
}

function renderCart() {
  const empty = cart.length === 0;
  byId("cart-lines").replaceChildren(...cart.map(createCartLine));
  byId("cart-empty").hidden = !empty;
  byId("cart-clear").hidden = empty;
  const sum = byId("cart-total");
  if (sum.textContent && sum.textContent !== formatPrice(total())) {
    // Сумма «подпрыгивает», когда меняется
    sum.animate([{ scale: 1.25 }, { scale: 1 }], { duration: 300, easing: "ease-out" });
  }
  sum.textContent = formatPrice(total());
  byId("head-count").textContent = String(count());
  byId("mobile-summary").textContent = `${t("Позиций")}: ${count()} · ${formatPrice(total())}`;
  byId("mobile-bar").hidden = empty;
  for (const button of document.querySelectorAll(".repeat")) {
    button.hidden = !empty || lastOrder.length === 0;
  }
  byId("order-status").textContent = "";
  renderSteppers();
}

/* ---------- Добавки ---------- */

// Окно добавок открывается из корзины и меняет выбранную строку.
let editing = null;

function chosen() {
  const form = byId("options-form");
  return {
    extras: [...form.querySelectorAll('input[name="extra"]:checked')].map((input) => input.value),
    choice: form.querySelector('input[name="choice"]:checked')?.value || "",
  };
}

const forOne = () => Boolean(byId("options-form").querySelector('input[name="one"]:checked'));

function updateOptionsPrice() {
  const line = { id: editing.id, qty: forOne() ? 1 : editing.qty, ...chosen() };
  byId("options-add").textContent = `${t("Сохранить")} · ${formatPrice(linePrice(line))}`;
}

function optionRow(type, name, value, label, checked) {
  const row = createElement("label", "option");
  const input = document.createElement("input");
  Object.assign(input, { type, name, value, checked });
  row.append(input, createElement("span", "", label));
  return row;
}

function openOptions(line) {
  editing = line;
  const item = ITEMS.get(line.id);
  byId("options-title").textContent = t(item.name);
  const rows = [
    ...(item.choices || []).map((choice) => optionRow("radio", "choice", choice, choice, choice === line.choice)),
    ...(item.extras || []).map((id) => {
      const extra = EXTRAS[id];
      const label = extra.price ? `${t(extra.name)} +${formatPrice(extra.price)}` : extra.name;
      return optionRow("checkbox", "extra", id, label, line.extras.includes(id));
    }),
  ];
  if (line.qty > 1) rows.push(optionRow("checkbox", "one", "1", `${t("Только для одной порции из")} ${line.qty}`, false));
  byId("options-list").replaceChildren(...rows);
  updateOptionsPrice();
  byId("options-dialog").showModal();
}

// Меняет строку корзины. «Только для одной» отделяет порцию в новую строку.
function saveOptions() {
  const { extras, choice } = chosen();
  let target = editing;
  if (forOne() && editing.qty > 1) {
    editing.qty -= 1;
    target = { ...editing, qty: 1 };
    cart.splice(cart.indexOf(editing) + 1, 0, target);
  }
  Object.assign(target, { extras, choice });
  // Если такая строка уже есть, складываем их в одну.
  const same = cart.find((line) => line !== target && line.id === target.id && line.choice === choice && line.extras.join() === extras.join());
  if (same) {
    same.qty = Math.min(same.qty + target.qty, MAX_QTY);
    cart.splice(cart.indexOf(target), 1);
  }
  changed();
}

byId("options-form").addEventListener("change", updateOptionsPrice);
byId("options-form").addEventListener("submit", saveOptions);
byId("options-close").addEventListener("click", () => byId("options-dialog").close());

/* ---------- Заказ ---------- */

const form = byId("order-form");
const isDelivery = () => form.elements.way.value === "delivery";

function showError(id, text) {
  byId(id).textContent = text;
  byId(id).hidden = !text;
}

// Возвращает текст заказа или null, если что-то не заполнено.
function buildOrder() {
  const name = form.elements.name.value.trim();
  const address = form.elements.address.value.trim();
  const comment = form.elements.comment.value.trim();

  const emptyCart = cart.length === 0;
  const noName = !name;
  const noAddress = isDelivery() && !address;
  showError("error-cart", emptyCart ? t("Корзина пустая. Сначала добавьте что-нибудь из меню.") : "");
  showError("error-name", noName ? t("Напишите, как вас зовут.") : "");
  showError("error-address", noAddress ? t("Для доставки нужен адрес.") : "");
  form.elements.name.setAttribute("aria-invalid", String(noName));
  form.elements.address.setAttribute("aria-invalid", String(noAddress));
  if (emptyCart || noName || noAddress) {
    (noName ? form.elements.name : noAddress ? form.elements.address : byId("cart-close")).focus();
    return null;
  }

  const rows = cart.map((line, i) => {
    const details = lineDetails(line, (word) => word);
    return `${i + 1}. ${ITEMS.get(line.id).name}${details ? ` (${details})` : ""} × ${line.qty} = ${formatPrice(linePrice(line))}`;
  });
  const text = [
    `Заказ в ${SHOP.name}`,
    "",
    ...rows,
    "",
    `Итого: ${formatPrice(total())}`,
    `Имя: ${name}`,
    `Получение: ${isDelivery() ? "доставка" : "самовывоз"}`,
  ];
  if (isDelivery()) text.push(`Адрес: ${address}`);
  if (comment) text.push(`Комментарий: ${comment}`);
  return text.join("\n");
}

function rememberOrder() {
  lastOrder = cart.map((line) => ({ ...line, extras: [...line.extras] }));
  saveLines(LAST_KEY, lastOrder);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = buildOrder();
  if (!text) return;
  const nick = SHOP.telegram.trim().replace(/^@/, "");
  if (!nick) {
    byId("order-status").textContent = t("Ник Telegram ещё не указан в menu.js. Пока нажмите «Скопировать заказ».");
    return;
  }
  rememberOrder();
  window.open(`https://t.me/${encodeURIComponent(nick)}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  byId("order-status").textContent = t("Нажмите «Отправить» в Telegram.");
});

function copyByHand(text) {
  const area = byId("copy-area");
  area.value = text;
  area.hidden = false;
  area.select();
}

byId("copy-order").addEventListener("click", async () => {
  const text = buildOrder();
  if (!text) return;
  rememberOrder();
  try {
    await navigator.clipboard.writeText(text);
    byId("copy-area").hidden = true;
    byId("order-status").textContent = t("Заказ скопирован. Вставьте его в чат и отправьте.");
  } catch {
    copyByHand(text);
    byId("order-status").textContent = t("Выделил текст заказа: скопируйте его и отправьте в чат.");
  }
});

form.addEventListener("input", () => {
  byId("address-field").hidden = !isDelivery();
  byId("copy-area").hidden = true;
  byId("order-status").textContent = "";
});

/* ---------- Кнопки корзины ---------- */

for (const button of document.querySelectorAll(".open-cart")) {
  button.addEventListener("click", () => openCart());
}
byId("cart-close").addEventListener("click", () => byId("cart-dialog").close());
byId("cart-clear").addEventListener("click", () => {
  cart = [];
  changed();
  byId("cart-close").focus();
});
for (const button of document.querySelectorAll(".repeat")) {
  button.addEventListener("click", () => {
    cart = lastOrder.map((line) => ({ ...line, extras: [...line.extras] }));
    changed();
    if (!byId("cart-dialog").open) openCart();
  });
}
// Корзину могли изменить в соседней вкладке.
window.addEventListener("storage", () => {
  cart = loadLines(CART_KEY);
  lastOrder = loadLines(LAST_KEY);
  renderCart();
});

renderCart();

/* ---------- Парящий бургер ---------- */

// Если файла с фото нет, на первом экране остаётся рисунок.
const photo = document.querySelector(".title-photo");

function showPhoto() {
  photo.hidden = false;
  photo.closest(".title").classList.add("has-photo");
  document.querySelector(".title-burger").style.display = "none";
  document.querySelector(".photo-credit").hidden = false;
}
if (photo.complete && photo.naturalWidth) showPhoto();
else photo.addEventListener("load", showPhoto);

// Бургер чуть поворачивается за мышкой: от этого кажется объёмным.
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
const hero = document.querySelector(".hero");
hero.addEventListener("pointermove", (event) => {
  if (calm.matches || event.pointerType !== "mouse") return;
  const box = hero.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  photo.style.setProperty("--turn-x", `${(-y * 16).toFixed(1)}deg`);
  photo.style.setProperty("--turn-y", `${(x * 24).toFixed(1)}deg`);
});
hero.addEventListener("pointerleave", () => photo.removeAttribute("style"));

/* ---------- Огонь за бургером ---------- */

// Пламя рисуется из сотни мягких пятен, которые поднимаются, уменьшаются и гаснут.
const fire = document.querySelector(".fire");
const ink = fire.getContext("2d");
const random = (from, to) => from + Math.random() * (to - from);

// Мягкое пятно готовится один раз для каждого цвета: от жёлтого к красному.
const blobs = ["255, 170, 30", "250, 95, 5", "200, 35, 0"].map((color) => {
  const blob = document.createElement("canvas");
  blob.width = blob.height = 64;
  const brush = blob.getContext("2d");
  const shade = brush.createRadialGradient(32, 32, 0, 32, 32, 32);
  shade.addColorStop(0, `rgba(${color}, 1)`);
  shade.addColorStop(1, `rgba(${color}, 0)`);
  brush.fillStyle = shade;
  brush.fillRect(0, 0, 64, 64);
  return blob;
});

let flames = [];
let burning = false;

// x и y заданы в долях холста, поэтому огонь подстраивается под любой экран.
function newFlame() {
  const x = 0.5 + (Math.random() + Math.random() - 1) * 0.46;
  const middle = 1 - Math.abs(x - 0.5) * 2;
  const spark = Math.random() < 0.08;
  return {
    x, y: random(0.74, 0.8), age: 0, spark,
    life: spark ? random(0.9, 1.8) : random(0.6, 0.9 + middle * 0.8),
    size: spark ? random(0.005, 0.01) : random(0.036, 0.062) * (0.6 + middle * 0.5),
    rise: spark ? random(0.4, 0.75) : random(0.38, 0.7),
    sway: random(0, 6.3),
  };
}

function drawFire(step) {
  const { width, height } = fire;
  ink.clearRect(0, 0, width, height);
  ink.globalCompositeOperation = "lighter";
  flames = flames.map((flame) => (flame.age > flame.life ? newFlame() : flame));
  for (const flame of flames) {
    flame.age += step;
    const done = Math.min(flame.age / flame.life, 1);
    flame.y -= flame.rise * step;
    flame.x += Math.sin(flame.sway + flame.age * 5) * 0.06 * step + (0.5 - flame.x) * 0.2 * step;
    const size = flame.size * width * (flame.spark ? 1 : 1 - done * 0.8);
    ink.globalAlpha = Math.sin(done * Math.PI) * (flame.spark ? 1 : 0.55);
    const blob = blobs[flame.spark ? 0 : Math.min(Math.floor(done * 3), 2)];
    ink.drawImage(blob, flame.x * width - size, flame.y * height - size * 2, size * 2, size * 3.6);
  }
}

function startFire() {
  if (burning) return;
  burning = true;
  let last = performance.now();
  const frame = (now) => {
    if (!burning) return;
    drawFire(Math.max(0, Math.min((now - last) / 1000, 0.05)));
    last = now;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function setUpFire() {
  // Холст вдвое меньше экранного: пламя мягкое, а телефону легче.
  fire.width = Math.round(fire.clientWidth * 0.6);
  fire.height = Math.round(fire.clientHeight * 0.6);
  flames = Array.from({ length: 210 }, newFlame);
  // Прогрев, чтобы огонь сразу горел в полную силу.
  for (let i = 0; i < 40; i++) drawFire(0.04);
}

new ResizeObserver(setUpFire).observe(fire);
// Огонь горит, только пока его видно. Если анимации выключены, он неподвижен.
new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting && !calm.matches) startFire();
  else burning = false;
}).observe(fire);
