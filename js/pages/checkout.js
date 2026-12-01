import { BRAND } from '../config/brand.js';
import { $, $$, esc, money, img, icon } from '../core/util.js';
import { lines, totals, placeOrder, applyPromo, clearPromo, get, setQty, removeLine } from '../core/store.js';
import { navigate } from '../core/router.js';
import { setMeta } from '../core/seo.js';
import { toast } from '../core/ui.js';

const STATES = ['Jammu & Kashmir', 'Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Gujarat', 'Punjab', 'Uttar Pradesh', 'Rajasthan', 'Kerala'];
const field = (id, label, attrs = '', extra = '') => `<div class="fld ${extra}"><label for="${id}">${label}</label><input id="${id}" name="${id}" ${attrs}><p class="err" id="${id}-e" role="alert"></p></div>`;

export function checkout() {
  setMeta({ title: 'Checkout' });
  if (!lines().length) return `<div class="page narrow"><div class="empty big"><div class="empty-ic">${icon('bag')}</div><h1 class="h3">Your bag is empty</h1><p>Add a piece or two and come back to check out.</p><a class="btn btn-ink" href="/shop">Browse the shop</a></div></div>`;
  const u = get().user;
  const html = `
  <div class="page checkout">
    <header class="co-head"><a class="back" href="/shop">${icon('back')}<span>Continue shopping</span></a><h1>Checkout</h1><p class="secure">${icon('shield')} Secure, encrypted checkout</p></header>
    <div class="co-grid">
      <form class="co-form" data-co novalidate>
        <details class="co-sum-m" data-sum-m><summary><span>Order summary</span><b data-total-m></b>${icon('chev')}</summary><div data-sum-mobile></div></details>
        <section><div class="sec-t"><span class="n">1</span><h2>Contact</h2><button type="button" class="link-btn" data-fill>Fill demo details</button></div>
          <div class="fgrid">${field('email', 'Email', `type="email" autocomplete="email" required value="${esc(u?.email || '')}"`, 'span2')}${field('phone', 'Mobile number', 'type="tel" inputmode="tel" autocomplete="tel" required placeholder="10-digit number"', 'span2')}</div></section>
        <section><div class="sec-t"><span class="n">2</span><h2>Delivery address</h2></div>
          <div class="fgrid">${field('first', 'First name', `autocomplete="given-name" required value="${esc(u?.name?.split(' ')[0] || '')}"`)}${field('last', 'Last name', 'autocomplete="family-name" required')}
            ${field('addr', 'Address', 'autocomplete="street-address" required placeholder="House no., street, area"', 'span2')}${field('city', 'City', 'autocomplete="address-level2" required')}
            <div class="fld"><label for="state">State</label><select id="state" name="state" autocomplete="address-level1">${STATES.map((s) => `<option>${s}</option>`).join('')}</select><p class="err"></p></div>
            ${field('pin', 'Pincode', 'inputmode="numeric" maxlength="6" autocomplete="postal-code" required')}</div></section>
        <section><div class="sec-t"><span class="n">3</span><h2>Delivery method</h2></div>
          <div class="radios">${Object.entries(BRAND.shipping).map(([k, v], i) => `<label class="radio"><input type="radio" name="ship" value="${k}" ${i ? '' : 'checked'}><span class="rd"></span><span class="rl"><b>${v.label}</b><small>${v.note}</small></span><em data-ship="${k}"></em></label>`).join('')}</div></section>
        <section><div class="sec-t"><span class="n">4</span><h2>Payment</h2></div>
          <div class="paytabs" role="tablist" aria-label="Payment method">${[['card', 'Card'], ['upi', 'UPI'], ['cod', 'Cash on delivery']].map(([k, l], i) => `<button type="button" role="tab" data-pay="${k}" aria-selected="${i === 0}">${l}</button>`).join('')}</div>
          <div class="payp" data-panel="card"><div class="fgrid">${field('cardno', 'Card number', 'inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" maxlength="19"', 'span2')}${field('cardname', 'Name on card', 'autocomplete="cc-name"', 'span2')}${field('exp', 'Expiry', 'inputmode="numeric" placeholder="MM / YY" autocomplete="cc-exp" maxlength="7"')}${field('cvc', 'CVC', 'inputmode="numeric" placeholder="123" autocomplete="cc-csc" maxlength="4"')}</div></div>
          <div class="payp" data-panel="upi" hidden><div class="fgrid">${field('upi', 'UPI ID', 'placeholder="name@bank" autocapitalize="off"', 'span2')}</div></div>
          <div class="payp" data-panel="cod" hidden><p class="note">Pay in cash when your order arrives. Available on orders up to ₹10,000.</p></div>
          <p class="note demo">${icon('shield')} Demo checkout — no payment is processed.</p></section>
        <button class="btn btn-ink btn-lg btn-block place" type="submit">Place order · <span data-total-btn></span></button>
      </form>
      <aside class="co-sum" aria-label="Order summary"><div class="co-sum-in" data-summary></div></aside>
    </div>
  </div>`;
  return { html, mount };
}

function summaryHTML(ship) {
  const L = lines(), t = totals(ship);
  return `<h2>Order summary</h2><ul class="s-lines">${L.map((l) => `<li><div class="s-img">${img(l.p.images[0], { sizes: '72px' })}<i>${l.qty}</i></div><div class="s-info"><b>${esc(l.p.name)}</b><small>${Object.values(l.opts).map(esc).join(' · ')}</small>
      <div class="qty xs"><button type="button" data-q="${esc(l.key)}" data-d="-1" aria-label="Decrease quantity of ${esc(l.p.name)}">${icon('minus')}</button><output>${l.qty}</output><button type="button" data-q="${esc(l.key)}" data-d="1" aria-label="Increase quantity of ${esc(l.p.name)}">${icon('plus')}</button><button type="button" class="link-btn" data-rm="${esc(l.key)}">Remove</button></div></div><b>${money(l.total)}</b></li>`).join('')}</ul>
    <form class="promo-f" data-promo><label class="sr" for="promo">Promo code</label><input id="promo" placeholder="Promo code (try CHINAR10)" value="${get().promo || ''}" autocapitalize="characters"><button class="btn btn-line btn-sm" type="submit">${get().promo ? 'Remove' : 'Apply'}</button></form>
    <dl class="sum"><div><dt>Subtotal</dt><dd>${money(t.subtotal)}</dd></div>${t.discount ? `<div class="disc"><dt>Promo ${get().promo}</dt><dd>−${money(t.discount)}</dd></div>` : ''}<div><dt>Delivery</dt><dd>${t.shipping ? money(t.shipping) : 'Free'}</dd></div>
    <div class="total"><dt>Total</dt><dd>${money(t.total)}</dd></div><div class="muted"><dt>Includes GST</dt><dd>${money(t.tax)}</dd></div></dl>`;
}

function mount(root) {
  const form = $('[data-co]', root);
  const ship = () => $('input[name=ship]:checked', form).value;
  const paint = () => {
    if (!lines().length) { navigate('/checkout', { replace: true }); return; }
    const s = ship(), h = summaryHTML(s), t = totals(s);
    $('[data-summary]', root).innerHTML = h; $('[data-sum-mobile]', root).innerHTML = h.replace('<h2>Order summary</h2>', '').replace('id="promo"', 'id="promo-m"').replace('for="promo"', 'for="promo-m"');
    $('[data-total-m]', root).textContent = money(t.total); $('[data-total-btn]', root).textContent = money(t.total);
    Object.keys(BRAND.shipping).forEach((k) => { const tt = totals(k); $(`[data-ship="${k}"]`, root).textContent = tt.shipping ? money(tt.shipping) : 'Free'; });
  };
  paint();
  root.addEventListener('change', (e) => { if (e.target.name === 'ship') paint(); });
  root.addEventListener('click', (e) => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), pay = e.target.closest('[data-pay]');
    if (q) { const l = lines().find((x) => x.key === q.dataset.q); setQty(q.dataset.q, l.qty + +q.dataset.d); paint(); }
    else if (rm) { removeLine(rm.dataset.rm); paint(); }
    else if (pay) { $$('[data-pay]', root).forEach((b) => b.setAttribute('aria-selected', b === pay)); $$('[data-panel]', root).forEach((p) => (p.hidden = p.dataset.panel !== pay.dataset.pay)); }
    else if (e.target.closest('[data-fill]')) {
      Object.entries({ email: 'aaliyah@example.com', phone: '9876543210', first: 'Aaliyah', last: 'Rashid', addr: '14 Residency Road, Rajbagh', city: 'Srinagar', pin: '190008', cardno: '4242 4242 4242 4242', cardname: 'Aaliyah Rashid', exp: '08 / 29', cvc: '123' }).forEach(([k, v]) => { const i = $('#' + k, form); if (i) i.value = v; });
      $$('.err', form).forEach((n) => (n.textContent = '')); $$('.invalid', form).forEach((n) => n.classList.remove('invalid')); toast('Demo details filled');
    }
  });
  root.addEventListener('submit', (e) => {
    const pf = e.target.closest('[data-promo]');
    if (pf) { e.preventDefault(); if (get().promo) { clearPromo(); } else if (!applyPromo($('input', pf).value)) toast('That code isn’t valid — try CHINAR10'); paint(); return; }
  });
  // light input formatting
  form.addEventListener('input', (e) => { const t = e.target;
    if (t.id === 'cardno') t.value = t.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    if (t.id === 'exp') { const d = t.value.replace(/\D/g, '').slice(0, 4); t.value = d.length > 2 ? d.slice(0, 2) + ' / ' + d.slice(2) : d; }
    if (t.classList.contains('invalid')) { t.classList.remove('invalid'); $(`#${t.id}-e`, form).textContent = ''; } });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const rules = { email: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email'], phone: [/^(\+91)?[6-9]\d{9}$/, 'Enter a 10-digit mobile number'], first: [/\S/, 'Required'], last: [/\S/, 'Required'], addr: [/\S{2}/, 'Enter your address'], city: [/\S/, 'Required'], pin: [/^\d{6}$/, '6-digit pincode'] };
    const mode = $('[data-pay][aria-selected=true]', form).dataset.pay;
    if (mode === 'card') Object.assign(rules, { cardno: [/^\d{4} \d{4} \d{4} \d{4}$/, 'Enter 16 digits'], cardname: [/\S/, 'Required'], exp: [/^(0[1-9]|1[0-2]) \/ \d{2}$/, 'MM / YY'], cvc: [/^\d{3,4}$/, '3–4 digits'] });
    if (mode === 'upi') Object.assign(rules, { upi: [/^[\w.-]+@[\w]+$/, 'Enter a valid UPI ID'] });
    let first = null;
    for (const [id, [re, msg]] of Object.entries(rules)) { const i = $('#' + id, form), er = $(`#${id}-e`, form); const bad = !re.test(i.value.trim()); i.classList.toggle('invalid', bad); i.setAttribute('aria-invalid', bad); er.textContent = bad ? msg : ''; if (bad && !first) first = i; }
    if (first) { if (!first.offsetParent) $('[data-sum-m]', root).open = false; first.focus(); first.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    const v = (id) => $('#' + id, form).value.trim();
    const order = placeOrder({ ship: ship(), pay: mode, contact: { email: v('email'), phone: v('phone') }, address: { name: `${v('first')} ${v('last')}`, line: v('addr'), city: v('city'), state: $('#state', form).value, pin: v('pin') } });
    navigate('/order/' + order.id);
  });
}
