import { BRAND } from '../config/brand.js';
import { INFO } from '../config/info.js';
import { COLLECTIONS } from '../data/collections.js';
import { byId } from '../data/products.js';
import { $, esc, img, icon } from '../core/util.js';
import { get } from '../core/store.js';
import { productCard } from '../components/productCard.js';
import { setMeta } from '../core/seo.js';
import { toast } from '../core/ui.js';

export function wishlist() {
  setMeta({ title: 'Wishlist' });
  const items = get().wish.map(byId).filter(Boolean);
  return `<div class="page wishlist"><header class="page-head"><p class="eyebrow">Saved for later</p><h1>Your wishlist</h1><p class="page-lede">${items.length ? `${items.length} piece${items.length > 1 ? 's' : ''} you’ve set aside.` : 'Tap the heart on anything you love and it will wait for you here.'}</p></header>
    ${items.length ? `<div class="grid">${items.map((p) => productCard(p)).join('')}</div>` : `<div class="empty big"><div class="empty-ic">${icon('heart')}</div><h3>Nothing saved yet</h3><p>Start with our bestsellers.</p><a class="btn btn-ink" href="/shop">Explore the shop</a></div>`}</div>`;
}

export function about() {
  setMeta({ title: 'Our story', description: `${BRAND.name} — ${BRAND.tagline}` });
  const tl = [['1952', 'A single stall', 'Ghulam Nabi opens a shawl stall on Residency Road with eleven wraps and a borrowed scale.'], ['1978', 'The tailoring room', 'A tailor’s room opens upstairs. Suits and festive wear join the shelves.'], ['1999', 'Pantry & table', 'Honey, almonds and spices from our growers’ families join the shop — everything on one counter.'], ['2014', 'Delivered across India', 'Our first parcel leaves the valley. By year-end we have shipped to 28 states.'], ['Today', 'Three generations', 'Still family-run, still honest about where everything comes from.']];
  return `<div class="page about">
    <header class="about-hero"><div><p class="eyebrow">Our story</p><h1>Three generations. <em>One counter.</em></h1><p class="lede">Chinar House began as a single shawl stall under a chinar tree. Seventy years on, we are still a family business — only the shelves have grown.</p></div>
      <figure>${img('about1', { sizes: '(min-width:900px) 50vw, 100vw', eager: true })}</figure></header>
    <section class="about-split"><figure>${img('about2', { sizes: '(min-width:900px) 40vw, 100vw' })}</figure><div><h2>How we choose what we sell</h2><p>We buy from people we can visit and pay them what the work is worth. If we wouldn’t give it to family, it doesn’t go on the shelf.</p>
      <ul class="bul">${BRAND.story.pillars.map((p) => `<li><b>${p.t}.</b> ${p.d}</li>`).join('')}</ul></div></section>
    <section class="sec timeline"><header class="sec-head"><div><p class="eyebrow">Timeline</p><h2>Seventy years, briefly</h2></div></header>
      <ol>${tl.map(([y, t, d]) => `<li><span class="yr">${y}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></section>
    <section class="sec about-cta"><h2>Come and see for yourself</h2><p>${esc(BRAND.contact.address)} · ${BRAND.contact.hours}</p><p class="center-cta"><a class="btn btn-ink" href="/shop">Shop the collections</a><a class="btn btn-line" href="/info/contact">Plan a visit</a></p></section></div>`;
}

export function info({ params }) {
  const d = INFO[params.slug]; if (!d) return null;
  setMeta({ title: d.title, description: d.lede });
  const nav = Object.entries(INFO).map(([k, v]) => `<li><a href="/info/${k}" class="${k === params.slug ? 'on' : ''}">${v.title}</a></li>`).join('');
  const html = `<div class="page info"><aside><p class="eyebrow">Help</p><ul class="info-nav">${nav}</ul></aside><article><h1>${d.title}</h1><p class="page-lede">${d.lede}</p>
    ${d.table ? `<div class="table-wrap"><table><thead><tr>${d.table.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${d.table.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
    ${d.sections.map(([h, t]) => `<section><h2>${h}</h2><p>${t}</p></section>`).join('')}
    ${d.contact ? `<div class="contact-grid"><ul class="clist"><li><b>Email</b><a href="mailto:${BRAND.contact.email}">${BRAND.contact.email}</a></li><li><b>Phone</b><a href="tel:${BRAND.contact.phone.replace(/\s/g, '')}">${BRAND.contact.phone}</a></li><li><b>Atelier</b>${esc(BRAND.contact.address)}</li><li><b>Hours</b>${BRAND.contact.hours}</li></ul>
      <form class="auth-form" data-contact novalidate><div class="fld"><label for="cn">Name</label><input id="cn" required autocomplete="name"></div><div class="fld"><label for="ce">Email</label><input id="ce" type="email" required autocomplete="email"></div><div class="fld"><label for="cm">How can we help?</label><textarea id="cm" rows="4" required></textarea></div><p class="err" data-cerr role="alert"></p><button class="btn btn-ink" type="submit">Send message</button></form></div>` : ''}
    ${params.slug === 'privacy' ? '<p class="fine">Photography courtesy of Unsplash contributors, used under the Unsplash License.</p>' : ''}</article></div>`;
  return { html, mount: (r) => $('[data-contact]', r)?.addEventListener('submit', (e) => { e.preventDefault(); const ok = ['cn', 'ce', 'cm'].every((id) => $('#' + id, r).value.trim()) && /\S+@\S+\.\S+/.test($('#ce', r).value);
    $('[data-cerr]', r).textContent = ok ? '' : 'Please fill in every field with a valid email.'; if (ok) { toast('Message sent — we’ll reply within a day'); e.target.reset(); } }) };
}

export function notFound() {
  setMeta({ title: 'Page not found' });
  return `<div class="page narrow"><div class="empty big"><p class="eyebrow">404</p><h1 class="h3">That page isn’t on our shelves</h1><p>The link may be old, or the piece may have sold out.</p><p class="center-cta"><a class="btn btn-ink" href="/">Back to home</a><a class="btn btn-line" href="/shop">Browse the shop</a></p>
    <ul class="chips">${COLLECTIONS.map((c) => `<li><a href="/shop/${c.id}">${esc(c.short)}</a></li>`).join('')}</ul></div></div>`;
}
