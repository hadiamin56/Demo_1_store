/** Header, mega menu, bottom nav, footer, cart drawer, search overlay. */
import { BRAND } from '../config/brand.js';
import { THEMES } from '../config/themes.js';
import { COLLECTIONS } from '../data/collections.js';
import { PRODUCTS } from '../data/products.js';
import { $, $$, esc, money, img, icon, logo, store as ls } from '../core/util.js';
import { get, lines, totals, cartCount } from '../core/store.js';
import { openLayer, closeLayer } from '../core/ui.js';
import { search } from '../core/catalog.js';
import { navigate } from '../core/router.js';
import { currentTheme } from '../core/theme.js';

export function renderHeader() {
  const nav = BRAND.nav.map((n) => n.mega
    ? `<li class="has-mega"><a href="${n.href}" aria-haspopup="true">${n.label}${icon('chev', 'sm')}</a>
        <div class="mega" role="region" aria-label="Collections"><div class="mega-in">
          <ul>${COLLECTIONS.map((c, i) => `<li><a href="/shop/${c.id}"><span class="num">0${i + 1}</span><span><b>${esc(c.name)}</b><small>${esc(c.tagline)}</small></span></a></li>`).join('')}</ul>
          <a class="mega-feature" href="/shop?new=1"><small>Just in</small><b>New arrivals, off the loom</b>${icon('arrow')}</a>
        </div></div></li>`
    : `<li><a href="${n.href}">${n.label}</a></li>`).join('');
  $('#header').innerHTML = `
    <div class="announce"><p>Free insured delivery over ${money(BRAND.freeShippingAt)} · Use <b>CHINAR10</b> for 10% off</p></div>
    <div class="bar">
      <a href="/" class="brand" aria-label="${BRAND.name} — home">${logo()}</a>
      <nav class="dnav" aria-label="Primary"><ul>${nav}</ul></nav>
      <div class="tools">
        <button class="search-pill" type="button" data-open="search" aria-label="Search the store">${icon('search')}<span>Search</span><kbd>/</kbd></button>
        <a class="tool t-account" href="/account" aria-label="Account">${icon('user')}</a>
        <a class="tool t-wish" href="/wishlist" aria-label="Wishlist"><span class="tool-ic">${icon('heart')}<i class="count" data-wish-count></i></span></a>
        <button class="tool t-search" type="button" data-open="search" aria-label="Search">${icon('search')}</button>
        <button class="tool t-bag" type="button" data-open="cart" aria-label="Open shopping bag"><span class="tool-ic">${icon('bag')}<i class="count" data-cart-count></i></span><span class="t-label">Bag</span></button>
      </div>
    </div>`;
}

export function renderBottomNav() {
  const items = [['home', '/', 'Home'], ['grid', '/shop', 'Shop'], ['heart', '/wishlist', 'Wishlist'], ['bag', null, 'Bag'], ['user', '/account', 'Account']];
  $('#bottomnav').innerHTML = `<ul>${items.map(([ic, href, label]) => {
    const inner = `<span class="bn-ic">${icon(ic)}${ic === 'bag' ? '<i class="count" data-cart-count></i>' : ''}${ic === 'heart' ? '<i class="count" data-wish-count></i>' : ''}</span><span>${label}</span>`;
    return `<li>${href ? `<a href="${href}" data-nav="${href}">${inner}</a>` : `<button type="button" data-open="cart">${inner}</button>`}</li>`; }).join('')}</ul>`;
}

export function renderFooter() {
  const col = ([h, links]) => `<div class="fcol"><h4>${h}</h4><ul>${links.map(([l, href]) => `<li><a href="${href}">${l}</a></li>`).join('')}</ul></div>`;
  $('#footer').innerHTML = `
    <div class="f-news"><div class="f-news-in">
      <div><p class="eyebrow">Newsletter</p><h2>${BRAND.newsletter.title}</h2><p>${BRAND.newsletter.text}</p></div>
      <form class="news-form" data-newsletter novalidate><label class="sr" for="nl-email">Email address</label>
        <div class="news-row"><input id="nl-email" type="email" name="email" placeholder="you@example.com" autocomplete="email" required><button class="btn btn-accent" type="submit">Subscribe ${icon('arrow')}</button></div>
        <p class="form-note" role="status"></p></form>
    </div></div>
    <div class="f-main">
      <div class="f-brand">${logo('on-dark')}<p>${BRAND.tagline}.<br>${esc(BRAND.contact.address)}</p>
        <ul class="social">${BRAND.social.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener noreferrer">${s.label}</a></li>`).join('')}</ul></div>
      ${Object.entries(BRAND.footerLinks).map(col).join('')}
      <div class="fcol"><h4>Reach us</h4><ul class="contact"><li><a href="mailto:${BRAND.contact.email}">${BRAND.contact.email}</a></li><li><a href="tel:${BRAND.contact.phone.replace(/\s/g, '')}">${BRAND.contact.phone}</a></li><li>${BRAND.contact.hours}</li></ul>
        <div class="paylogos" aria-label="Accepted payments"><span>UPI</span><span>VISA</span><span>MC</span><span>RuPay</span><span>COD</span></div></div>
    </div>
    <div class="f-themes"><p class="eyebrow">Template presets — preview this storefront for another trade</p><div class="themes" role="group" aria-label="Palette presets">
      ${Object.entries(THEMES).map(([k, t]) => `<button type="button" data-theme="${k}" aria-pressed="${k === currentTheme()}" title="${esc(t.note)}"><i style="background:${t.vars['--accent']}"></i><i style="background:${t.vars['--deep']}"></i>${esc(t.label)}</button>`).join('')}</div></div>
    <div class="f-base"><p>© ${new Date().getFullYear()} ${BRAND.name}. Demo storefront — no real orders are taken.</p><ul>${BRAND.policies.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>`;
}

/* ── Cart drawer ─────────────────────────────────────────────── */
export function renderCart() {
  const el = $('#cart'); const L = lines(); const t = totals();
  const pct = Math.min(100, Math.round(((t.subtotal - t.discount) / BRAND.freeShippingAt) * 100));
  const rows = L.map((l) => `
    <li class="line">
      <a class="line-img" href="/product/${l.id}" data-close-link>${img(l.p.images[0], { sizes: '96px' })}</a>
      <div class="line-body">
        <div class="line-top"><a href="/product/${l.id}" class="line-name" data-close-link>${esc(l.p.name)}</a><button class="icon-btn" data-remove="${esc(l.key)}" aria-label="Remove ${esc(l.p.name)}">${icon('trash')}</button></div>
        <p class="line-opts">${Object.values(l.opts).map(esc).join(' · ')}</p>
        <div class="line-bottom"><div class="qty sm" role="group" aria-label="Quantity">
          <button data-qty="${esc(l.key)}" data-d="-1" aria-label="Decrease quantity">${icon('minus')}</button><output>${l.qty}</output><button data-qty="${esc(l.key)}" data-d="1" aria-label="Increase quantity">${icon('plus')}</button></div>
          <b class="line-total">${money(l.total)}</b></div>
      </div></li>`).join('');
  const sugg = PRODUCTS.filter((p) => p.featured && p.stock !== 'out').slice(0, 3);
  el.innerHTML = `
    <div class="drawer-head"><h2 id="cart-title">Your bag <span>(${t.count})</span></h2><button class="icon-btn" data-close aria-label="Close bag">${icon('close')}</button></div>
    ${L.length ? `
      <div class="ship-meter"><p>${t.toFree > 0 ? `Add <b>${money(t.toFree)}</b> for free delivery` : '<b>You’ve unlocked free delivery</b>'}</p><div class="bar-track"><i style="width:${pct}%"></i></div></div>
      <ul class="lines">${rows}</ul>
      <div class="drawer-foot">
        <dl class="sum"><div><dt>Subtotal</dt><dd>${money(t.subtotal)}</dd></div>${t.discount ? `<div class="disc"><dt>Promo ${get().promo}</dt><dd>−${money(t.discount)}</dd></div>` : ''}<div class="muted"><dt>Delivery</dt><dd>${t.shipping ? money(t.shipping) : 'Free'}</dd></div></dl>
        <a class="btn btn-ink btn-block" href="/checkout" data-close-link>Checkout · ${money(t.total)}</a>
        <button class="link-btn" data-close>Continue shopping</button>
      </div>`
    : `<div class="empty"><div class="empty-ic">${icon('bag')}</div><h3>Your bag is empty</h3><p>Nothing here yet — start with something the valley is known for.</p>
        <a class="btn btn-ink" href="/shop" data-close-link>Browse the shop</a>
        <ul class="mini-sugg">${sugg.map((p) => `<li><a href="/product/${p.id}" data-close-link>${img(p.images[0], { sizes: '64px' })}<span><b>${esc(p.name)}</b>${money(p.price)}</span></a></li>`).join('')}</ul></div>`}`;
}
export const openCart = () => { $$('#toasts .toast').forEach((t) => t.hidden = true); renderCart(); openLayer($('#cart')); };

/* ── Search overlay ──────────────────────────────────────────── */
const RECENT = 'ch.recent';
export function initSearch() {
  const el = $('#search');
  el.innerHTML = `
    <div class="s-top"><form role="search" class="s-form" action="/shop" data-searchform>${icon('search')}<input data-autofocus type="search" name="q" placeholder="Search shawls, fabrics, honey…" autocomplete="off" aria-label="Search the store" enterkeyhint="search"><button type="button" class="icon-btn" data-close aria-label="Close search">${icon('close')}</button></form></div>
    <div class="s-body"><div class="s-idle"></div><div class="s-results" aria-live="polite" hidden></div></div>`;
  const input = $('input', el), res = $('.s-results', el), idle = $('.s-idle', el);
  const paintIdle = () => {
    const rec = ls.get(RECENT, []);
    idle.innerHTML = `${rec.length ? `<p class="eyebrow">Recent</p><ul class="chips">${rec.map((q) => `<li><a href="/shop?q=${encodeURIComponent(q)}" data-close-link>${esc(q)}</a></li>`).join('')}</ul>` : ''}
      <p class="eyebrow">Popular</p><ul class="chips">${['Shawl', 'Linen', 'Honey', 'Suit', 'Stoneware', 'Saree'].map((q) => `<li><a href="/shop?q=${q}" data-close-link>${q}</a></li>`).join('')}</ul>
      <p class="eyebrow">Browse</p><ul class="s-cols">${COLLECTIONS.map((c) => `<li><a href="/shop/${c.id}" data-close-link>${img(c.image, { sizes: '120px' })}<span>${esc(c.name)}</span></a></li>`).join('')}</ul>`;
  };
  const run = () => {
    const q = input.value.trim();
    idle.hidden = !!q; res.hidden = !q;
    if (!q) return;
    const found = search(q);
    res.innerHTML = found.length
      ? `<p class="eyebrow">${found.length} result${found.length > 1 ? 's' : ''}</p><ul class="s-list">${found.slice(0, 6).map((p) => `<li><a href="/product/${p.id}" data-close-link>${img(p.images[0], { sizes: '72px' })}<span><b>${esc(p.name)}</b><small>${esc(p.kind)}</small></span><em>${money(p.price)}</em></a></li>`).join('')}</ul>
         <a class="btn btn-line btn-block" href="/shop?q=${encodeURIComponent(q)}" data-close-link>See all results ${icon('arrow')}</a>`
      : `<div class="empty sm"><h3>No matches for “${esc(q)}”</h3><p>Check the spelling, or try a broader word like “wool” or “tea”.</p></div>`;
  };
  input.addEventListener('input', run);
  $('[data-searchform]', el).addEventListener('submit', (e) => {
    e.preventDefault(); const q = input.value.trim(); if (!q) return;
    ls.set(RECENT, [q, ...ls.get(RECENT, []).filter((x) => x !== q)].slice(0, 5));
    closeLayer(el); navigate(`/shop?q=${encodeURIComponent(q)}`);
  });
  el._open = () => { input.value = ''; paintIdle(); run(); openLayer(el); };
}
export const openSearch = () => $('#search')._open();

/* ── live counters ───────────────────────────────────────────── */
export function syncCounts() {
  const c = cartCount(), w = get().wish.length;
  $$('[data-cart-count]').forEach((n) => { n.textContent = c || ''; n.classList.toggle('on', !!c); });
  $$('[data-wish-count]').forEach((n) => { n.textContent = w || ''; n.classList.toggle('on', !!w); });
}
export function bumpBag() { $$('.t-bag .tool-ic, #bottomnav [data-open="cart"] .bn-ic').forEach((n) => { n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump'); }); }
export function markNav(path) {
  $$('[data-nav]').forEach((a) => { const h = a.dataset.nav; a.classList.toggle('on', h === '/' ? path === '/' : path.startsWith(h)); });
  $$('.dnav > ul > li > a').forEach((a) => { const h = a.getAttribute('href').split('?')[0]; a.classList.toggle('on', h === '/' ? path === '/' : path.startsWith(h) && !a.closest('.has-mega')); });
}
