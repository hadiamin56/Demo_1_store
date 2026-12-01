import { $, esc, money, img, icon } from '../core/util.js';
import { get, signIn, signOut } from '../core/store.js';
import { byId } from '../data/products.js';
import { navigate, render } from '../core/router.js';
import { setMeta } from '../core/seo.js';
import { toast } from '../core/ui.js';

export function account() {
  setMeta({ title: 'Account' });
  const { user, orders, wish } = get();
  if (!user) return { html: `<div class="page narrow auth"><p class="eyebrow">Account</p><h1>Welcome to the house</h1><p class="page-lede">Sign in to see your orders and saved pieces — or create an account in seconds.</p>
    <form class="auth-form" data-auth novalidate><div class="fld"><label for="an">Your name</label><input id="an" autocomplete="name" required><p class="err" id="an-e" role="alert"></p></div>
      <div class="fld"><label for="ae">Email</label><input id="ae" type="email" autocomplete="email" required><p class="err" id="ae-e" role="alert"></p></div>
      <div class="fld"><label for="ap">Password</label><input id="ap" type="password" autocomplete="current-password" minlength="6" required><p class="err" id="ap-e" role="alert"></p></div>
      <button class="btn btn-ink btn-block btn-lg" type="submit">Continue</button><p class="note demo">Demo account — details stay in your browser only.</p></form></div>`,
    mount: (r) => $('[data-auth]', r).addEventListener('submit', (e) => { e.preventDefault();
      const f = { n: $('#an', r), e: $('#ae', r), p: $('#ap', r) }; let ok = true;
      const chk = (i, good, msg, id) => { $(`#${id}-e`, r).textContent = good ? '' : msg; i.setAttribute('aria-invalid', !good); if (!good) { ok = false; } };
      chk(f.n, f.n.value.trim().length > 1, 'Please enter your name', 'an'); chk(f.e, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.e.value), 'Enter a valid email', 'ae'); chk(f.p, f.p.value.length >= 6, 'At least 6 characters', 'ap');
      if (!ok) return; signIn({ name: f.n.value.trim(), email: f.e.value.trim() }); toast(`Welcome, ${esc(f.n.value.trim().split(' ')[0])}`); render(); }) };
  const html = `<div class="page narrow account"><p class="eyebrow">My account</p><h1>Hello, ${esc(user.name.split(' ')[0])}</h1><p class="page-lede">${esc(user.email)}</p>
    <div class="acc-cards"><a href="/wishlist"><b>${wish.length}</b><span>Saved pieces</span></a><a href="/shop"><b>${orders.length}</b><span>Orders placed</span></a><a href="/info/contact"><b>24/7</b><span>Concierge</span></a></div>
    <h2 class="h3">Order history</h2>
    ${orders.length ? `<ul class="orders">${orders.map((o) => `<li><a href="/order/${o.id}"><div class="o-thumbs">${o.lines.slice(0, 3).map((l) => img(byId(l.id).images[0], { sizes: '56px' })).join('')}</div><div><b>${o.id}</b><small>${new Date(o.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} · ${o.lines.reduce((a, l) => a + l.qty, 0)} items</small></div><em>${money(o.totals.total)}</em>${icon('arrow')}</a></li>`).join('')}</ul>`
      : `<div class="empty sm"><p>No orders yet. Your first one will appear here.</p><a class="btn btn-ink" href="/shop">Start shopping</a></div>`}
    <button class="btn btn-line" data-out>Sign out</button></div>`;
  return { html, mount: (r) => $('[data-out]', r).addEventListener('click', () => { signOut(); toast('Signed out'); render(); }) };
}

export function order({ params }) {
  const o = get().orders.find((x) => x.id === params.id);
  setMeta({ title: 'Order confirmed' });
  if (!o) return `<div class="page narrow"><div class="empty big"><h1 class="h3">We couldn’t find that order</h1><p>Orders are stored in this browser for the demo.</p><a class="btn btn-ink" href="/shop">Continue shopping</a></div></div>`;
  const eta = new Date(o.at + (o.ship === 'express' ? 2 : 5) * 864e5).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  return `<div class="page narrow confirm"><div class="ok-ic">${icon('check')}</div><p class="eyebrow">Thank you</p><h1>Your order is confirmed</h1><p class="page-lede">Order <b>${o.id}</b> — a confirmation is on its way to ${esc(o.contact.email)}.</p>
    <div class="conf-grid"><div><h2 class="h4">Arriving by</h2><p>${eta}</p><h2 class="h4">Delivering to</h2><p>${esc(o.address.name)}<br>${esc(o.address.line)}, ${esc(o.address.city)}<br>${esc(o.address.state)} ${esc(o.address.pin)}</p><h2 class="h4">Payment</h2><p>${{ card: 'Card', upi: 'UPI', cod: 'Cash on delivery' }[o.pay]}</p></div>
      <div><ul class="s-lines">${o.lines.map((l) => { const p = byId(l.id); return `<li><div class="s-img">${img(p.images[0], { sizes: '72px' })}<i>${l.qty}</i></div><div class="s-info"><b>${esc(p.name)}</b><small>${Object.values(l.opts).map(esc).join(' · ')}</small></div><b>${money(l.unit * l.qty)}</b></li>`; }).join('')}</ul>
      <dl class="sum"><div><dt>Delivery</dt><dd>${o.totals.shipping ? money(o.totals.shipping) : 'Free'}</dd></div><div class="total"><dt>Total paid</dt><dd>${money(o.totals.total)}</dd></div></dl></div></div>
    <p class="center-cta"><a class="btn btn-ink" href="/shop">Continue shopping</a> <a class="btn btn-line" href="/account">View my orders</a></p></div>`;
}
