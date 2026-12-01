import { BRAND } from '../config/brand.js';
import { COLLECTIONS } from '../data/collections.js';
import { PRODUCTS } from '../data/products.js';
import { esc, img, icon } from '../core/util.js';
import { productCard } from '../components/productCard.js';
import { setMeta } from '../core/seo.js';

export const featuredGrid = (tab = 'all') => {
  const pool = tab === 'all' ? PRODUCTS.filter((p) => p.featured) : PRODUCTS.filter((p) => p.collection === tab);
  const list = pool.slice(0, 9);
  const editorial = list.length >= 5;
  return `<div class="feat-grid ${editorial ? 'is-editorial' : ''}">${list.map((p, i) => productCard(p, { variant: editorial && i === 0 ? 'feature' : i % 3 === 1 ? 'tall' : '', sizes: editorial && i === 0 ? '(min-width:900px) 50vw, 100vw' : '(min-width:900px) 25vw, 50vw' })).join('')}</div>`;
};

export function home() {
  const h = BRAND.hero, s = BRAND.story;
  setMeta({ title: null, image: '/assets/img/hero-960.webp' });
  const count = (id) => PRODUCTS.filter((p) => p.collection === id).length;
  const tile = (c, i) => `<a class="ctile t${i + 1}" href="/shop/${c.id}">
      ${img(c.image, { sizes: i === 0 ? '(min-width:900px) 42vw, 100vw' : '(min-width:900px) 34vw, 50vw' })}
      <span class="ctile-meta"><span class="num">0${i + 1}</span><b>${esc(c.name)}</b><small>${count(c.id)} pieces</small></span>
      <span class="ctile-go" aria-hidden="true">${icon('arrow')}</span></a>`;
  const isNew = PRODUCTS.filter((p) => p.isNew);
  return `
  <section class="hero" aria-labelledby="hero-h">
    <div class="hero-copy">
      <p class="eyebrow">${h.eyebrow}</p>
      <h1 id="hero-h">${h.title.map((l) => (l === h.accent ? `<em>${l}</em>` : `<span>${l}</span>`)).join('')}</h1>
      <p class="lede">${h.lede}</p>
      <div class="hero-cta"><a class="btn btn-ink" href="${h.cta.href}">${h.cta.label} ${icon('arrow')}</a><a class="btn btn-ghost" href="${h.cta2.href}">${h.cta2.label}</a></div>
      <ul class="hero-meta"><li><b>${BRAND.est}</b><span>${BRAND.city}</span></li><li><b>120</b><span>artisan families</span></li><li><b>4.8</b><span>3,400+ reviews</span></li></ul>
    </div>
    <div class="hero-art">
      <figure class="hero-main">${img('hero', { sizes: '(min-width:900px) 46vw, 100vw', eager: true })}</figure>
      <figure class="hero-inset">${img('lake', { sizes: '(min-width:900px) 24vw, 40vw', eager: true })}<figcaption>Dal Lake, before dawn</figcaption></figure>
      <p class="hero-cap"><span class="dot"></span>${h.caption}</p>
      <p class="hero-vert" aria-hidden="true">Est. ${BRAND.est} · ${BRAND.city}</p>
    </div>
  </section>

  <section class="chips-row" aria-label="Quick browse"><ul>${COLLECTIONS.map((c) => `<li><a href="/shop/${c.id}"><span class="avatar">${img(c.image, { sizes: '64px' })}</span><span>${esc(c.short)}</span></a></li>`).join('')}</ul></section>

  <section class="sec collections" aria-labelledby="col-h">
    <header class="sec-head"><div><p class="eyebrow">Shop by collection</p><h2 id="col-h">Five rooms of <em>one house</em></h2></div><a class="link-arrow" href="/shop">All products ${icon('arrow')}</a></header>
    <div class="col-grid">${COLLECTIONS.map(tile).join('')}</div>
  </section>

  <section class="sec featured" aria-labelledby="feat-h">
    <header class="sec-head"><div><p class="eyebrow">Featured</p><h2 id="feat-h">Loved this season</h2></div>
      <div class="tabs" role="tablist" aria-label="Filter featured products">${[['all', 'All'], ...COLLECTIONS.map((c) => [c.id, c.short])].map(([id, l], i) => `<button role="tab" type="button" aria-selected="${i === 0}" data-tab="${id}">${l}</button>`).join('')}</div></header>
    <div id="feat-panel" role="tabpanel">${featuredGrid('all')}</div>
    <p class="center-cta"><a class="btn btn-line" href="/shop">View the full collection ${icon('arrow')}</a></p>
  </section>

  <section class="story" aria-labelledby="story-h">
    <div class="story-in">
      <div class="story-art"><figure class="s1">${img('story1', { sizes: '(min-width:900px) 40vw, 90vw' })}</figure><figure class="s2">${img('story2', { sizes: '(min-width:900px) 22vw, 50vw' })}</figure></div>
      <div class="story-copy">
        <p class="eyebrow">${s.eyebrow}</p>
        <h2 id="story-h">${s.title}</h2>
        <p class="story-lede">${s.body}</p>
        <ol class="pillars">${s.pillars.map((p) => `<li><span class="num">${p.n}</span><div><h3>${p.t}</h3><p>${p.d}</p></div></li>`).join('')}</ol>
        <dl class="stats">${s.stats.map(([n, l]) => `<div><dt>${n}</dt><dd>${l}</dd></div>`).join('')}</dl>
        <a class="btn btn-paper" href="/about">Read our story ${icon('arrow')}</a>
      </div>
    </div>
  </section>

  <section class="sec newin" aria-labelledby="new-h">
    <header class="sec-head"><div><p class="eyebrow">New arrivals</p><h2 id="new-h">Just off the loom</h2></div><a class="link-arrow" href="/shop?new=1">View all ${icon('arrow')}</a></header>
    <div class="hscroll" tabindex="0" aria-label="New arrivals, scroll horizontally">${isNew.map((p) => productCard(p, { sizes: '(min-width:900px) 22vw, 62vw' })).join('')}</div>
  </section>

  <section class="sec promos" aria-label="Seasonal highlights">
    ${BRAND.promos.map((p, i) => `<a class="promo p${i + 1}" href="${p.href}">${img(p.image, { sizes: i ? '(min-width:900px) 40vw, 100vw' : '(min-width:900px) 58vw, 100vw' })}
      <span class="promo-card"><span class="tag">${p.tag}</span><small>${p.eyebrow}</small><b>${p.title}</b><span>${p.text}</span><u>${p.cta} ${icon('arrow')}</u></span></a>`).join('')}
  </section>

  <section class="sec trust" aria-labelledby="trust-h">
    <header class="sec-head"><div><p class="eyebrow">Customer trust</p><h2 id="trust-h">What the house <em>promises</em></h2></div></header>
    <ul class="assure">${BRAND.trust.map((t) => `<li>${icon(t.icon)}<h3>${t.t}</h3><p>${t.d}</p></li>`).join('')}</ul>
    <div class="reviews"><div class="rating-card"><p class="rate-num">4.8<span>/5</span></p><p class="stars" aria-label="Rated 4.8 out of 5">${icon('star')}${icon('star')}${icon('star')}${icon('star')}${icon('star')}</p><p>from 3,400+ verified reviews</p></div>
      <ul class="quotes">${BRAND.testimonials.map((q) => `<li><blockquote><p>“${esc(q.q)}”</p></blockquote><footer><b>${esc(q.n)}</b>, ${esc(q.c)}<small>Purchased: ${esc(q.p)}</small></footer></li>`).join('')}</ul></div>
  </section>`;
}

export function mountHome(root) {
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]'); if (!b) return;
    root.querySelectorAll('[data-tab]').forEach((x) => x.setAttribute('aria-selected', x === b));
    const panel = root.querySelector('#feat-panel'); panel.classList.add('swap');
    setTimeout(() => { panel.innerHTML = featuredGrid(b.dataset.tab); panel.classList.remove('swap'); }, 120);
  });
}
