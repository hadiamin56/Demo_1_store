import { BRAND } from '../config/brand.js';
import { byId, PRODUCTS } from '../data/products.js';
import { $, $$, esc, money, img, icon } from '../core/util.js';
import { defaultOpts, unitPrice, unitWas, addToCart, isWished, toggleWish } from '../core/store.js';
import { collectionOf } from '../core/catalog.js';
import { productCard, stockLabel } from '../components/productCard.js';
import { setMeta } from '../core/seo.js';
import { toast } from '../core/ui.js';
import { bumpBag, openCart } from '../components/shell.js';

const stars = (r) => `<span class="stars" role="img" aria-label="Rated ${r} out of 5">${[1, 2, 3, 4, 5].map((i) => `<span class="st ${r >= i - 0.25 ? 'on' : ''}">${icon('star')}</span>`).join('')}</span>`;

export function product({ params }) {
  const p = byId(params.id); if (!p) return null;
  const col = collectionOf(p.collection);
  setMeta({ title: p.name, description: p.desc, image: `/assets/img/${p.images[0]}-960.webp`,
    jsonld: { '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.desc, category: col.name, image: p.images.map((k) => `${location.origin}/assets/img/${k}-960.webp`),
      brand: { '@type': 'Brand', name: BRAND.name }, aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviews },
      offers: { '@type': 'Offer', priceCurrency: BRAND.currency, price: p.price, availability: p.stock === 'out' ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock', url: location.href } } });
  const related = [...PRODUCTS.filter((x) => x.collection === p.collection && x.id !== p.id), ...PRODUCTS.filter((x) => x.collection !== p.collection)].slice(0, 4);
  const specs = Object.entries(p.attrs).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc([].concat(v).join(', '))}</dd></div>`).join('');
  const opts = (p.options || []).map((o) => `
    <fieldset class="opt" data-opt="${esc(o.name)}"><legend>${esc(o.name)}: <b data-sel>${esc(o.values[0].v)}</b></legend>
      <div class="opt-vals ${o.type}">${o.values.map((v, i) => o.type === 'swatch'
        ? `<label class="swatch" title="${esc(v.v)}"><input type="radio" name="${esc(o.name)}" value="${esc(v.v)}" ${i ? '' : 'checked'}><span style="--c:${v.hex}"></span><em class="sr">${esc(v.v)}</em></label>`
        : `<label class="chip"><input type="radio" name="${esc(o.name)}" value="${esc(v.v)}" ${i ? '' : 'checked'}><span>${esc(v.v)}${v.delta ? `<small>+${money(v.delta)}</small>` : ''}</span></label>`).join('')}</div></fieldset>`).join('');
  const out = p.stock === 'out';
  const html = `
  <div class="page pdp">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/shop/${col.id}">${esc(col.short)}</a><span>/</span><span aria-current="page">${esc(p.name)}</span></nav>
    <div class="pdp-grid">
      <div class="gallery" data-gallery>
        <ul class="thumbs" role="tablist" aria-label="Product images">${p.images.map((k, i) => `<li><button type="button" role="tab" aria-selected="${i === 0}" aria-label="View image ${i + 1}" data-thumb="${i}">${img(k, { sizes: '96px' })}</button></li>`).join('')}</ul>
        <div class="g-main"><div class="g-track">${p.images.map((k, i) => `<figure class="g-slide ${i === 0 ? 'on' : ''}" data-slide="${i}">${img(k, { sizes: '(min-width:900px) 48vw, 100vw', eager: i === 0 })}</figure>`).join('')}</div>
          <ol class="dots" aria-hidden="true">${p.images.map((_, i) => `<li class="${i === 0 ? 'on' : ''}"></li>`).join('')}</ol>
          ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}
          <button class="wish big" type="button" data-wish="${p.id}" aria-pressed="${isWished(p.id)}" aria-label="Toggle wishlist">${icon('heart')}</button></div>
      </div>
      <div class="pinfo">
        <p class="kind"><a href="/shop/${col.id}">${esc(col.name)}</a> · ${esc(p.kind)}</p>
        <h1>${esc(p.name)}</h1>
        <p class="rate">${stars(p.rating)}<a href="#details">${p.rating} · ${p.reviews} reviews</a></p>
        <p class="pprice"><b data-price>${money(p.price)}</b>${p.unit === 'metre' ? '<span class="per">per metre</span>' : ''}<s data-was>${p.was ? money(p.was) : ''}</s>${p.was ? `<span class="save">Save ${Math.round((1 - p.price / p.was) * 100)}%</span>` : ''}</p>
        <p class="tax">Inclusive of all taxes · ${p.unit === 'metre' ? 'Sold by the metre, cut to order' : 'Free insured delivery over ' + money(BRAND.freeShippingAt)}</p>
        <p class="pdesc">${esc(p.desc)}</p>
        <form class="buy" data-buy novalidate>
          ${opts}
          <div class="buy-row">
            <div class="qty" role="group" aria-label="Quantity"><button type="button" data-q="-1" aria-label="Decrease quantity">${icon('minus')}</button><output data-qty>1</output><button type="button" data-q="1" aria-label="Increase quantity">${icon('plus')}</button></div>
            <button class="btn btn-ink btn-lg add" type="submit" ${out ? 'disabled' : ''}><span class="add-t">${out ? 'Sold out' : 'Add to bag'}</span><span class="add-ok">${icon('check')}Added</span></button>
          </div>
          ${p.unit === 'metre' ? '<p class="note">Quantity in metres. Order 10% extra if you need pattern matching.</p>' : ''}
        </form>
        <p class="stock s-${p.stock}"><i></i>${stockLabel(p)}</p>
        ${out ? `<form class="notify" data-notify><label class="sr" for="nt">Email</label><input id="nt" type="email" required placeholder="Email me when it’s back"><button class="btn btn-line" type="submit">Notify me</button></form>` : ''}
        <form class="pin" data-pin novalidate><label for="pincode">${icon('pin')} Check delivery</label><div class="pin-row"><input id="pincode" inputmode="numeric" maxlength="6" placeholder="Enter pincode" autocomplete="postal-code"><button type="submit" class="btn btn-line btn-sm">Check</button></div><p class="pin-out" role="status"></p></form>
        <div class="acc" id="details">
          <details open><summary>Details${icon('chev')}</summary><ul class="bul">${p.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></details>
          <details><summary>Specifications${icon('chev')}</summary><dl class="specs">${specs}</dl></details>
          <details><summary>Delivery &amp; returns${icon('chev')}</summary><p>${esc(p.delivery)}</p><p>Return within 15 days — free pickup across India. <a href="/info/returns">Returns policy</a></p></details>
        </div>
      </div>
    </div>
    <section class="sec related" aria-labelledby="rel-h"><header class="sec-head"><div><p class="eyebrow">You may also like</p><h2 id="rel-h">Pairs well with</h2></div><a class="link-arrow" href="/shop/${col.id}">More ${esc(col.short)} ${icon('arrow')}</a></header>
      <div class="rel-grid">${related.map((r) => productCard(r, { sizes: '(min-width:900px) 24vw, 50vw' })).join('')}</div></section>
    <div class="buybar" data-buybar><div><small>${esc(p.name)}</small><b data-price2>${money(p.price)}</b></div><button class="btn btn-ink" type="button" data-bar-add ${out ? 'disabled' : ''}>${out ? 'Sold out' : 'Add to bag'}</button></div>
  </div>`;
  return { html, mount: (root) => mountPdp(root, p) };
}

function mountPdp(root, p) {
  let qty = 1;
  const form = $('[data-buy]', root);
  const sel = () => Object.fromEntries($$('.opt', form).map((f) => [f.dataset.opt, $('input:checked', f).value]));
  const refresh = () => {
    const o = sel(); $$('.opt', form).forEach((f) => ($('[data-sel]', f).textContent = o[f.dataset.opt]));
    $('[data-price]', root).textContent = money(unitPrice(p, o)); $('[data-price2]', root).textContent = money(unitPrice(p, o) * qty);
    const w = unitWas(p, o); $('[data-was]', root).textContent = w ? money(w) : '';
    $('[data-qty]', root).textContent = qty;
  };
  form.addEventListener('change', refresh);
  root.addEventListener('click', (e) => { const b = e.target.closest('[data-q]'); if (b) { qty = Math.max(1, Math.min(20, qty + +b.dataset.q)); refresh(); } });
  const add = (btn) => {
    if (!addToCart(p.id, sel(), qty)) return;
    bumpBag(); toast(`${esc(p.name)} added to bag`, { action: { label: 'View bag', fn: openCart } });
    const f = $('.add', root); f.classList.add('done'); setTimeout(() => f.classList.remove('done'), 1600);
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); add(); });
  $('[data-bar-add]', root)?.addEventListener('click', add);
  // gallery
  const track = $('.g-track', root), slides = $$('.g-slide', root), thumbs = $$('[data-thumb]', root), dots = $$('.dots li', root);
  const setActive = (i) => { slides.forEach((s, k) => s.classList.toggle('on', k === i)); thumbs.forEach((t, k) => t.setAttribute('aria-selected', k === i)); dots.forEach((d, k) => d.classList.toggle('on', k === i)); };
  thumbs.forEach((t) => t.addEventListener('click', () => { const i = +t.dataset.thumb; setActive(i); track.scrollTo({ left: slides[i].offsetLeft, behavior: 'smooth' }); }));
  track.addEventListener('scroll', () => { if (track.scrollWidth > track.clientWidth + 4) setActive(Math.round(track.scrollLeft / track.clientWidth)); }, { passive: true });
  // hover zoom (desktop only)
  slides.forEach((s) => { const im = $('img', s);
    s.addEventListener('mousemove', (e) => { if (!matchMedia('(hover:hover) and (min-width:900px)').matches) return; const r = s.getBoundingClientRect(); im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; s.classList.add('zoom'); });
    s.addEventListener('mouseleave', () => s.classList.remove('zoom')); });
  // pincode
  $('[data-pin]', root).addEventListener('submit', (e) => { e.preventDefault(); const v = $('#pincode', root).value.trim(); const out = $('.pin-out', root);
    if (!/^\d{6}$/.test(v)) { out.textContent = 'Enter a valid 6-digit pincode.'; out.className = 'pin-out err'; return; }
    const d = new Date(Date.now() + (v.startsWith('19') ? 2 : 4) * 864e5);
    out.className = 'pin-out ok'; out.textContent = `Delivery by ${d.toLocaleDateString(BRAND.locale, { weekday: 'short', day: 'numeric', month: 'short' })} · free over ${money(BRAND.freeShippingAt)}`; });
  $('[data-notify]', root)?.addEventListener('submit', (e) => { e.preventDefault(); toast('We’ll email you when it’s back'); e.target.reset(); });
  // buy bar appears once the main CTA scrolls away (mobile)
  const bar = $('[data-buybar]', root), cta = $('.add', root);
  if ('IntersectionObserver' in window) new IntersectionObserver(([en]) => bar.classList.toggle('on', !en.isIntersecting), { rootMargin: '0px 0px -80px 0px' }).observe(cta);
  refresh();
}
