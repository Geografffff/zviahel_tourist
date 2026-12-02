<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#10213b">
<meta name="color-scheme" content="light">
<title>Матеріал — Звягель Туристичний</title>
<meta name="description" content="Екскурсії, пам’ятки, новини та туристичні проєкти Звягеля.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://geografffff.github.io/zviahel_tourist/article.html">

<!-- Заголовок, опис, адреса й картинка для соцмереж підставляються скриптом, коли матеріал завантажено -->
<meta property="og:type" content="article">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="Звягель Туристичний">
<meta property="og:title" content="Звягель Туристичний">
<meta property="og:description" content="Екскурсії, пам’ятки, новини та туристичні проєкти Звягеля.">
<meta property="og:url" content="https://geografffff.github.io/zviahel_tourist/article.html">

<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23f58220'/%3E%3Cg fill='none' stroke='%2310213b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='16' cy='16' r='9'/%3E%3Cpath d='m20.5 11.5-2.2 6.8-6.8 2.2 2.2-6.8z'/%3E%3C/g%3E%3C/svg%3E">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://firestore.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lora:wght@600;700&family=Onest:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="design.css?v=5">

<script defer src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
<script defer src="https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"></script>
<script defer src="site.js?v=5"></script>

<script type="application/ld+json" id="ld-json">{}</script>

<style>
/* Лише те, що потрібно сторінці матеріалу. Спільні стилі — у design.css */
html.lock { overflow: hidden; }

/* ----- Головний блок ----- */
.article-hero { padding: clamp(26px, 4vw, 42px) 0 clamp(34px, 5vw, 56px); }

.crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  margin: 0 0 clamp(18px, 3vw, 28px);
  padding: 0;
  list-style: none;
  color: #c7d3e3;
  font-size: 14px;
}
.crumbs li { min-width: 0; overflow-wrap: anywhere; }
.crumbs li:not(:last-child)::after { content: "/"; margin-left: 10px; opacity: .55; }
.crumbs a { display: inline-block; padding: 6px 0; color: #fff; text-decoration: none; }
.crumbs a:hover { color: var(--orange-light); text-decoration: underline; }

.hero-inner {
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: center;
  gap: clamp(24px, 4vw, 44px);
}
.hero-text { min-width: 0; }
.article-hero h1 { margin: 0 0 18px; font-size: clamp(32px, 4.4vw, 52px); line-height: 1.1; }
.hero-lead { margin: 0; color: #dbe4ef; font-size: 18px; line-height: 1.7; white-space: pre-line; overflow-wrap: anywhere; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 26px; }

.hero-photo {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,.16);
  border-radius: 22px;
  background: linear-gradient(135deg, #294b70, #071629);
  box-shadow: 0 20px 50px rgba(0,0,0,.25);
}
.hero-photo .placeholder { gap: 10px; padding: 24px; }
.hero-photo .placeholder .icon { width: 72px; height: 72px; margin-bottom: 6px; }
.hero-photo .placeholder-title { font-size: 1.5rem; }
.hero-photo .placeholder-hint { max-width: 32ch; font-size: 1.0625rem; }

.photo-open {
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
}
.photo-open img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .4s; }
@media (hover: hover) { .photo-open:hover img { transform: scale(1.03); } }

.photo-badge {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(16,33,59,.9);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  pointer-events: none;
}

/* ----- Ключові факти ----- */
.facts-section { padding: clamp(26px, 4vw, 40px) 0; }
.facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; }

.fact {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-width: 0;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: #fff;
  box-shadow: var(--shadow);
}
.fact-icon {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 12px;
  background: var(--navy);
  color: var(--orange);
  font-size: 22px;
}
.fact-label { color: var(--muted); font-size: 13px; line-height: 1.3; }
.fact-value { color: var(--navy); font-weight: 700; overflow-wrap: anywhere; }

/* ----- Опис і бічна картка ----- */
.content-grid { display: grid; grid-template-columns: minmax(0, 1fr) 330px; align-items: start; gap: clamp(24px, 4vw, 44px); }
.description p { margin: 0 0 18px; font-size: 17px; white-space: pre-line; overflow-wrap: anywhere; }
.description p:last-of-type { margin-bottom: 0; }
.description .btn { margin-top: 22px; }

.sidebar { position: sticky; top: calc(var(--header-offset) + 8px); }
.sidebar .side-icon {
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  margin-bottom: 14px;
  border-radius: 14px;
  background: var(--navy);
  color: var(--orange);
  font-size: 26px;
}
.sidebar h3 { font-family: var(--font-head); }
.sidebar p { margin: 0 0 14px; color: var(--muted); font-size: 15px; }
.sidebar .side-note { padding: 12px 14px; border-radius: 12px; background: var(--orange-soft); color: #6b3608; font-size: 14px; white-space: pre-line; overflow-wrap: anywhere; }
.side-actions { display: grid; gap: 10px; margin-top: 18px; }
.side-actions .btn { width: 100%; }
.side-phone { display: flex; align-items: center; gap: 8px; margin: 0 0 14px; color: var(--navy); font-weight: 700; }
.side-phone a { color: inherit; }

/* ----- Маршрут ----- */
.route-list { display: grid; margin: 24px 0 0; padding: 0; list-style: none; }
.route-stop { position: relative; display: grid; grid-template-columns: 46px minmax(0, 1fr); gap: 16px; padding-bottom: 28px; }
.route-stop:last-child { padding-bottom: 0; }
.route-stop:not(:last-child)::before { content: ""; position: absolute; left: 17px; top: 38px; bottom: 0; width: 2px; background: #f4c49e; }
.route-number {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--orange);
  color: var(--navy);
  font-weight: 700;
  box-shadow: 0 4px 12px rgba(245,130,32,.25);
}
.route-title { margin: 3px 0 4px; color: var(--navy); font-weight: 700; overflow-wrap: anywhere; }
.route-description { margin: 0; color: var(--muted); white-space: pre-line; overflow-wrap: anywhere; }

/* ----- Фотогалерея ----- */
.photo-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 24px; }
.photo-item { position: relative; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 16px; background: #e8edf4; }
.photo-item .photo-open { position: absolute; inset: 0; }

/* ----- Відео: спершу обкладинка, плеєр вантажиться лише після кліку ----- */
.video-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 24px; margin-top: 24px; }
.video-grid.is-single { grid-template-columns: minmax(0, 880px); }
.video-item { min-width: 0; margin: 0; }
.video-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 18px;
  background: linear-gradient(135deg, #294b70, #071629);
  box-shadow: var(--shadow);
}
.video-frame iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
.video-play {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.video-play img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .4s; }
.video-play::before { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(7,22,41,.05), rgba(7,22,41,.45)); }
@media (hover: hover) { .video-play:hover img { transform: scale(1.03); } }
.video-badge {
  position: relative;
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: var(--orange);
  color: var(--navy);
  box-shadow: 0 10px 30px rgba(0,0,0,.35);
  transition: transform .2s, background .2s;
}
.video-badge .icon { width: 30px; height: 30px; margin-left: 4px; fill: currentColor; }
.video-play:hover .video-badge { transform: scale(1.08); background: var(--orange-light); }
.video-chip {
  position: absolute;
  left: 12px;
  top: 12px;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(16,33,59,.9);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  pointer-events: none;
}
.video-caption, .social-caption { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; margin: 10px 0 0; color: var(--muted); font-size: 14px; }
.video-caption a, .social-caption a { display: inline-flex; align-items: center; gap: 6px; padding: 6px 0; color: var(--navy); font-weight: 600; }

/* ----- Допис Facebook («репост»): віджет вантажиться, щойно блок наближається до екрана ----- */
.social-embed { max-width: 680px; min-width: 0; margin-top: 24px; }
.social-frame {
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: #fff;
  box-shadow: var(--shadow);
  overflow: hidden;
}
.social-facade { display: grid; justify-items: start; gap: 14px; padding: clamp(20px, 4vw, 32px); }
.social-badge { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 14px; background: #1877f2; color: #fff; }
.social-badge .icon { width: 26px; height: 26px; }
.social-facade h3 { margin: 0; font-family: var(--font-head); font-size: 1.25rem; line-height: 1.25; color: var(--navy); }
.social-facade p { margin: 0; max-width: 52ch; color: var(--muted); }
.social-facade .social-error { color: #8a3a00; font-weight: 600; }
.social-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 4px; }
.social-frame.is-live { border: 0; border-radius: 0; background: transparent; box-shadow: none; overflow: visible; }
.social-status { display: grid; place-items: center; min-height: 200px; margin: 0; padding: 28px 8px; color: var(--muted); text-align: center; }
.social-live { min-width: 0; }
@media (max-width: 600px) {
  /* Мінімальна ширина віджета Facebook — 350 px: на телефонах даємо йому всю ширину екрана.
     Бічні поля контейнера на цій ширині — 14 px (див. design.css), тому й виліт такий самий. */
  .social-frame.is-live { margin-inline: -14px; }
}

/* ----- Перегляд фото (нативний <dialog>: фокус, Esc і «ловушка» Tab вже вбудовані) ----- */
.lightbox {
  width: 100vw;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: rgba(5, 11, 21, .95);
  color: #fff;
  --focus: #ffb36d;
}
.lightbox[open] { display: grid; place-items: center; }
.lightbox::backdrop { background: rgba(5, 11, 21, .9); }
.lightbox figure { margin: 0; padding: 64px 20px 56px; text-align: center; }
.lightbox img { max-width: min(100%, 1280px); max-height: calc(100dvh - 140px); object-fit: contain; border-radius: 10px; }
.lightbox figcaption { margin-top: 12px; color: #dce6f2; font-size: 14px; }

.lb-btn {
  position: absolute;
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: #fff;
  color: var(--navy);
  font-size: 24px;
  cursor: pointer;
}
.lb-btn:hover { background: var(--orange); }
.lb-close { top: 14px; right: 14px; }
.lb-prev { left: 14px; top: 50%; transform: translateY(-50%); }
.lb-next { right: 14px; top: 50%; transform: translateY(-50%); }

/* ----- Стани: завантаження та помилка ----- */
.article-hero .sk { opacity: .16; }
.state-wrap { padding: clamp(40px, 7vw, 80px) 0; }
.state {
  max-width: 640px;
  margin: 0 auto;
  padding: clamp(24px, 4vw, 40px);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--bg);
  text-align: center;
}
.state .state-icon { width: 60px; height: 60px; display: grid; place-items: center; margin: 0 auto 16px; border-radius: 50%; background: var(--orange-soft); color: var(--orange-ink); font-size: 30px; }
.state h1 { margin: 0 0 10px; font-size: clamp(26px, 4vw, 34px); }
.state p { margin: 0 0 20px; color: var(--muted); overflow-wrap: anywhere; }
.state-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }

/* ----- Адаптивність ----- */
@media (max-width: 850px) {
  .hero-inner { grid-template-columns: 1fr; }
  .content-grid { grid-template-columns: 1fr; }
  .sidebar { position: static; }
  .photo-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 600px) {
  .hero-lead { font-size: 16px; }
  .hero-actions .btn { flex: 1 1 100%; }
  .facts { grid-template-columns: 1fr 1fr; gap: 10px; }
  .fact { flex-direction: column; gap: 10px; padding: 14px; }
  .photo-grid { gap: 10px; }
  .lb-prev { left: 8px; }
  .lb-next { right: 8px; }
  .lightbox figure { padding: 64px 10px 56px; }
}
</style>
</head>

<body>

<a class="skip-link" href="#main">Перейти до змісту</a>

<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="index.html#home" aria-label="Звягель Туристичний — головна сторінка">
      <span class="brand-mark"><svg class="icon" aria-hidden="true"><use href="icons.svg#i-compass"/></svg></span>
      <span class="brand-name">
        ЗВЯГЕЛЬ
        <span>ТУРИСТИЧНИЙ</span>
      </span>
    </a>
    <a class="btn btn--light btn--sm" id="back-link" href="index.html">
      <svg class="icon" aria-hidden="true"><use href="icons.svg#i-arrow-left"/></svg> <span id="back-text">На головну</span>
    </a>
  </div>
</header>

<main id="main">

  <noscript><p class="noscript-note">Щоб побачити цей матеріал, увімкніть JavaScript у браузері.</p></noscript>

  <!-- Сюди скрипт підставляє матеріал; до цього часу — скелетон -->
  <div id="article" aria-busy="true">
    <section class="hero on-dark article-hero" aria-hidden="true">
      <div class="container hero-inner skeleton">
        <div class="hero-text">
          <div class="sk sk-line" style="width:38%"></div>
          <div class="sk sk-title" style="height:46px;width:92%;margin:18px 0"></div>
          <div class="sk sk-line"></div>
          <div class="sk sk-line short"></div>
        </div>
        <div class="hero-photo"><div class="sk" style="width:100%;height:100%;border-radius:0"></div></div>
      </div>
    </section>
  </div>

  <section class="page-section alt" id="related" aria-labelledby="related-title" hidden>
    <div class="container">
      <div class="section-heading">
        <div class="heading-copy">
          <p class="eyebrow">Продовжте знайомство</p>
          <h2 id="related-title">Читайте також</h2>
        </div>
        <a class="btn btn--outline" id="related-all" href="catalog.html">Усі матеріали <svg class="icon" aria-hidden="true"><use href="icons.svg#i-arrow"/></svg></a>
      </div>
      <div id="related-list" class="cards"></div>
    </div>
  </section>

  <section class="contact on-dark" id="contacts" aria-labelledby="contact-heading">
    <div class="container contact-layout">
      <div class="contact-main">
        <p class="eyebrow">Плануйте свою подорож</p>
        <h2 id="contact-heading">Зв’яжіться з нами</h2>
        <p id="contact-intro">Звертайтеся до туристичного центру за інформацією про маршрути, культурні пам’ятки, проєкти та екскурсії Звягеля.</p>

        <div class="contact-list">
          <div class="contact-item">
            <span class="ico"><svg class="icon" aria-hidden="true"><use href="icons.svg#i-phone"/></svg></span>
            <div><strong>Телефон центру</strong><a id="contact-phone" class="js-phone" href="tel:+380673004470">+38 067 300 4470</a></div>
          </div>
          <div class="contact-item">
            <span class="ico"><svg class="icon" aria-hidden="true"><use href="icons.svg#i-mail"/></svg></span>
            <div><strong>Електронна пошта</strong><a id="contact-email" href="mailto:tic.zvyagel@gmail.com">tic.zvyagel@gmail.com</a></div>
          </div>
          <div class="contact-item contact-item--wide">
            <span class="ico"><svg class="icon" aria-hidden="true"><use href="icons.svg#i-pin"/></svg></span>
            <div><strong>Адреса</strong><span class="val" id="contact-address">вул. Героїв Майдану, 13, Звягель</span></div>
          </div>
          <div class="contact-item contact-item--wide">
            <span class="ico"><svg class="icon" aria-hidden="true"><use href="icons.svg#i-clock"/></svg></span>
            <div><strong>Графік роботи</strong><span class="val" id="contact-hours">Пн–Пт, 09:00–18:00</span></div>
          </div>
        </div>
      </div>

      <div class="contact-card">
        <p class="eyebrow">Звягельський туристичний центр</p>
        <h3>Маєте запитання?</h3>
        <p id="contact-card-text">Зателефонуйте до туристичного центру, щоб уточнити інформацію про матеріал або спланувати подорож до Звягеля.</p>
        <div class="contact-card-actions">
          <a class="btn js-phone" id="contact-call" href="tel:+380673004470"><svg class="icon" aria-hidden="true"><use href="icons.svg#i-phone"/></svg> <span>Зателефонувати</span></a>
          <div class="social-links">
            <p class="social-label">Ми в соціальних мережах</p>
            <a class="social-link" id="contact-facebook" href="https://www.facebook.com/zviaheltouristcentre/"
               target="_blank" rel="noopener noreferrer">Facebook <svg class="icon" aria-hidden="true"><use href="icons.svg#i-arrow-up-right"/></svg></a>
            <a class="social-link" id="contact-instagram" href="https://www.instagram.com/zviahel_tourist_centr/"
               target="_blank" rel="noopener noreferrer">Instagram <svg class="icon" aria-hidden="true"><use href="icons.svg#i-arrow-up-right"/></svg></a>
          </div>
          <div class="social-links social-links--grid">
            <p class="social-label">Музеї та установи Звягеля</p>
            <a class="social-link" href="https://linktr.ee/zviahel_tourist_centr" target="_blank" rel="noopener noreferrer" aria-label="Туристичний центр — усі посилання (Linktree)">Туристичний центр <svg class="icon" aria-hidden="true"><use href="icons.svg#i-arrow-up-right"/></svg></a>
            <a class="social-link" href="https://linktr.ee/kraieznavchyi_museum" target="_blank" rel="noopener noreferrer" aria-label="Краєзнавчий музей — усі посилання (Linktree)">Краєзнавчий музей <svg class="icon" aria-hidden="true"><use href="icons.svg#i-arrow-up-right"/></svg></a>
            <a class="social-link" href="https://linktr.ee/MuzeiKosachivDrahomanovykh" target="_blank" rel="noopener noreferrer" aria-label="Музей Косачів-Драгоманових — усі посилання (Linktree)">Музей Косачів-Драгоманових <svg class="icon" aria-hidden="true"><use href="icons.svg#i-arrow-up-right"/></svg></a>
            <a class="social-link" href="https://linktr.ee/zviahel.lesyaukrainka" target="_blank" rel="noopener noreferrer" aria-label="Музей Лесі Українки — усі посилання (Linktree)">Музей Лесі Українки <svg class="icon" aria-hidden="true"><use href="icons.svg#i-arrow-up-right"/></svg></a>
          </div>
        </div>
      </div>
    </div>
  </section>

</main>

<footer class="footer">
  <div class="container footer-row">
    <div>© <span id="year"></span> Звягель Туристичний</div>
    <div><a href="index.html#home">На головну</a></div>
  </div>
</footer>

<button id="backTop" class="back-top" type="button" aria-label="Повернутися вгору">
  <svg class="icon" aria-hidden="true"><use href="icons.svg#i-up"/></svg>
</button>

<dialog id="lightbox" class="lightbox" aria-label="Перегляд фотографії">
  <button class="lb-btn lb-close" id="lb-close" type="button" aria-label="Закрити" autofocus><svg class="icon" aria-hidden="true"><use href="icons.svg#i-close"/></svg></button>
  <button class="lb-btn lb-prev" id="lb-prev" type="button" aria-label="Попереднє фото"><svg class="icon" aria-hidden="true"><use href="icons.svg#i-chevron-left"/></svg></button>
  <figure>
    <img id="lb-image" alt="">
    <figcaption id="lb-caption"></figcaption>
  </figure>
  <button class="lb-btn lb-next" id="lb-next" type="button" aria-label="Наступне фото"><svg class="icon" aria-hidden="true"><use href="icons.svg#i-chevron-right"/></svg></button>
</dialog>

<script>
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const { $, el, icon, pick, safeHttps, formatDate, formatPrice, makePhone, parseDate, enc, SECTIONS } = ZV;

  const root = $("article");
  const params = new URLSearchParams(location.search);
  const rawType = (params.get("type") || "tours").toLowerCase();
  const id = (params.get("id") || "").trim();

  // type — ключ у ZV.SECTIONS (tour, place, news, project); у посиланнях — множина (tours, places…)
  const type = ZV.typeByKey(rawType) || (Object.hasOwn(SECTIONS, rawType) ? rawType : "");
  const cfg = type && SECTIONS[type].detail ? SECTIONS[type] : null;
  const catalogUrl = cfg ? "catalog.html?section=" + cfg.key : "catalog.html";

  const text = value => String(value === undefined || value === null ? "" : value).trim();
  const flat = value => text(value).replace(/\s+/g, " ");
  const paragraphs = value => text(value).split(/\n{2,}/).map(part => part.trim()).filter(Boolean);

  const LABELS = {
    tour:    { related: "Інші екскурсії", cta: "Записатися на екскурсію", intro: "Хочете відвідати цю екскурсію? Зателефонуйте до Звягельського туристичного центру й уточніть дату, кількість учасників і вартість." },
    place:   { related: "Інші цікавинки", cta: "Зв’язатися з нами" },
    news:    { related: "Читайте також", cta: "Зв’язатися з нами" },
    project: { related: "Інші проєкти", cta: "Зв’язатися з нами" }
  };

  // номер для запису на екскурсію (див. applyBooking); оголошено тут, бо кеш може викликати applyBooking синхронно
  let bookingPhone = "";
  const DEFAULT_CARD_TEXT = "Зателефонуйте до туристичного центру, щоб уточнити інформацію про матеріал або спланувати подорож до Звягеля.";

  ZV.init();
  ZV.loadDoc("contacts", data => { ZV.applyContacts(data); applyBooking(); });

  if (cfg) {
    $("back-link").href = catalogUrl;
    $("back-text").textContent = cfg.plural;
  }

  /* ================= <head>: SEO, соцмережі, структуровані дані ================= */

  function setTag(selector, create, value) {
    let node = document.querySelector(selector);
    if (!value) { if (node) node.remove(); return; }
    if (!node) { node = create(); document.head.appendChild(node); }
    node.setAttribute("content", value);
  }

  const setOg = (property, value) => setTag('meta[property="' + property + '"]', () => {
    const meta = document.createElement("meta");
    meta.setAttribute("property", property);
    return meta;
  }, value);

  const setRobots = value => setTag('meta[name="robots"]', () => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    return meta;
  }, value);

  // Локальні частини дати: toISOString() у Києві зсунув би «29.10» на «28.10» (опівніч за місцевим часом = вчора за UTC)
  function isoDate(value) {
    const time = parseDate(value);
    if (!time) return "";
    const date = new Date(time);
    const pad = number => String(number).padStart(2, "0");
    return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
  }

  function structuredData(data, ctx) {
    const base = { "@context": "https://schema.org", name: ctx.title, description: ctx.description, url: ctx.url };
    if (ctx.images.length) base.image = ctx.images;
    const provider = { "@type": "TouristInformationCenter", name: "Звягель Туристичний", url: ZV.SITE_URL };

    if (type === "tour") return { ...base, "@type": "TouristTrip", provider };
    if (type === "place") {
      const place = { ...base, "@type": "TouristAttraction" };
      if (ctx.address) place.address = { "@type": "PostalAddress", streetAddress: ctx.address, addressLocality: "Звягель", addressCountry: "UA" };
      return place;
    }
    if (type === "news") {
      const article = { ...base, "@type": "NewsArticle", headline: ctx.title, publisher: { "@type": "Organization", name: "Звягель Туристичний", url: ZV.SITE_URL } };
      const published = isoDate(data.date) || isoDate(plainDate(data.createdAt));
      if (published) article.datePublished = published;
      return article;
    }
    return { ...base, "@type": "CreativeWork", publisher: provider };
  }

  // createdAt із Firestore приходить як Timestamp — для JSON-LD потрібен ISO-рядок
  const plainDate = value => (value && typeof value.toDate === "function" ? value.toDate().toISOString() : text(value));

  function applySeo(data, ctx) {
    const description = flat(ctx.lead || ctx.main || ctx.title).slice(0, 155);
    const url = ZV.SITE_URL + "article.html?type=" + enc(cfg.key) + "&id=" + enc(id);
    const fullTitle = ctx.title + " — Звягель Туристичний";

    ZV.setMeta({ title: fullTitle, description, path: "article.html?type=" + enc(cfg.key) + "&id=" + enc(id) });
    setRobots("index, follow");
    setOg("og:title", fullTitle);
    setOg("og:description", description);
    setOg("og:url", url);
    setOg("og:type", type === "news" ? "article" : "website");
    setOg("og:image", ctx.images[0] || (ctx.videos[0] && ctx.videos[0].thumb) || "");

    $("ld-json").textContent = JSON.stringify(
      structuredData(data, { title: ctx.title, description, url, images: ctx.images.slice(0, 4), address: text(data.address) })
    );
  }

  /* ================= Перегляд фото ================= */

  const box = $("lightbox");
  let photos = [];
  let current = 0;

  function showPhoto(index) {
    if (!photos.length) return;
    current = (index + photos.length) % photos.length;
    $("lb-image").src = photos[current].url;
    $("lb-image").alt = photos[current].alt;
    $("lb-caption").textContent = photos[current].alt + " · " + (current + 1) + " / " + photos.length;
    const many = photos.length > 1;
    $("lb-prev").hidden = !many;
    $("lb-next").hidden = !many;
  }

  function openPhoto(index) {
    showPhoto(index);
    if (!box.open) {
      box.showModal();
      document.documentElement.classList.add("lock");
    }
  }

  box.addEventListener("close", () => {
    document.documentElement.classList.remove("lock");
    $("lb-image").removeAttribute("src");
  });
  // клік по тлу або по порожньому місцю навколо фото
  box.addEventListener("click", event => {
    if (event.target === box || event.target.tagName === "FIGURE") box.close();
  });
  $("lb-close").addEventListener("click", () => box.close());
  $("lb-prev").addEventListener("click", () => showPhoto(current - 1));
  $("lb-next").addEventListener("click", () => showPhoto(current + 1));

  box.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") showPhoto(current - 1);
    if (event.key === "ArrowRight") showPhoto(current + 1);
  });

  let touchStart = null;
  box.addEventListener("touchstart", event => {
    touchStart = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  }, { passive: true });
  box.addEventListener("touchend", event => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) showPhoto(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ================= Будівельні блоки ================= */

  function photoButton(index, eager) {
    const button = el("button", "photo-open");
    button.type = "button";
    button.setAttribute("aria-label", "Збільшити фото " + (index + 1));
    const image = document.createElement("img");
    image.src = photos[index].url;
    image.alt = photos[index].alt;
    image.decoding = "async";
    if (eager) image.fetchPriority = "high";
    else image.loading = "lazy";
    button.appendChild(image);
    button.addEventListener("click", () => openPhoto(index));
    return button;
  }

  /* Відео: показуємо обкладинку, а сам плеєр (YouTube/Vimeo) вантажимо лише після кліку —
     сторінка швидка, а відвідувача не відстежують, поки він не натисне «Відтворити». */
  function videoItem(video, label) {
    const item = el("figure", "video-item");
    const frame = el("div", "video-frame");

    const play = el("button", "video-play");
    play.type = "button";
    play.setAttribute("aria-label", "Відтворити відео: " + label);
    if (video.thumb) {
      const cover = document.createElement("img");
      cover.src = video.thumb;
      cover.alt = "";
      cover.loading = "lazy";
      cover.decoding = "async";
      cover.referrerPolicy = "no-referrer";
      cover.onerror = () => cover.remove();          // немає обкладинки — лишається темне тло
      play.appendChild(cover);
    }
    const badge = el("span", "video-badge");
    badge.appendChild(icon("play"));
    play.append(badge, el("span", "video-chip", video.label));

    play.addEventListener("click", () => {
      const player = document.createElement("iframe");
      player.src = video.embed;
      player.title = label;
      player.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
      player.allowFullscreen = true;
      player.referrerPolicy = "strict-origin-when-cross-origin";
      frame.replaceChildren(player);
      player.focus();
    });
    frame.appendChild(play);

    const caption = el("figcaption", "video-caption");
    const link = linkButton("Дивитися на " + video.label, video.watch, "", "arrow-up-right", true);
    link.appendChild(el("span", "sr-only", " (відкриється в новій вкладці)"));
    caption.append(document.createTextNode("Не відтворюється? "), link);

    item.append(frame, caption);
    return item;
  }

  /* Facebook: оригінал допису показується одразу — віджет вантажиться, щойно блок наближається
     до екрана (з запасом у 800 px, тож відвідувач бачить уже готовий допис).
     SDK підключається один раз на сторінку. Якщо його заблоковано (блокувальник реклами,
     захист від стеження) або допис недоступний — показуємо посилання на оригінал. */
  let facebookSdk = null;
  function loadFacebookSdk() {
    if (facebookSdk) return facebookSdk;
    facebookSdk = new Promise((resolve, reject) => {
      if (window.FB && window.FB.XFBML) { resolve(window.FB); return; }
      if (!document.getElementById("fb-root")) {
        const root = document.createElement("div");
        root.id = "fb-root";
        document.body.appendChild(root);
      }
      const script = document.createElement("script");
      const timer = setTimeout(() => { script.remove(); reject(new Error("timeout")); }, 12000);
      window.fbAsyncInit = () => {
        clearTimeout(timer);
        try { window.FB.init({ xfbml: false, version: "v25.0" }); resolve(window.FB); } catch (error) { reject(error); }
      };
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = "https://connect.facebook.net/uk_UA/sdk.js";
      script.onerror = () => { clearTimeout(timer); script.remove(); reject(new Error("blocked")); };
      document.head.appendChild(script);
    });
    facebookSdk.catch(() => { facebookSdk = null; });       // після збою можна спробувати ще раз
    return facebookSdk;
  }

  function whenNearViewport(node, callback) {
    if (!("IntersectionObserver" in window)) { callback(); return; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); callback(); }
    }, { rootMargin: "800px 0px" });
    observer.observe(node);
  }

  function facebookItem(post, label) {
    const item = el("div", "social-embed");
    const frame = el("div", "social-frame");
    frame.setAttribute("role", "group");
    frame.setAttribute("aria-label", label);
    const isVideo = post.kind === "video";

    // Підпис із посиланням на оригінал — під віджетом (у запасному варіанті таке посилання є в самій картці)
    const caption = el("p", "social-caption");
    const original = linkButton("Відкрити оригінал у Facebook", post.url, "", "arrow-up-right", true);
    original.appendChild(el("span", "sr-only", " (відкриється в новій вкладці)"));
    caption.append(document.createTextNode("Не відображається? "), original);

    function showFallback(problem) {
      caption.hidden = true;
      frame.classList.remove("is-live");
      frame.removeAttribute("aria-busy");
      const card = el("div", "social-facade");
      const badge = el("span", "social-badge");
      badge.appendChild(icon("facebook"));
      card.append(
        badge,
        el("h3", "", isVideo ? "Відео опубліковано у Facebook" : "Допис опубліковано у Facebook"),
        el("p", "social-error", problem)
      );

      const actions = el("div", "social-actions");
      const retry = el("button", "btn");
      retry.type = "button";
      retry.append(document.createTextNode("Спробувати ще раз"), icon("arrow"));
      retry.addEventListener("click", () => { retry.disabled = true; mount(); });
      const open = linkButton(isVideo ? "Дивитися у Facebook" : "Відкрити у Facebook", post.url, "btn btn--outline", "arrow-up-right", true);
      open.appendChild(el("span", "sr-only", " (відкриється в новій вкладці)"));
      actions.append(retry, open);
      card.appendChild(actions);
      frame.replaceChildren(card);
    }

    function mount() {
      caption.hidden = false;
      frame.classList.add("is-live");
      frame.setAttribute("aria-busy", "true");

      const status = el("p", "social-status", "Завантажуємо " + (isVideo ? "відео" : "допис") + " з Facebook…");
      status.setAttribute("role", "status");
      const live = el("div", "social-live");
      frame.replaceChildren(status, live);

      loadFacebookSdk().then(FB => {
        const width = Math.round(Math.min(750, Math.max(350, frame.getBoundingClientRect().width)));
        const box = document.createElement("div");
        box.className = isVideo ? "fb-video" : "fb-post";
        box.dataset.href = post.url;
        box.dataset.width = String(width);
        if (isVideo) { box.dataset.allowfullscreen = "true"; box.dataset.showText = "false"; }
        else box.dataset.showText = "true";
        live.appendChild(box);
        FB.XFBML.parse(live);

        // Facebook сам не повідомляє про збій — чекаємо ознаку «віджет намальовано» не довше 12 с
        const started = Date.now();
        const watch = setInterval(() => {
          if (!frame.isConnected) { clearInterval(watch); return; }
          if (box.getAttribute("fb-xfbml-state") === "rendered") {
            clearInterval(watch);
            status.remove();
            frame.removeAttribute("aria-busy");
          } else if (Date.now() - started > 12000) {
            clearInterval(watch);
            showFallback("Не вдалося показати " + (isVideo ? "відео" : "допис") + " тут. Можливо, він не публічний або його вилучено, чи браузер блокує віджети Facebook.");
          }
        }, 300);
      }).catch(() => {
        showFallback("Не вдалося підключитися до Facebook. Можливо, браузер або блокувальник реклами не дозволяє його віджети.");
      });
    }

    // Стартуємо вже після того, як блок потрапив у документ
    frame.classList.add("is-live");
    frame.appendChild(el("p", "social-status", "Завантажуємо " + (isVideo ? "відео" : "допис") + " з Facebook…"));
    item.append(frame, caption);
    setTimeout(() => whenNearViewport(item, mount), 0);
    return item;
  }

  function fact(iconName, label, value) {
    const node = el("div", "fact");
    const symbol = el("span", "fact-icon");
    symbol.appendChild(icon(iconName));
    const body = el("div");
    body.append(el("div", "fact-label", label), el("div", "fact-value", value));
    node.append(symbol, body);
    return node;
  }

  // Окремий номер для запису — лише коли він відрізняється від номера центру.
  // Тоді кнопка в картці веде саме на нього; інакше не дублюємо той самий номер.
  // Викликається і після відмальовування матеріалу, і після завантаження контактів (що прийде пізніше).
  function applyBooking() {
    const call = $("contact-call"), note = $("contact-card-text"), center = $("contact-phone");
    if (!call || !note || !center) return;
    const centerDigits = (center.textContent || "").replace(/\D/g, "");
    const own = bookingPhone && bookingPhone.replace(/\D/g, "") !== centerDigits;
    call.classList.toggle("js-phone", !own);       // щоб загальний номер центру не перезаписав цей
    call.href = "tel:" + (own ? bookingPhone : makePhone(center.textContent) || center.textContent.replace(/[^\d+]/g, ""));
    call.querySelector("span").textContent = own ? "Записатися: " + formatPhone(bookingPhone) : "Зателефонувати";
    note.textContent = own
      ? "Для запису на цю екскурсію зателефонуйте за номером нижче. З інших питань звертайтеся до центру — його номер у контактах."
      : DEFAULT_CARD_TEXT;
  }

  // +380673004470 → +38 067 300 4470 (як у контактах центру); інші формати лишаються як є
  function formatPhone(phone) {
    const digits = String(phone).replace(/\D/g, "");
    return /^380\d{9}$/.test(digits) ? `+38 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}` : String(phone);
  }

  function linkButton(label, href, className, iconName, external) {
    const link = el("a", className);
    link.href = href;
    if (external) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    link.append(document.createTextNode(label));
    if (iconName) link.appendChild(icon(iconName));
    return link;
  }

  function parseRoute(data) {
    let stops = data.route || data.stops || [];
    if (typeof stops === "string") stops = stops.split(/\n+/);
    if (!Array.isArray(stops)) return [];

    return stops.map((stop, index) => {
      if (typeof stop === "string") {
        const [title, ...rest] = stop.split("|");
        return { title: text(title), description: text(rest.join("|")) };
      }
      if (stop && typeof stop === "object") {
        return { title: text(stop.title || stop.name) || "Зупинка " + (index + 1), description: text(stop.description || stop.text) };
      }
      return null;
    }).filter(stop => stop && (stop.title || stop.description));
  }

  function shareButton() {
    const button = el("button", "btn btn--outline");
    button.type = "button";
    const label = el("span", "", "Поділитися");
    label.setAttribute("aria-live", "polite");
    button.append(icon("share"), label);

    let timer = 0;
    button.addEventListener("click", async () => {
      const shareData = { title: document.title, url: location.href };
      if (navigator.share) {
        try { await navigator.share(shareData); } catch { /* користувач закрив вікно */ }
        return;
      }
      try {
        await navigator.clipboard.writeText(location.href);
        label.textContent = "Посилання скопійовано";
        clearTimeout(timer);
        timer = setTimeout(() => { label.textContent = "Поділитися"; }, 2500);
      } catch {
        window.prompt("Скопіюйте посилання:", location.href);
      }
    });
    return button;
  }

  /* ================= Стани: помилка ================= */

  function showState(title, message, retry) {
    document.title = title + " — Звягель Туристичний";
    setRobots("noindex, follow");
    $("related").hidden = true;
    root.removeAttribute("aria-busy");

    const panel = el("div", "state");
    const symbol = el("div", "state-icon");
    symbol.appendChild(icon("alert"));
    const actions = el("div", "state-actions");

    if (retry) {
      const again = el("button", "btn", "Спробувати ще раз");
      again.type = "button";
      again.addEventListener("click", retry);
      actions.appendChild(again);
    }
    actions.appendChild(linkButton(cfg ? "До розділу «" + cfg.plural + "»" : "На головну",
      cfg ? catalogUrl : "index.html", "btn btn--outline"));

    panel.append(symbol, el("h1", "", title), el("p", "", message), actions);
    const wrap = el("div", "container state-wrap");
    wrap.appendChild(panel);
    root.replaceChildren(wrap);
  }

  /* ================= Рендер матеріалу ================= */

  function render(data) {
    const title = text(pick(data, "title", "name")) || "Без назви";
    const images = [...new Set(
      [pick(data, "image", "mainImage", "photo"), ...(Array.isArray(data.images) ? data.images : [])].map(safeHttps).filter(Boolean)
    )];
    photos = images.map((url, index) => ({ url, alt: title + " — фото " + (index + 1) }));

    // Основний текст: повний (body) → опис → решта. Вступ — короткий підзаголовок/анонс; дублікати прибираємо.
    const main = text(pick(data, "body", "details", "fullDescription", "longDescription", "description", "content", "summary"));
    let lead = text(pick(data, "subtitle", "shortDescription", "summary"));
    if (!lead && text(data.body) && text(data.description)) lead = text(data.description);
    if (flat(lead) === flat(main)) lead = "";

    const videos = ZV.parseVideos(data.videos);
    // typeof — на випадок, коли браузер ще тримає у кеші старий site.js без parseFacebook
    const facebookPost = type === "news" && typeof ZV.parseFacebook === "function" ? ZV.parseFacebook(data.facebook) : null;
    const ownPhone = makePhone(pick(data, "phone", "booking"));
    const bookingNote = text(data.booking).replace(/\+?[\d\s().-]{9,}/g, "").trim().length >= 8 ? text(data.booking) : "";
    const mapLink = safeHttps(pick(data, "mapLink", "map"));
    const externalLink = safeHttps(pick(data, "link", "url"));
    const labels = LABELS[type];

    /* --- Головний блок --- */
    const hero = el("section", "hero on-dark article-hero");
    const inner = el("div", "container hero-inner");
    const heroText = el("div", "hero-text");

    const crumbs = el("ol", "crumbs");
    const crumb = (content, href) => {
      const item = el("li");
      if (href) item.appendChild(linkButton(content, href, ""));
      else { item.textContent = content; item.setAttribute("aria-current", "page"); }
      return item;
    };
    const nav = el("nav");
    nav.setAttribute("aria-label", "Навігація");
    crumbs.append(crumb("Головна", "index.html#home"), crumb(cfg.plural, catalogUrl), crumb(title));
    nav.appendChild(crumbs);

    heroText.append(nav, el("p", "eyebrow", cfg.plural), el("h1", "", title));
    if (lead) heroText.appendChild(el("p", "hero-lead", lead.length > 900 ? lead.slice(0, 899).trimEnd() + "…" : lead));

    const actions = el("div", "hero-actions");
    actions.append(
      linkButton(labels.cta, "#contacts", "btn", "arrow-down"),
      linkButton("Усі: " + cfg.plural, catalogUrl, "btn btn--light")
    );
    heroText.appendChild(actions);

    const photo = el("div", "hero-photo");
    if (images.length) {
      const first = photoButton(0, true);
      first.firstChild.onerror = () => { photo.replaceChildren(placeholderBlock()); };
      photo.appendChild(first);
      if (images.length > 1) {
        const badge = el("span", "photo-badge", "1 / " + images.length);
        badge.insertBefore(icon("image"), badge.firstChild);
        photo.appendChild(badge);
      }
    } else {
      photo.appendChild(placeholderBlock());
    }
    inner.append(heroText, photo);
    hero.appendChild(inner);

    function placeholderBlock() {
      const block = el("div", "placeholder");
      block.append(
        icon(cfg.icon),
        el("span", "placeholder-title", "Фото відсутнє"),
        el("span", "placeholder-hint", "Відвідайте інші вкладки сайту або зв’яжіться з нами")
      );
      return block;
    }

    /* --- Ключові факти --- */
    const facts = el("div", "facts");
    if (type === "tour") {
      facts.append(
        fact("clock", "Тривалість", text(data.duration) || "Уточнюйте"),
        fact("users", "Формат", text(data.format) || "За домовленістю"),
        fact("ticket", "Вартість", formatPrice(data.price) || "Уточнюйте"),
        fact("pin", "Місце початку", text(pick(data, "startPoint", "address")) || "Уточнюйте")
      );
    } else if (type === "place") {
      if (text(data.address)) facts.appendChild(fact("pin", "Адреса", text(data.address)));
      const hours = text(pick(data, "hours", "schedule"));
      if (hours) facts.appendChild(fact("clock", "Графік відвідування", hours));
    } else if (type === "news" && text(data.date)) {
      facts.appendChild(fact("calendar", "Дата публікації", formatDate(data.date)));
    }

    /* --- Опис і бічна картка --- */
    const textSection = el("section", "page-section alt");
    const grid = el("div", "container content-grid");
    const body = el("article", "description");
    body.append(el("p", "eyebrow", type === "tour" ? "Досвід і враження" : "Дізнайтеся більше"));
    body.append(el("h2", "", { tour: "Про екскурсію", place: "Про локацію", news: "Деталі новини", project: "Про проєкт" }[type]));

    const parts = paragraphs(main);
    if (parts.length) parts.forEach(part => body.appendChild(el("p", "", part)));
    else body.appendChild(el("p", "", facebookPost
      ? "Цей матеріал опубліковано у Facebook — перегляньте його нижче."
      : "Детальний опис цього матеріалу незабаром буде додано."));
    if (externalLink) body.appendChild(linkButton("Детальніше на сайті", externalLink, "btn btn--outline", "arrow-up-right", true));
    const audioLink = safeHttps(pick(data, "audioGuideUrl", "audioUrl"));
    if (audioLink && audioLink !== externalLink) body.appendChild(linkButton("Слухати аудіогід", audioLink, "btn btn--outline", "arrow-up-right", true));

    const side = el("aside", "info-panel sidebar");
    const sideIcon = el("div", "side-icon");
    sideIcon.appendChild(icon(cfg.icon));
    side.append(sideIcon, el("h3", "", "Відкрийте Звягель"),
      el("p", "", "Дізнавайтеся більше про історію, культурну спадщину, туристичні маршрути та цікаві місця Звягеля."));

    if (type === "tour" && ownPhone) {
      const phoneRow = el("p", "side-phone");
      phoneRow.appendChild(icon("phone"));
      phoneRow.appendChild(linkButton(formatPhone(ownPhone), "tel:" + ownPhone, ""));
      side.appendChild(phoneRow);
    }
    if (type === "tour" && bookingNote) side.appendChild(el("p", "side-note", bookingNote));

    const sideActions = el("div", "side-actions");
    sideActions.appendChild(linkButton(labels.cta.replace("Записатися на екскурсію", "Записатися"), "#contacts", "btn", "arrow-down"));
    if (mapLink) sideActions.appendChild(linkButton("Відкрити на карті", mapLink, "btn btn--outline", "arrow-up-right", true));
    sideActions.appendChild(shareButton());
    side.appendChild(sideActions);

    grid.append(body, side);
    textSection.appendChild(grid);

    /* --- Складання сторінки --- */
    const blocks = [hero];
    if (facts.childNodes.length) {
      const factsSection = el("section", "facts-section");
      const factsBox = el("div", "container");
      factsBox.appendChild(facts);
      factsSection.appendChild(factsBox);
      blocks.push(factsSection);
    }
    blocks.push(textSection);

    // Фони секцій чергуються: текст — сірий, далі білий/сірий/білий…
    let gray = true;
    const nextSection = () => { gray = !gray; return el("section", "page-section" + (gray ? " alt" : "")); };

    if (facebookPost) {
      const section = nextSection();
      section.id = "facebook";
      const container = el("div", "container");
      const isVideo = facebookPost.kind === "video";
      container.append(
        el("p", "eyebrow", "Допис у соцмережі"),
        el("h2", "", isVideo ? "Відео у Facebook" : "Оригінал у Facebook"),
        facebookItem(facebookPost, title + (isVideo ? " — відео у Facebook" : " — допис у Facebook"))
      );
      section.appendChild(container);
      blocks.push(section);
    }

    if (videos.length) {
      const section = nextSection();
      section.id = "videos";
      const container = el("div", "container");
      const grid = el("div", "video-grid" + (videos.length === 1 ? " is-single" : ""));
      videos.forEach((video, index) => {
        grid.appendChild(videoItem(video, title + " — відео" + (videos.length > 1 ? " " + (index + 1) : "")));
      });
      container.append(el("p", "eyebrow", "Дивіться на відео"), el("h2", "", "Відео"), grid);
      section.appendChild(container);
      blocks.push(section);
    }

    const stops = parseRoute(data);
    if (stops.length) {
      const section = nextSection();
      const container = el("div", "container");
      const list = el("ol", "route-list");
      stops.forEach((stop, index) => {
        const item = el("li", "route-stop");
        const details = el("div");
        details.appendChild(el("div", "route-title", stop.title));
        if (stop.description) details.appendChild(el("p", "route-description", stop.description));
        item.append(el("div", "route-number", index + 1), details);
        list.appendChild(item);
      });
      container.append(el("p", "eyebrow", "Крок за кроком"), el("h2", "", "Маршрут"), list);
      section.appendChild(container);
      blocks.push(section);
    }

    if (images.length > 1) {                       // одне фото вже є в головному блоці — дублювати його не потрібно
      const section = nextSection();
      const container = el("div", "container");
      const grid = el("div", "photo-grid");
      images.forEach((url, index) => {
        const item = el("div", "photo-item");
        const button = photoButton(index, false);
        button.firstChild.onerror = () => item.remove();
        item.appendChild(button);
        grid.appendChild(item);
      });
      container.append(el("p", "eyebrow", "Атмосфера міста"), el("h2", "", "Фотогалерея"), grid);
      section.appendChild(container);
      blocks.push(section);
    }

    root.replaceChildren(...blocks);
    root.removeAttribute("aria-busy");
    $("related").classList.toggle("alt", !gray);    // не зливається з попередньою секцією

    /* --- Контакти під конкретний матеріал --- */
    $("contact-heading").textContent = type === "tour" ? "Записатися на екскурсію" : "Зв’яжіться з нами";
    if (labels.intro) $("contact-intro").textContent = labels.intro;

    bookingPhone = type === "tour" ? ownPhone : "";
    applyBooking();

    applySeo(data, { title, lead, main, images, videos });
    showRelated();
  }

  /* ================= Схожі матеріали ================= */

  function showRelated() {
    const section = $("related");
    ZV.loadCollection(type, {
      limit: 4,
      onData: items => {
        const others = items.filter(item => item.id !== id).slice(0, 3);
        if (!others.length) { section.hidden = true; return; }
        $("related-title").textContent = LABELS[type].related;
        $("related-all").href = catalogUrl;
        $("related-list").replaceChildren(...others.map(item => ZV.buildCard(type, item)));
        section.hidden = false;
      }
    });
  }

  /* ================= Завантаження ================= */

  async function load() {
    if (!cfg) {
      showState("Невідомий розділ", "У посиланні вказано розділ, якого не існує. Поверніться на головну й відкрийте матеріал ще раз.");
      return;
    }
    if (!id) {
      showState("Матеріал не вказано", "У посиланні немає ідентифікатора запису. Поверніться до розділу й відкрийте потрібний матеріал ще раз.");
      return;
    }

    try {
      const snapshot = await ZV.getDb().collection(cfg.collection).doc(id).get();
      const data = snapshot.exists ? snapshot.data() : null;

      if (!data || data.published !== true) {
        showState("Матеріал не знайдено", "Цього матеріалу немає або його ще не опубліковано. Перевірте посилання або поверніться до розділу.");
        return;
      }
      render(data);
    } catch (error) {
      // Правила Firestore не відрізняють «не існує» від «не опубліковано»: обидва випадки — permission-denied.
      if (error && error.code === "permission-denied") {
        showState("Матеріал не знайдено", "Цього матеріалу немає або його ще не опубліковано. Перевірте посилання або поверніться до розділу.");
        return;
      }
      console.error("Firestore/" + cfg.collection + ":", error);
      showState("Не вдалося відкрити сторінку", "Перевірте інтернет-з’єднання й спробуйте ще раз.",
        window.firebase ? load : () => location.reload());
    }
  }

  load();
});
</script>
</body>
</html>
