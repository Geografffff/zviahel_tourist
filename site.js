/* ==================================================
   ЗВЯГЕЛЬ ТУРИСТИЧНИЙ — СПІЛЬНА ЛОГІКА САЙТУ
   Підключається на: index.html, catalog.html, article.html
   Порядок: firebase-app-compat → firebase-firestore-compat → site.js (усі з defer),
   далі сторінковий скрипт на DOMContentLoaded.
   ================================================== */
(function () {
"use strict";

/* ---------- Налаштування (єдине місце) ---------- */

// apiKey веб-додатку Firebase публічний за задумом; реальний захист — правила Firestore.
// (admin.html має власну копію конфігу: адмінка навмисно не залежить від публічного коду.)
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDEizfKA8Ll-BT_olZSq7gt2z5WHH3PC2M",
  authDomain: "zviahel-tourist.firebaseapp.com",
  projectId: "zviahel-tourist",
  storageBucket: "zviahel-tourist.firebasestorage.app",
  messagingSenderId: "914549612868",
  appId: "1:914549612868:web:3abce6606a89167134b711",
  measurementId: "G-DV5YF43W24"
};

const SITE_URL = "https://geografffff.github.io/zviahel_tourist/";   // для canonical
const OG_IMAGE = SITE_URL + "og-default.jpg";   // картинка для посилань у Facebook/Telegram, коли в матеріалі немає свого фото
const DEFAULT_PHONE = "+380673004470";   // запасний номер, поки не прийшли контакти з Firestore
const CACHE_PREFIX = "zv.cache.v4.";
const SPRITE = "icons.svg";
const SVG_NS = "http://www.w3.org/2000/svg";

/* Один опис для всіх типів карток. key = розділ (catalog.html?section=…, article.html?type=…) */
const SECTIONS = {
  tour: {
    key: "tours", collection: "tours", root: "tours-list",
    label: "Екскурсія", plural: "Екскурсії", icon: "compass", detail: true, cta: "Детальніше",
    title: "Екскурсії Звягелем", intro: "Обирайте маршрут і відкривайте історію Звягеля разом із нами.",
    empty: "Наразі екскурсії ще не додано. Слідкуйте за оновленнями туристичного центру."
  },
  place: {
    key: "places", collection: "places", root: "places-list",
    label: "Цікавинка", plural: "Цікавинки", icon: "landmark", detail: true, cta: "Детальніше",
    title: "Цікавинки Звягеля", intro: "Пам’ятки, історичні місця та цікаві локації нашого міста.",
    empty: "Інформація про цікаві місця незабаром з’явиться."
  },
  news: {
    key: "news", collection: "news", root: "news-list",
    label: "Новини", plural: "Новини", icon: "news", detail: true, cta: "Читати",
    title: "Новини та оголошення", intro: "Новини туристичного центру, анонси та події міста.",
    empty: "Нових публікацій поки немає. Слідкуйте за оновленнями."
  },
  project: {
    key: "projects", collection: "projects", root: "projects-list",
    label: "Проєкт", plural: "Проєкти", icon: "bulb", detail: true, cta: "Детальніше",
    title: "Наші проєкти", intro: "Ініціативи, туристичні продукти та проєкти розвитку Звягеля.",
    empty: "Інформація про туристичні проєкти незабаром з’явиться."
  },
  event: {
    key: "events", collection: "events", root: "events-list",
    label: "Подія", plural: "Афіша подій", icon: "calendar", detail: true, cta: "Детальніше",
    title: "Афіша подій", intro: "Найближчі події, фестивалі та заходи Звягеля.",
    empty: "Найближчих подій поки немає. Слідкуйте за оновленнями."
  },
  review: {
    key: "reviews", collection: "reviews", root: "reviews-list",
    label: "Відгук", plural: "Відгуки", icon: "quote", detail: false, cta: "",
    title: "Відгуки гостей", intro: "", empty: ""
  },
  food: {
    key: "food", collection: "food", root: "food-list",
    label: "Де поїсти", plural: "Де поїсти", icon: "utensils", detail: false, cta: "Детальніше",
    title: "Де поїсти у Звягелі", intro: "Заклади харчування для мешканців і гостей міста.",
    empty: "Інформація про заклади харчування незабаром з’явиться."
  },
  stay: {
    key: "stay", collection: "stay", root: "stay-list",
    label: "Проживання", plural: "Де переночувати", icon: "bed", detail: false, cta: "Детальніше",
    title: "Де переночувати у Звягелі", intro: "Готелі та інші варіанти проживання у місті.",
    empty: "Інформація про місця проживання незабаром з’явиться."
  },
  souvenir: {
    key: "souvenirs", collection: "souvenirs", root: "souvenirs-list",
    label: "Сувенір", plural: "Сувенірна крамниця", icon: "gift", detail: false, cta: "",
    title: "Сувенірна крамниця", intro: "Пам’ятні подарунки зі Звягеля. Оберіть сувенір і замовте його за номером телефону або завітайте особисто за адресою: м. Звягель, фойє Палацу культури імені Лесі Українки.",
    empty: "Асортимент крамниці незабаром з’явиться."
  }
};

const typeByKey = key => Object.keys(SECTIONS).find(type => SECTIONS[type].key === key) || "";

/* ---------- Базові допоміжні ---------- */

const $ = id => document.getElementById(id);
const enc = encodeURIComponent;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const scrollBehavior = () => (reducedMotion.matches ? "auto" : "smooth");

const state = { phone: DEFAULT_PHONE, hours: "", shopPhone: "" };
let db = null;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function icon(name) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(SVG_NS, "use");
  use.setAttribute("href", SPRITE + "#i-" + name);
  svg.appendChild(use);
  return svg;
}

function safeHttps(value) {
  try {
    const url = new URL(String(value || "").trim());
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

/* Перше непорожнє значення з кількох можливих назв поля (підтримка старих і нових схем даних) */
function pick(obj, ...keys) {
  for (const key of keys) {
    const value = obj ? obj[key] : undefined;
    if (value === undefined || value === null) continue;
    if (typeof value === "string" ? value.trim() !== "" : value !== "") return value;
  }
  return "";
}

function clip(value, max) {
  const text = String(value === undefined || value === null ? "" : value).trim();
  return text.length > max ? text.slice(0, max - 1).trimEnd() + "…" : text;
}

function setText(id, value) {
  const node = $(id);
  if (node && typeof value === "string" && value.trim()) node.textContent = value;
}

/* Firestore Timestamp → ISO-рядок: дані можна кешувати та порівнювати */
function plain(value) {
  if (value === null || value === undefined) return value;
  if (typeof value.toDate === "function") return value.toDate().toISOString();
  if (Array.isArray(value)) return value.map(plain);
  if (typeof value === "object") {
    const out = {};
    for (const [key, item] of Object.entries(value)) out[key] = plain(item);
    return out;
  }
  return value;
}

/* ---------- Дати, ціни, телефони ---------- */

/* Розуміє: 29.10.2026 (і з часом), 2026-10-29, повні ISO-мітки. Усе інше ("2025–2026", "осінь") → 0 */
function parseDate(value) {
  if (!value) return 0;
  const text = String(value).trim();

  let m = text.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})(?:\s+(\d{1,2}):(\d{2}))?$/);
  if (m) return new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)).getTime();

  m = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);      // дата без часу — локальна, без зсуву поясів
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]).getTime();

  if (/^\d{4}-\d{2}-\d{2}T/.test(text)) {
    const time = Date.parse(text);
    return Number.isNaN(time) ? 0 : time;
  }
  return 0;
}

/* Форматує лише точні дати; вільний текст («2025–2026») лишає як є */
function formatDate(value) {
  const text = String(value === undefined || value === null ? "" : value).trim();
  const time = parseDate(text);
  if (!time) return text;
  return new Date(time).toLocaleDateString("uk-UA", { day: "numeric", month: "long", year: "numeric" });
}

function formatPrice(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  const hasCurrency = /₴|грн|uah|[$€£]|usd|eur/i.test(text);
  return /\d/.test(text) && !hasCurrency ? text + " грн" : text;
}

/* ---------- Події: час початку, «минула» ---------- */

function eventMinutes(value) {
  const match = String(value || "").match(/(\d{1,2})[:.](\d{2})/);
  return match ? Number(match[1]) * 60 + Number(match[2]) : -1;
}

/* Початок події в мілісекундах (0 — дату не вказано) */
function eventStart(data) {
  const day = parseDate(data.date);
  if (!day) return 0;
  const minutes = eventMinutes(data.time);
  return day + (minutes >= 0 && !/\d{1,2}:\d{2}/.test(String(data.date)) ? minutes * 60000 : 0);
}

/* Подія минула, коли вже настав наступний день після її (останньої) дати */
function isPastEvent(data, now = new Date()) {
  const end = parseDate(data.endDate) || parseDate(data.date);
  if (!end) return false;
  return end < new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}

function makePhone(value) {
  const match = String(value || "").match(/\+?[\d\s().-]{9,}/);
  if (!match) return "";
  const phone = match[0].replace(/[^\d+]/g, "");
  return phone.replace(/\D/g, "").length >= 10 ? phone : "";
}

/* Телефони крамниці: по одному в рядку, після номера (або перед ним) може стояти підпис — «+38 067 300 4470 — Олена» */
function parsePhoneLines(value) {
  return String(value || "").split(/\r?\n/).map(line => line.trim()).filter(Boolean).slice(0, 6).map(line => {
    const found = line.match(/\+?\(?\d[\d\s().-]{7,}\d/);
    const tel = found ? makePhone(found[0]) : "";
    if (!tel) return null;
    const rest = (line.slice(0, found.index) + " " + line.slice(found.index + found[0].length))
      .replace(/^[\s—–|:,-]+|[\s—–|:,-]+$/g, "").replace(/\s{2,}/g, " ");
    return { tel, display: found[0].trim(), label: rest.slice(0, 60) };
  }).filter(Boolean);
}

/* ---------- Відео (YouTube, Vimeo) ----------
   У базі лежить лише посилання. Тут воно розбирається на безпечні адреси:
   плеєр завжди з youtube-nocookie.com / player.vimeo.com, ніякого стороннього HTML.
   Ця ж логіка продубльована в admin.html (адмінка не залежить від site.js). */

const MAX_VIDEOS = 10;

function videoSeconds(raw) {
  const text = String(raw || "").trim();
  const match = text.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/i);
  if (!text || !match) return 0;
  return Math.min((+match[1] || 0) * 3600 + (+match[2] || 0) * 60 + (+match[3] || 0), 43200);
}

function parseVideo(value) {
  let url;
  try { url = new URL(String(value || "").trim()); } catch { return null; }
  if (url.protocol !== "https:") return null;

  const host = url.hostname.toLowerCase().replace(/^(www|m|music)\./, "");
  const parts = url.pathname.split("/").filter(Boolean);

  // YouTube: youtu.be/ID, /watch?v=ID, /embed/ID, /shorts/ID, /live/ID
  let id = "";
  if (host === "youtu.be") id = parts[0] || "";
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (parts[0] === "watch") id = url.searchParams.get("v") || "";
    else if (["embed", "shorts", "live", "v"].includes(parts[0])) id = parts[1] || "";
  }
  if (/^[A-Za-z0-9_-]{11}$/.test(id)) {
    const start = videoSeconds(url.searchParams.get("t") || url.searchParams.get("start"));
    return {
      provider: "youtube", label: "YouTube", id, key: "youtube:" + id,
      watch: "https://www.youtube.com/watch?v=" + id + (start ? "&t=" + start + "s" : ""),
      embed: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&playsinline=1" + (start ? "&start=" + start : ""),
      thumb: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"
    };
  }

  // Vimeo: vimeo.com/123456789, vimeo.com/123456789/hash (приховані), player.vimeo.com/video/123456789?h=hash
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const at = parts.findIndex(part => /^\d{1,12}$/.test(part));
    if (at === -1) return null;
    const vimeoId = parts[at];
    const hashPart = /^[0-9a-f]{6,20}$/i.test(parts[at + 1] || "") ? parts[at + 1] : "";
    const hash = hashPart || (/^[0-9a-f]{6,20}$/i.test(url.searchParams.get("h") || "") ? url.searchParams.get("h") : "");
    return {
      provider: "vimeo", label: "Vimeo", id: vimeoId, key: "vimeo:" + vimeoId,
      watch: "https://vimeo.com/" + vimeoId + (hash ? "/" + hash : ""),
      embed: "https://player.vimeo.com/video/" + vimeoId + "?autoplay=1&dnt=1" + (hash ? "&h=" + hash : ""),
      thumb: ""
    };
  }
  return null;
}

/* Список посилань із бази → список відео без дублікатів і з обмеженням кількості */
function parseVideos(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const out = [];
  for (const item of list) {
    const video = parseVideo(item);
    if (!video || seen.has(video.key)) continue;
    seen.add(video.key);
    out.push(video);
    if (out.length >= MAX_VIDEOS) break;
  }
  return out;
}

/* ---------- Допис Facebook («репост» у новинах) ----------
   У базі лежить лише посилання на публічний допис або відео. Тут воно перевіряється й
   зводиться до чистої адреси https://www.facebook.com/… (без трекінгових параметрів).
   Ніякого чужого HTML на сайт не потрапляє: вбудовування створюється лише з цієї адреси.
   Ця ж логіка продубльована в admin.html (адмінка не залежить від site.js). */

const FB_HOSTS = new Set(["facebook.com", "fb.com"]);
const FB_NAME = "[^/\\s]+";

function parseFacebook(value) {
  let url;
  try { url = new URL(String(value || "").trim()); } catch { return null; }
  if (url.protocol !== "https:" || url.username || url.password) return null;

  const host = url.hostname.toLowerCase().replace(/^(www|m|mbasic|web|touch)\./, "");
  if (!FB_HOSTS.has(host)) return null;

  const path = url.pathname.replace(/\/{2,}/g, "/").replace(/\/+$/, "");
  const param = name => (url.searchParams.get(name) || "").trim();
  const ID = /^[A-Za-z0-9_-]{5,120}$/;
  const make = (kind, clean) => ({ kind, url: "https://www.facebook.com" + clean, label: "Facebook" });
  let m;

  // Допис сторінки чи профілю: /назва/posts/ID  (ID — число або pfbid…)
  m = path.match(new RegExp("^/(" + FB_NAME + ")/posts/([^/]+)$"));
  if (m && m[1] !== "groups" && ID.test(m[2])) return make("post", "/" + m[1] + "/posts/" + m[2]);

  // Допис у групі: /groups/ГРУПА/posts/ID або /groups/ГРУПА/permalink/ID
  m = path.match(new RegExp("^/groups/(" + FB_NAME + ")/(posts|permalink)/([^/]+)$"));
  if (m && ID.test(m[3])) return make("post", "/groups/" + m[1] + "/" + m[2] + "/" + m[3]);

  // Старий формат: /permalink.php?story_fbid=…&id=…  та  /story.php?story_fbid=…&id=…
  if (path === "/permalink.php" || path === "/story.php") {
    const story = param("story_fbid") || param("fbid");
    const owner = param("id");
    if (ID.test(story) && /^[A-Za-z0-9_.-]{3,120}$/.test(owner)) {
      return make("post", "/permalink.php?story_fbid=" + encodeURIComponent(story) + "&id=" + encodeURIComponent(owner));
    }
    return null;
  }

  // Фото: /photo.php?fbid=…  /photo?fbid=…  /назва/photos/a.123/456
  if (path === "/photo.php" || path === "/photo") {
    const fbid = param("fbid");
    return /^\d{5,30}$/.test(fbid) ? make("post", "/photo.php?fbid=" + fbid) : null;
  }
  m = path.match(new RegExp("^/(" + FB_NAME + ")/photos/(.+)$"));
  if (m && /^[A-Za-z0-9._%/-]{3,200}$/.test(m[2])) return make("post", "/" + m[1] + "/photos/" + m[2]);

  // Відео: /назва/videos/ID  /назва/videos/назва-відео/ID  /watch/?v=ID  /reel/ID
  m = path.match(new RegExp("^/(" + FB_NAME + ")/videos/((?:[^/]+/)?\\d{5,30})$"));
  if (m) return make("video", "/" + m[1] + "/videos/" + m[2]);
  if (path === "/watch" && /^\d{5,30}$/.test(param("v"))) return make("video", "/watch/?v=" + param("v"));
  m = path.match(/^\/reel\/(\d{5,30})$/);
  if (m) return make("video", "/reel/" + m[1]);

  // Короткі/«поширені» посилання (fb.watch, /share/…) не можна вбудувати: потрібне пряме
  return null;
}

/* ---------- Кеш (localStorage може бути недоступний) ---------- */

const isCardData = item => !!item && typeof item === "object" && !Array.isArray(item)
  && typeof item.id === "string" && typeof item.title === "string" && typeof item.description === "string"
  && Array.isArray(item.images) && item.images.every(url => typeof url === "string");

const cache = {
  read(key) {
    try {
      const raw = localStorage.getItem(CACHE_PREFIX + key);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },
  write(key, value) {
    try { localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(value)); } catch { /* ігноруємо */ }
  }
};

/* ---------- Firebase ---------- */

function getDb() {
  if (db) return db;
  if (!window.firebase) throw new Error("Firebase SDK не завантажено");
  if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
  db = firebase.firestore();
  return db;
}

/* Лише потрібні для картки поля: менший кеш і менше «сміття» в DOM */
function toCardData(type, raw, options = {}) {
  if (type === "review") {
    const rating = Math.round(Number(raw.rating));
    const order = raw.order === "" || raw.order === null || raw.order === undefined ? NaN : Number(raw.order);
    return {
      id: raw.id,
      title: clip(raw.title, 80),
      description: clip(pick(raw, "description", "summary", "body"), 2000),
      rating: rating >= 1 && rating <= 5 ? rating : 0,
      source: clip(raw.source, 60),
      date: String(pick(raw, "date")),
      created: String(pick(raw, "createdAt")),
      link: safeHttps(raw.link),
      order: Number.isFinite(order) ? order : null,
      images: []
    };
  }

  const description = type === "news"
    ? pick(raw, "summary", "shortDescription", "description", "body")
    : pick(raw, "subtitle", "shortDescription", "description", "summary");

  const images = [...new Set(
    [pick(raw, "image", "mainImage", "photo"), ...(Array.isArray(raw.images) ? raw.images : [])].map(safeHttps).filter(Boolean)
  )].slice(0, 8);

  const order = raw.order === "" || raw.order === null || raw.order === undefined ? NaN : Number(raw.order);

  /* Заклади харчування й проживання не мають окремої сторінки, тож їхній текст має поміститися на картці повністю */
  const roomy = type === "food" || type === "stay" || type === "souvenir";

  const data = {
    id: raw.id,
    title: clip(raw.title, 140),
    description: clip(description, roomy ? 3000 : 420),
    images,
    address: clip(raw.address, roomy ? 300 : 120),
    price: clip(raw.price, roomy ? 300 : 60),
    hours: clip(raw.hours, roomy ? 300 : 80),
    duration: clip(raw.duration, 60),
    format: clip(pick(raw, "format", "typeLabel"), 60),
    category: clip(raw.category, 60),
    status: clip(raw.status, 60),
    date: String(pick(raw, "date")),
    endDate: type === "event" ? String(pick(raw, "endDate")) : "",
    time: type === "event" ? clip(raw.time, 40) : "",
    created: String(pick(raw, "createdAt")),
    order: Number.isFinite(order) ? order : null,
    videoCount: parseVideos(raw.videos).length,
    hasFacebook: type === "news" && !!parseFacebook(raw.facebook),
    facebookKind: type === "news" ? (parseFacebook(raw.facebook) || {}).kind || "" : "",
    phone: makePhone(pick(raw, "phone", "booking")),
    link: safeHttps(pick(raw, "link", "url")),
    mapLink: safeHttps(pick(raw, "mapLink", "map"))
  };

  if (options.search) {          // повнотекстовий пошук у каталозі
    data.search = [raw.title, raw.subtitle, raw.description, raw.summary, raw.body,
      raw.address, raw.category, raw.duration, raw.price]
      .filter(Boolean).join(" ").toLocaleLowerCase("uk").slice(0, 3000);
  }
  return data;
}

/* Новини — від найновіших; решта — за полем order, потім за новизною, потім за назвою */
function sortCards(type, items) {
  const byTitle = (a, b) => a.title.localeCompare(b.title, "uk");
  if (type === "event") {
    // найближчі — першими (за зростанням дати), минулі — наприкінці (від найсвіжіших)
    return items.sort((a, b) => {
      const pastA = isPastEvent(a), pastB = isPastEvent(b);
      if (pastA !== pastB) return pastA ? 1 : -1;
      const startA = eventStart(a) || 8e15, startB = eventStart(b) || 8e15;
      return (pastA ? startB - startA : startA - startB) || byTitle(a, b);
    });
  }
  return items.sort(type === "news"
    ? (a, b) => parseDate(b.date || b.created) - parseDate(a.date || a.created) || byTitle(a, b)
    : (a, b) => (a.order ?? 1e9) - (b.order ?? 1e9) || parseDate(b.created) - parseDate(a.created) || byTitle(a, b));
}

/* Спершу збережена копія (миттєво), потім тихо оновлюємо свіжими даними.
   Одноразовий get() замість постійних onSnapshot: менше з’єднань і читань. */
async function loadCollection(type, options) {
  const cfg = SECTIONS[type];
  const { limit = 0, search = false, filter = null, onLoading, onData, onError } = options;
  // з filter у кеші лежить повний список, а відбір (наприклад «лише майбутні події») робиться щоразу при показі
  const key = "c." + cfg.collection + (limit && !filter ? ".top" + limit : ".all");
  const shape = items => {
    const out = filter ? items.filter(filter) : items;
    return limit && filter ? out.slice(0, limit) : out;
  };
  const stored = cache.read(key);
  // кеш — це лише localStorage користувача: якщо в ньому щось не схоже на наші картки (старий формат, ручне втручання), ігноруємо його
  const hasCache = Array.isArray(stored) && stored.every(isCardData);
  const cached = hasCache ? stored : null;

  if (hasCache) onData(shape(cached));
  else if (onLoading) onLoading();

  try {
    const snapshot = await getDb().collection(cfg.collection).where("published", "==", true).get();
    let items = sortCards(
      type,
      snapshot.docs.map(doc => toCardData(type, { ...plain(doc.data()), id: doc.id }, { search }))
    );
    if (limit && !filter) items = items.slice(0, limit);

    if (JSON.stringify(items) !== JSON.stringify(cached)) {
      onData(shape(items));
      cache.write(key, items);
    }
  } catch (error) {
    console.error("Firestore/" + cfg.collection + ":", error);
    if (onError) onError(error, hasCache);
  }
}

async function loadDoc(name, apply) {
  const key = "d." + name;
  const stored = cache.read(key);
  const cached = stored && typeof stored === "object" && !Array.isArray(stored) ? stored : null;
  const safeApply = data => {
    try { apply(data); } catch (error) { console.error("siteContent/" + name + ":", error); }
  };
  if (cached) safeApply(cached);

  try {
    const snapshot = await getDb().collection("siteContent").doc(name).get();
    if (!snapshot.exists) return;
    const data = plain(snapshot.data());
    if (JSON.stringify(data) !== JSON.stringify(cached)) {
      safeApply(data);
      cache.write(key, data);
    }
  } catch (error) {
    console.error("siteContent/" + name + ":", error);   // типові тексти в HTML лишаються
  }
}

/* ---------- Картки ---------- */

/* Текстова картка (коли фото немає або воно не завантажилось): замість великого блоку-заглушки —
   невеликий значок розділу (для репосту — значок Facebook) і підпис над заголовком. */
function textHead(cfg, data) {
  const head = el("div", "card-head");
  const badge = el("span", "card-badge");
  const day = cfg.key === "events" ? parseDate(data.date) : 0;
  if (day) {                                   // подія: замість значка — «12 / груд»
    const date = new Date(day);
    badge.classList.add("card-badge--date");
    badge.append(el("b", "", String(date.getDate())), el("small", "", date.toLocaleDateString("uk-UA", { month: "short" }).replace(".", "")));
  } else {
    badge.appendChild(icon(data.hasFacebook ? "facebook" : cfg.icon));
  }
  const kind = data.hasFacebook ? (data.facebookKind === "video" ? "Відео у Facebook" : "Допис у Facebook") : cfg.label;
  head.append(badge, el("span", "card-kind", kind));
  return head;
}

/* Фото з Postimages — це оригінали на кілька мегабайтів: на телефоні з повільним інтернетом вони «висять» сірим блоком.
   Для карток просимо в безкоштовного сервісу wsrv.nl стиснену копію (≈ 800 px, WebP, зазвичай 50–150 КБ).
   Якщо копія не завантажилась — одразу беремо оригінал. Щоб вимкнути стискання, достатньо поставити IMAGE_PROXY = "". */
const IMAGE_PROXY = "https://wsrv.nl/";
const IMAGE_PROXY_HOSTS = /(^|\.)(postimg\.cc|postimages\.org)$/i;

/* Фото, завантажені через адмінку, лежать у Cloudinary. Додаємо до адреси «рецепт»: потрібна ширина, найлегший
   формат (WebP/AVIF, якщо браузер вміє) і розумна якість. Якщо адреса вже містить свої перетворення — не чіпаємо. */
function cloudinaryImage(url, width) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || parsed.hostname.toLowerCase() !== "res.cloudinary.com") return url;
    const match = parsed.pathname.match(/^(\/[^/]+\/image\/upload\/)(v\d+\/.+)$/);
    if (!match) return url;
    return parsed.origin + match[1] + "f_auto,q_auto,w_" + (width || 800) + ",c_limit/" + match[2] + parsed.search;
  } catch {
    return url;
  }
}

function lightImage(url, width) {
  const cloud = cloudinaryImage(url, width);
  if (cloud !== url) return cloud;
  try {
    const parsed = new URL(url);
    if (!IMAGE_PROXY || parsed.protocol !== "https:" || !IMAGE_PROXY_HOSTS.test(parsed.hostname)) return url;
    return IMAGE_PROXY + "?url=" + encodeURIComponent(parsed.href) + "&w=" + (width || 800) + "&q=78&output=webp&we";
  } catch {
    return url;
  }
}

/* Те саме для готового <img> (галерея на сторінці допису): легка копія, а якщо вона не відкрилась — оригінал */
function setLightSrc(image, url, width) {
  const light = lightImage(url, width);
  if (light === url) {
    delete image.dataset.original;
    image.src = url;
    return;
  }
  image.dataset.original = url;
  if (!image.dataset.lightHook) {
    image.dataset.lightHook = "1";
    image.addEventListener("error", () => {
      const original = image.dataset.original;
      if (!original) return;
      delete image.dataset.original;
      image.src = original;
    });
  }
  image.src = light;
}

function makeImage(url, alt, deferred = false) {
  const image = document.createElement("img");
  const light = lightImage(url, 800);
  if (light !== url) {
    image.dataset.original = url;
    // стиснена копія не відкрилась — один раз пробуємо оригінал; лише якщо й він не відкрився, спрацьовує звичайна обробка помилки
    image.addEventListener("error", event => {
      const original = image.dataset.original;
      if (!original) return;
      delete image.dataset.original;
      event.stopImmediatePropagation();
      image.src = original;
    });
  }
  if (deferred) {                      // фото завантажимо пізніше (див. createGallery), щоб не тягти зайвий трафік
    image.dataset.src = light;
    image.dataset.alt = alt;
    image.alt = "";
  } else {
    image.src = light;
    image.alt = alt;
  }
  image.loading = "lazy";
  image.decoding = "async";
  return image;
}

function wakeImage(image) {
  if (!image || !image.dataset.src) return;
  image.alt = image.dataset.alt || "";
  image.src = image.dataset.src;
  delete image.dataset.src;
  delete image.dataset.alt;
}

function createGallery(data, cfg, onEmpty) {
  const media = el("div", "card-media");
  const label = el("span", "card-label", cfg.label);
  const title = data.title || "Звягель";
  const urls = data.images;

  if (urls.length === 1) {
    const image = makeImage(urls[0], title);
    image.onerror = () => { image.onerror = null; onEmpty(); };
    media.append(image, label);
    return media;
  }

  /* кілька фото: нативний горизонтальний скрол зі snap — працює свайпом, без бібліотек */
  media.classList.add("is-gallery");

  const track = el("div", "gallery-track");
  track.setAttribute("role", "group");
  track.setAttribute("aria-roledescription", "карусель");
  track.setAttribute("aria-label", "Фото: " + title);

  /* Трафік: одразу вантажимо лише перше фото; друге — коли перше завантажилось (щоб гортання було миттєвим),
     решту — щойно людина торкнулась каруселі. Так картка з 3–5 фото не тягне всі фото при відкритті сторінки. */
  const slides = [];
  urls.forEach((url, index) => {
    const slide = el("div", "gallery-slide");
    const image = makeImage(url, title + " — фото " + (index + 1), index > 0);
    // фото, що не завантажилось (наприклад, застаріле посилання), прибираємо з каруселі зовсім
    image.onerror = () => { image.onerror = null; slide.remove(); wakeImage(slides.find(item => item.dataset.src)); refresh(); };
    slide.appendChild(image);
    track.appendChild(slide);
    slides.push(image);
  });
  const wakeAll = () => slides.forEach(wakeImage);
  slides[0].addEventListener("load", () => wakeImage(slides[1]), { once: true });
  ["pointerdown", "touchstart", "mouseenter", "focusin"].forEach(name => media.addEventListener(name, wakeAll, { once: true, passive: true }));

  const count = el("span", "gallery-count");
  count.setAttribute("aria-hidden", "true");

  const sync = () => {
    const total = track.children.length;
    const index = Math.round(track.scrollLeft / (track.clientWidth || 1));
    count.textContent = (Math.min(index, Math.max(total - 1, 0)) + 1) + " / " + total;
  };

  // після кожного поламаного фото: лічильник оновлюється, а коли лишилось 0–1 фото — стрілки зникають
  function refresh() {
    const left = track.children.length;
    if (!left) { onEmpty(); return; }              // жодне фото не завантажилось — текстова картка
    media.querySelectorAll(".gallery-arrow, .gallery-count").forEach(node => { node.hidden = left < 2; });
    sync();
  }

  let frame = 0;
  track.addEventListener("scroll", () => {
    wakeAll();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(sync);
  }, { passive: true });

  function go(direction) {
    wakeAll();
    const width = track.clientWidth;
    const max = track.scrollWidth - width;
    let target = track.scrollLeft + direction * width;
    if (target < -1) target = max;          // з першого фото назад — на останнє
    else if (target > max + 1) target = 0;  // з останнього вперед — на перше
    track.scrollTo({ left: target, behavior: scrollBehavior() });
  }

  function arrow(direction) {
    const button = el("button", "gallery-arrow " + (direction < 0 ? "gallery-prev" : "gallery-next"));
    button.type = "button";
    button.setAttribute("aria-label", direction < 0 ? "Попереднє фото" : "Наступне фото");
    button.appendChild(icon(direction < 0 ? "chevron-left" : "chevron-right"));
    button.addEventListener("click", () => go(direction));
    return button;
  }

  media.append(track, label, arrow(-1), arrow(1), count);
  sync();
  return media;
}

function buildChips(type, data) {
  const chips = [];
  const add = (iconName, text, accent) => { if (text) chips.push({ iconName, text, accent }); };

  if (type === "tour") {
    add("clock", data.duration, true);
    add(null, formatPrice(data.price), true);
    add(null, data.format, true);
  } else if (type === "food" || type === "stay") {
    add("pin", data.address);
    add(null, formatPrice(data.price));
    add("clock", data.hours);
  } else if (type === "news") {
    add("calendar", data.date ? formatDate(data.date) : "");
  } else if (type === "souvenir") {
    // ціна — окремим великим рядком (див. buildCard), чипів немає
  } else if (type === "place") {
    add("pin", data.address);
    add("clock", data.hours);
  } else if (type === "event") {
    const end = data.endDate && data.endDate !== data.date ? " – " + formatDate(data.endDate) : "";
    add("calendar", data.date ? formatDate(data.date) + end : "", true);
    add("clock", data.time, true);
    add("pin", data.address);
    add(null, formatPrice(data.price));
    if (isPastEvent(data)) add(null, "Завершено");
  } else if (type === "project") {
    add(null, data.category, true);
    add(null, data.status ? "Статус: " + data.status : "");
    add("calendar", data.date ? formatDate(data.date) : "");
  }
  if (SECTIONS[type].detail) add("play", data.videoCount ? "Відео" : "");
  if (type === "news") add("facebook", data.hasFacebook ? "Допис Facebook" : "");
  return chips;
}

function phoneButton(phone, text, primary, kind) {
  const link = el("a", "btn" + (primary ? "" : " btn--outline"));
  const shop = kind === "shop";
  link.href = "tel:" + (phone || (shop && state.shopPhone) || state.phone);
  if (!phone) {
    if (shop) link.classList.add("js-shop-phone");        // номер крамниці з Firestore підставиться, коли прийдуть дані
    if (!(shop && state.shopPhone)) {
      link.classList.add("js-phone");     // номер із контактів оновиться, коли прийдуть дані
      link.dataset.booking = "default";
    }
  }
  link.append(icon("phone"), document.createTextNode(text));
  return link;
}

function externalButton(text, href, iconName) {
  const link = el("a", "btn btn--outline");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.append(icon(iconName), document.createTextNode(text));
  return link;
}

/* Кнопка «Читати повністю» для довгого тексту, який на картці обрізається за кількістю рядків.
   Показується лише тоді, коли текст справді обрізаний (перевіряється після розмітки і при зміні ширини). */
let expanderCount = 0;
function addExpander(paragraph) {
  const toggle = el("button", "read-more", "Читати повністю");
  toggle.type = "button";
  toggle.hidden = true;
  if (!paragraph.id) paragraph.id = "card-text-" + (++expanderCount);
  toggle.setAttribute("aria-controls", paragraph.id);
  toggle.setAttribute("aria-expanded", "false");
  toggle.addEventListener("click", () => {
    const open = paragraph.classList.toggle("is-open");
    toggle.textContent = open ? "Згорнути" : "Читати повністю";
    toggle.setAttribute("aria-expanded", String(open));
  });
  const measure = () => {
    if (paragraph.classList.contains("is-open")) return;
    const clipped = paragraph.scrollHeight > paragraph.clientHeight + 1;
    toggle.hidden = !clipped;
    paragraph.classList.toggle("is-clipped", clipped);   // затемнення краю лише там, де текст справді обрізаний
  };
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(paragraph);
  else toggle.hidden = paragraph.textContent.length < 160;
  return toggle;
}

function buildCard(type, data) {
  const cfg = SECTIONS[type];
  if (type === "review") return buildReview(data);
  const card = el("article", "card");
  const body = el("div", "card-body");
  card.appendChild(body);
  if (type === "event" && isPastEvent(data)) card.classList.add("card--past");

  /* Без фото (або фото не завантажились) картка стає текстовою: без великого блоку-заглушки */
  let media = null;
  function toTextCard() {
    if (media) { media.remove(); media = null; }
    card.classList.add("card--text");
    if (data.hasFacebook) {
      card.classList.add("card--facebook");
      const chip = body.querySelector('[data-chip="facebook"]');       // значок Facebook уже є вгорі картки
      if (chip) {
        const meta = chip.parentNode;
        chip.remove();
        if (!meta.children.length) meta.remove();
      }
    }
    if (!body.querySelector(".card-head")) body.prepend(textHead(cfg, data));
  }
  if (data.images.length) {
    media = createGallery(data, cfg, toTextCard);
    card.prepend(media);
  }

  const title = data.title || "Без назви";
  const href = cfg.detail
    ? "article.html?type=" + enc(cfg.key) + "&id=" + enc(data.id || "")
    : data.link;

  /* заголовок-посилання розтягується на всю картку (див. .card-link::after) */
  const heading = el("h3");
  if (href) {
    const link = el("a", "card-link", title);
    link.href = href;
    if (href.startsWith("https://")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.appendChild(el("span", "sr-only", " (відкриється в новій вкладці)"));
    }
    heading.appendChild(link);
  } else {
    heading.textContent = title;
  }
  body.appendChild(heading);

  if (type === "souvenir") {
    const price = formatPrice(data.price);
    if (price) body.appendChild(el("p", "card-price", price));
  }

  const chips = buildChips(type, data);
  if (chips.length) {
    const meta = el("div", "meta");
    chips.forEach(chip => {
      const node = el("span", "chip" + (chip.accent ? " chip--accent" : ""));
      if (chip.iconName) { node.appendChild(icon(chip.iconName)); node.dataset.chip = chip.iconName; }
      node.appendChild(document.createTextNode(chip.text));
      meta.appendChild(node);
    });
    body.appendChild(meta);
  }

  if (data.description) {
    const description = el("p", "card-description", data.description);
    body.appendChild(description);
    if (!cfg.detail) body.appendChild(addExpander(description));      // немає сторінки з повним текстом
  }

  const actions = el("div", "actions");

  if (href) {
    const more = el("span", "more", cfg.cta);
    more.setAttribute("aria-hidden", "true");
    more.appendChild(icon(cfg.detail ? "arrow" : "arrow-up-right"));
    actions.appendChild(more);
  }

  if (type === "tour") actions.appendChild(phoneButton(data.phone, "Записатися", true));
  if (type === "souvenir") actions.appendChild(phoneButton(data.phone, "Замовити за телефоном", true, "shop"));
  if ((type === "food" || type === "stay") && data.phone) {
    actions.appendChild(phoneButton(data.phone, "Зателефонувати", false));
  }
  if (type === "project" && data.link) actions.appendChild(externalButton("Відкрити проєкт", data.link, "arrow-up-right"));
  if (data.mapLink) actions.appendChild(externalButton("На карті", data.mapLink, "pin"));

  if (actions.childNodes.length) body.appendChild(actions);

  if (!data.images.length) toTextCard();
  return card;
}

/* Відгук: зірки, цитата, автор, джерело */
function buildReview(data) {
  const card = el("article", "card review");
  const body = el("div", "card-body");
  card.appendChild(body);

  const top = el("div", "review-top");
  top.appendChild(el("span", "review-mark")).appendChild(icon("quote"));
  if (data.rating) {
    const stars = el("div", "stars");
    stars.setAttribute("role", "img");
    stars.setAttribute("aria-label", "Оцінка: " + data.rating + " з 5");
    for (let i = 1; i <= 5; i++) {
      const star = el("span", "star" + (i <= data.rating ? " is-on" : ""));
      star.appendChild(icon("star"));
      stars.appendChild(star);
    }
    top.appendChild(stars);
  }
  body.appendChild(top);

  const reviewText = el("p", "review-text", data.description || "Без тексту");
  body.appendChild(reviewText);
  if (data.description) body.appendChild(addExpander(reviewText));

  const footer = el("div", "review-footer");
  footer.appendChild(el("strong", "review-author", data.title || "Гість"));
  const meta = [data.source, data.date ? formatDate(data.date) : ""].filter(Boolean).join(" · ");
  if (meta) footer.appendChild(el("span", "review-meta", meta));
  if (data.link) {
    const link = el("a", "review-link", "Читати оригінал");
    link.href = data.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.appendChild(icon("arrow-up-right"));
    footer.appendChild(link);
  }
  body.appendChild(footer);
  return card;
}

/* ---------- Стани блоку: скелетон, повідомлення, помилка ---------- */

function renderSkeleton(root) {
  root.setAttribute("aria-busy", "true");
  root.replaceChildren(...Array.from({ length: 3 }, () => {
    const card = el("div", "card skeleton");
    card.setAttribute("aria-hidden", "true");
    const body = el("div", "card-body");
    body.append(el("div", "sk sk-title"), el("div", "sk sk-line"), el("div", "sk sk-line"), el("div", "sk sk-line short"));
    card.append(el("div", "sk sk-media"), body);
    return card;
  }));
}

function renderMessage(root, text, retry, retryLabel) {
  root.removeAttribute("aria-busy");
  const note = el("div", "empty");
  note.appendChild(el("p", "", text));
  if (retry) {
    note.setAttribute("role", "alert");
    const button = el("button", "btn btn--outline", retryLabel || "Спробувати ще раз");
    button.type = "button";
    button.addEventListener("click", retry);
    note.appendChild(button);
  }
  root.replaceChildren(note);
}

function renderCards(type, items, root) {
  const cfg = SECTIONS[type];
  root = root || $(cfg.root);
  if (!items.length) {
    renderMessage(root, cfg.empty);
    return;
  }
  root.removeAttribute("aria-busy");
  root.replaceChildren(...items.map(item => buildCard(type, item)));
}

/* Завантажує розділ у контейнер: скелетон → картки → помилка з повтором.
   options: root, limit, search, onItems(items) — власний рендер (каталог), onFail(error) */
function mountSection(type, options = {}) {
  const cfg = SECTIONS[type];
  const root = options.root || $(cfg.root);

  loadCollection(type, {
    limit: options.limit || 0,
    search: !!options.search,
    onLoading: () => renderSkeleton(root),
    onData: options.onItems || (items => renderCards(type, items, root)),
    onError: (error, hadCache) => {
      if (hadCache) return;
      const retry = window.firebase ? () => mountSection(type, options) : () => location.reload();
      renderMessage(root, "Не вдалося завантажити дані. Перевірте з’єднання та спробуйте ще раз.", retry);
      if (options.onFail) options.onFail(error);
    }
  });
}

/* ---------- Графік роботи: «Зараз відчинено» ---------- */

const DAY_WORDS = {
  "пн": 1, "понеділок": 1, "вт": 2, "вівторок": 2, "ср": 3, "середа": 3, "середу": 3,
  "чт": 4, "четвер": 4, "пт": 5, "п’ятниця": 5, "п’ятницю": 5, "пятниця": 5, "пятницю": 5, "п'ятниця": 5, "п'ятницю": 5,
  "сб": 6, "субота": 6, "суботу": 6, "нд": 0, "неділя": 0, "неділю": 0
};
const DAY_RE = "(пн|понеділок|вт|вівторок|ср|середа|середу|чт|четвер|пт|п[’']?ятниця|п[’']?ятницю|сб|субота|суботу|нд|неділя|неділю)(?![а-яіїєґ])";
const DAY_ACC = ["неділю", "понеділок", "вівторок", "середу", "четвер", "п’ятницю", "суботу"];
const clock = (h, m) => Math.min(1440, Number(h) * 60 + Number(m || 0));
const pad2 = number => String(number).padStart(2, "0");
const fmtClock = minutes => pad2(Math.floor(minutes / 60) % 24) + ":" + pad2(minutes % 60);

/* Текст графіка → розклад на тиждень: масив із 7 елементів (0 = неділя), у кожному — інтервали [початок, кінець] у хвилинах.
   Розуміє «Пн–Пт, 09:00–18:00», «Пн–Пт 9–18; Сб 10:00–15:00», «щодня 10:00–19:00 (перерва 13:00–14:00)»,
   «Нд — вихідний», «цілодобово». Якщо нічого не вдалося розібрати — повертає null (позначку не показуємо). */
/* Графік часто пишуть кількома фразами в одному рядку: «Понеділок — п’ятниця: 09:00–18:00. Субота — неділя: вихідні.»
   або «Пн–Пт 9–18, Сб 10–15». Розбиваємо на окремі пункти: нова група днів починається там, де між двома групами днів
   уже є години або слово «вихідні». Групи без цього («Пн, Ср, Пт 10–14», «Пн–Пт та Сб») лишаються разом. */
const isLetter = char => /[а-яіїєґ]/.test(char || "");
function dayHits(part) {
  const re = new RegExp(DAY_RE + "(?:\\s*[-–]\\s*" + DAY_RE + ")?", "g");
  return [...part.matchAll(re)].filter(hit => !isLetter(part[hit.index - 1]));   // «рецепт» — не «пт»
}
function hoursClauses(text) {
  const clauses = [];
  for (const part of text.split(/[;\n]+|\.\s+/)) {
    const hits = dayHits(part);
    let start = 0;
    for (let i = 1; i < hits.length; i++) {
      const between = part.slice(hits[i - 1].index + hits[i - 1][0].length, hits[i].index);
      if (/\d|вихідн|зачинен|не працю|щодня/.test(between)) {
        clauses.push(part.slice(start, hits[i].index));
        start = hits[i].index;
      }
    }
    clauses.push(part.slice(start));
  }
  return clauses;
}

function parseHours(raw) {
  const text = String(raw || "").toLowerCase().replace(/ /g, " ").replace(/[—−‒]/g, "–");
  if (!text.trim()) return null;
  const week = [null, null, null, null, null, null, null];
  const all = [0, 1, 2, 3, 4, 5, 6];

  if (/цілодобово|24\s*\/\s*7|24\s*години/.test(text) && !/\d{1,2}[:.]\d{2}\s*[-–]/.test(text)) {
    return week.map(() => [[0, 1440]]);
  }

  for (let segment of hoursClauses(text)) {
    // перерва віднімається від робочих годин
    // («перерва 13:00–14:00», «обід 13:00–14:00», «обідня перерва 13:00–14:00», «13:00–14:00 обід»)
    const breaks = [];
    const span = "(\\d{1,2})[:.](\\d{2})\\s*[-–]\\s*(\\d{1,2})[:.](\\d{2})";
    const word = "(?:обід[а-яіїєґ]*(?:\\s+перерв[аиу]?)?|перерв[аиу]?(?:\\s+на\\s+обід)?)";
    const takeBreak = (_, a, b, c, d) => { breaks.push([clock(a, b), clock(c, d)]); return " "; };
    segment = segment
      .replace(new RegExp(word + "\\s*:?\\s*" + span, "g"), takeBreak)
      .replace(new RegExp(span + "\\s*[—–:,(-]?\\s*" + word + "\\)?", "g"), takeBreak);

    // дні: «Пн–Пт», «Пн, Ср, Пт», «щодня»
    let days = [];
    if (/щодня|кожного дня|без вихідних/.test(segment)) days = all;
    else {
      for (const match of dayHits(segment)) {
        const from = DAY_WORDS[match[1].replace("'", "’")] ?? DAY_WORDS[match[1]];
        if (match[2] === undefined) { days.push(from); continue; }
        const to = DAY_WORDS[match[2].replace("'", "’")] ?? DAY_WORDS[match[2]];
        for (let day = from, guard = 0; guard < 8; guard++, day = (day + 1) % 7) {
          days.push(day);
          if (day === to) break;
        }
      }
    }

    // години: «09:00–18:00» або «з 9 до 18»
    const spans = [];
    let t;
    const timeRe = /(\d{1,2})[:.](\d{2})\s*[-–]\s*(\d{1,2})[:.](\d{2})/g;
    while ((t = timeRe.exec(segment))) spans.push([clock(t[1], t[2]), clock(t[3], t[4])]);
    if (!spans.length) {
      const shortRe = /(?:з\s*)?(\d{1,2})(?:[:.](\d{2}))?\s*(?:[-–]|до)\s*(\d{1,2})(?:[:.](\d{2}))?/g;
      while ((t = shortRe.exec(segment))) spans.push([clock(t[1], t[2]), clock(t[3], t[4])]);
    }

    const closed = /вихідн|зачинен|не працю/.test(segment);
    if (!spans.length && !(closed && days.length)) continue;
    if (!days.length) days = all;

    let parts = closed && !spans.length ? [] : spans.filter(([a, b]) => b > a);
    for (const [bs, be] of breaks) {
      parts = parts.flatMap(([a, b]) => {
        if (be <= a || bs >= b) return [[a, b]];
        const out = [];
        if (bs > a) out.push([a, bs]);
        if (be < b) out.push([be, b]);
        return out;
      });
    }
    days.forEach(day => { week[day] = parts; });
  }

  if (week.every(day => day === null)) return null;
  return week.map(day => day || []);
}

/* Поточний день тижня та хвилини за київським часом (відвідувач може бути в іншому поясі) */
function kyivClock(date) {
  for (const zone of ["Europe/Kyiv", "Europe/Kiev"]) {
    try {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: zone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
        .formatToParts(date);
      const get = type => (parts.find(part => part.type === type) || {}).value;
      const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
      if (day >= 0) return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
    } catch { /* пробуємо іншу назву зони */ }
  }
  return { day: date.getDay(), minutes: date.getHours() * 60 + date.getMinutes() };
}

/* { known, open, text } — text готовий для показу: «Зараз відчинено · до 18:00» */
function openStatus(hoursText, date = new Date()) {
  const week = parseHours(hoursText);
  if (!week) return { known: false, open: false, text: "" };
  const { day, minutes } = kyivClock(date);

  const current = week[day].find(([from, to]) => minutes >= from && minutes < to);
  if (current) {
    return { known: true, open: true, text: current[1] >= 1440 ? "Зараз відчинено" : "Зараз відчинено · до " + fmtClock(current[1]) };
  }
  const later = week[day].find(([from]) => from > minutes);
  if (later) return { known: true, open: false, text: "Зараз зачинено · відчинимось о " + fmtClock(later[0]) };
  for (let step = 1; step <= 7; step++) {
    const next = (day + step) % 7;
    if (!week[next].length) continue;
    const when = step === 1 ? "завтра" : "у " + DAY_ACC[next];
    return { known: true, open: false, text: "Зараз зачинено · відчинимось " + when + " о " + fmtClock(week[next][0][0]) };
  }
  return { known: true, open: false, text: "Зараз зачинено" };
}

function updateOpenStatus() {
  const result = openStatus(state.hours);
  document.querySelectorAll("[data-open-status]").forEach(node => {
    node.hidden = !result.known;
    node.classList.toggle("is-open", result.open);
    const label = node.querySelector(".status-text");
    if (label) label.textContent = result.text;
    node.title = "За графіком роботи; у святкові дні години можуть відрізнятися";
  });
}

/* ---------- Контакти (спільні для головної та сторінки матеріалу) ---------- */

function setPhone(rawPhone) {
  const phone = makePhone(rawPhone);
  if (!phone) return;
  state.phone = phone;
  document.querySelectorAll("a.js-phone").forEach(link => { link.href = "tel:" + phone; });
}

function applyContacts(data) {
  setText("contacts-title", data.title);
  setText("contact-address", data.address);
  setText("contact-hours", data.hours);
  setText("contact-extra", data.extra);
  if (typeof data.hours === "string" && data.hours.trim()) state.hours = data.hours;
  updateOpenStatus();

  if (data.phone) {
    const phoneLink = $("contact-phone");
    if (phoneLink) phoneLink.textContent = data.phone;
    setPhone(data.phone);
  }

  const email = $("contact-email");
  if (email && data.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    email.textContent = data.email;
    email.href = "mailto:" + data.email;
  }

  const reviewLink = safeHttps(data.reviewLink);
  const leaveReview = $("reviews-leave");
  if (leaveReview && reviewLink) { leaveReview.href = reviewLink; leaveReview.hidden = false; }

  const facebook = safeHttps(data.facebook);
  const instagram = safeHttps(data.instagram);
  if (facebook && $("contact-facebook")) $("contact-facebook").href = facebook;
  if (instagram && $("contact-instagram")) $("contact-instagram").href = instagram;
}

/* ---------- Сувенірна крамниця: телефони та соцмережі (siteContent/shop) ---------- */

const SHOP_LINKS = [["facebook", "Facebook"], ["instagram", "Instagram"], ["telegram", "Telegram"], ["tiktok", "TikTok"]];

function buildShopPanel(data, level) {
  const phones = parsePhoneLines(data.phones);
  const links = SHOP_LINKS.map(([key, label]) => [label, safeHttps(data[key])]);
  const other = safeHttps(data.otherLink);
  if (other) links.push([String(data.otherLabel || "").trim().slice(0, 40) || "Посилання", other]);
  const socials = links.filter(([, url]) => url);
  const note = String(data.note || "").trim();
  if (!phones.length && !socials.length && !note) return null;

  const panel = el("section", "shop-panel");
  const heading = el("h" + (level === 2 ? 2 : 3), "", "Замовлення та контакти");
  heading.id = "shop-panel-title-" + (++expanderCount);
  panel.setAttribute("aria-labelledby", heading.id);
  panel.appendChild(heading);
  if (note) panel.appendChild(el("p", "shop-note", note));

  if (phones.length) {
    const row = el("div", "shop-phones");
    phones.forEach(item => {
      const link = el("a", "btn shop-phone");
      link.href = "tel:" + item.tel;
      link.appendChild(icon("phone"));
      link.appendChild(el("span", "", item.display));
      if (item.label) link.appendChild(el("span", "shop-phone-label", item.label));
      row.appendChild(link);
    });
    panel.appendChild(row);
  }
  if (socials.length) {
    const row = el("div", "shop-socials");
    socials.forEach(([label, url]) => {
      const link = el("a", "btn btn--outline");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.append(document.createTextNode(label), icon("arrow-up-right"));
      row.appendChild(link);
    });
    panel.appendChild(row);
  }
  return panel;
}

function applyShop(data) {
  const intro = String(data.intro || "").trim();
  if (intro) document.querySelectorAll("[data-shop-intro]").forEach(node => { node.textContent = intro; });   // шапка крамниці
  const phones = parsePhoneLines(data.phones);
  if (phones.length) {
    state.shopPhone = phones[0].tel;
    document.querySelectorAll("a.js-shop-phone").forEach(link => {
      link.href = "tel:" + state.shopPhone;
      link.classList.remove("js-phone");               // тепер номер крамниці, а не центру
      delete link.dataset.booking;
    });
  }
  document.querySelectorAll("[data-shop-contacts]").forEach(slot => {
    slot.replaceChildren();
    const panel = buildShopPanel(data, Number(slot.dataset.level) === 2 ? 2 : 3);
    if (panel) slot.appendChild(panel);
  });
}

/* ---------- Керування <head> для сторінок, що змінюють вміст ---------- */

function setMeta({ title, description, path }) {
  if (title) document.title = title;
  if (description) {
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = description;
  }
  if (path !== undefined) {
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = SITE_URL + path;
  }
}

/* ---------- Статистика відвідувань (Google Analytics через Consent Mode) ----------
   Дані дивимось у Firebase Console → Analytics або на analytics.google.com.
   Поки відвідувач не дозволив — cookie для статистики вимкнені (режим «denied»). */

const CONSENT_KEY = "zv.consent";
const readConsent = () => { try { return localStorage.getItem(CONSENT_KEY); } catch { return null; } };
const saveConsent = value => { try { localStorage.setItem(CONSENT_KEY, value); } catch { /* ігноруємо */ } };

function track(name, params) {
  if (typeof window.gtag === "function") window.gtag("event", name, params || {});
}

function showConsentNotice() {
  if (document.querySelector(".consent")) return;
  const box = el("div", "consent");
  box.setAttribute("role", "region");
  box.setAttribute("aria-label", "Статистика відвідувань");

  const text = el("p", "consent-text", "Ми рахуємо відвідування сайту (Google Analytics), щоб знати, що цікавить гостей. Дозволити cookie для статистики?");
  const actions = el("div", "consent-actions");
  const allow = el("button", "btn", "Дозволити");
  const deny = el("button", "btn btn--outline", "Ні, дякую");
  allow.type = deny.type = "button";

  const choose = value => {
    saveConsent(value);
    if (typeof window.gtag === "function") window.gtag("consent", "update", { analytics_storage: value });
    box.remove();
  };
  allow.addEventListener("click", () => choose("granted"));
  deny.addEventListener("click", () => choose("denied"));
  actions.append(allow, deny);
  box.append(text, actions);
  document.body.appendChild(box);
}

function initAnalytics() {
  const id = FIREBASE_CONFIG.measurementId;
  const local = /^(localhost|127\.|\[::1\])/.test(location.hostname);
  if (!id || (local && !window.ZV_FORCE_ANALYTICS) || navigator.doNotTrack === "1") return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  const saved = readConsent();
  window.gtag("consent", "default", {
    analytics_storage: saved === "granted" ? "granted" : "denied",
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied"
  });
  window.gtag("js", new Date());
  window.gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(script);

  // клік по телефону, пошті й соцмережах — найкорисніші «дії» для центру
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    if (href.startsWith("tel:")) track("phone_click");
    else if (href.startsWith("mailto:")) track("email_click");
    else if (/facebook\.com|instagram\.com/.test(link.hostname || "")) track("social_click", { network: /facebook/.test(link.hostname) ? "facebook" : "instagram" });
  });

  if (saved === null) setTimeout(showConsentNotice, 1500);

  // змінити рішення можна будь-коли
  const row = document.querySelector(".footer-row");
  if (row && !row.querySelector(".consent-settings")) {
    const button = el("button", "consent-settings", "Налаштування статистики");
    button.type = "button";
    button.addEventListener("click", showConsentNotice);
    row.appendChild(button);
  }
}

/* ---------- Спільна ініціалізація сторінки ---------- */

function init() {
  // шапка стає «скляною», щойно сторінку прокрутили
  const header = document.querySelector(".site-header");
  if (header) {
    const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  const year = $("year");
  if (year) year.textContent = new Date().getFullYear();

  // графік роботи з HTML (поки не прийшли контакти з бази) → позначка «Зараз відчинено»
  const hoursNode = $("contact-hours");
  if (hoursNode && !state.hours) state.hours = hoursNode.textContent;
  updateOpenStatus();
  setInterval(updateOpenStatus, 60000);

  initAnalytics();

  const backTop = $("backTop");
  if (backTop) {
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: scrollBehavior() }));
    window.addEventListener("scroll", () => {
      backTop.classList.toggle("visible", window.scrollY > 450);
    }, { passive: true });
  }

  // На комп’ютері tel: марний: «Записатися» веде до контактів (на цій чи на головній сторінці).
  // На телефоні лишається звичайний дзвінок.
  document.addEventListener("click", event => {
    const link = event.target.closest("a[data-booking]");
    if (!link || !finePointer.matches) return;
    event.preventDefault();
    const contacts = $("contacts");
    if (contacts) contacts.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    else location.href = "index.html#contacts";
  });
}

window.ZV = {
  SECTIONS, SITE_URL, typeByKey, state,
  $, el, icon, enc, scrollBehavior, reducedMotion,
  safeHttps, pick, clip, setText, plain,
  parseDate, formatDate, formatPrice, makePhone,
  parseVideo, parseVideos, MAX_VIDEOS, parseFacebook,
  parseHours, openStatus, updateOpenStatus, OG_IMAGE, track,
  eventStart, isPastEvent, buildReview,
  cache, getDb,
  toCardData, sortCards, loadCollection, loadDoc,
  buildCard, addExpander, applyShop, parsePhoneLines, lightImage, cloudinaryImage, setLightSrc, renderSkeleton, renderMessage, renderCards, mountSection,
  setPhone, applyContacts, setMeta, init
};
})();
