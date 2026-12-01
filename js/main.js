import { BRAND } from './config/brand.js';
import { $, $$, esc } from './core/util.js';
import { initTheme, applyTheme } from './core/theme.js';
import { route, setOutlet, start, navigate, render } from './core/router.js';
import { subscribe, get, toggleWish, addToCart, defaultOpts, removeLine, setQty, lines } from './core/store.js';
import { byId } from './data/products.js';
import { closeLayer, closeAll, toast } from './core/ui.js';
import { renderHeader, renderBottomNav, renderFooter, renderCart, openCart, initSearch, openSearch, syncCounts, bumpBag, markNav } from './components/shell.js';
import { home, mountHome } from './pages/home.js';
import { shop } from './pages/shop.js';
import { product } from './pages/product.js';
import { checkout } from './pages/checkout.js';
import { account, order } from './pages/account.js';
import { wishlist, about, info, notFound } from './pages/static.js';

initTheme();
renderHeader(); renderBottomNav(); renderFooter(); initSearch(); renderCart(); syncCounts();

route('/', () => ({ html: home(), mount: mountHome }));
route('/shop', shop); route('/shop/:collection', shop);
route('/product/:id', product);
route('/checkout', checkout); route('/order/:id', order); route('/account', account);
route('/wishlist', wishlist); route('/about', about); route('/info/:slug', info);
setOutlet($('#app'), notFound);

/* global state → UI */
subscribe((what) => {
  syncCounts();
  if (what === 'cart' || what === 'order') renderCart();
  if (what === 'wish') $$('[data-wish]').forEach((b) => { const on = get().wish.includes(b.dataset.wish); b.setAttribute('aria-pressed', on); });
  if (what === 'wish' && location.pathname === '/wishlist') render();
});

/* global delegated actions */
document.addEventListener('click', (e) => {
  const t = e.target;
  const open = t.closest('[data-open]'); if (open) { open.dataset.open === 'cart' ? openCart() : openSearch(); return; }
  if (t.closest('[data-close]')) { const layer = t.closest('.layer'); layer ? closeLayer(layer) : closeAll(); return; }
  if (t.closest('[data-close-link]')) closeAll();
  const w = t.closest('[data-wish]');
  if (w) { e.preventDefault(); const on = toggleWish(w.dataset.wish); w.classList.add('pop'); setTimeout(() => w.classList.remove('pop'), 400); toast(on ? 'Saved to your wishlist' : 'Removed from wishlist', on ? { action: { label: 'View', fn: () => navigate('/wishlist') } } : {}); return; }
  const q = t.closest('[data-quick]');
  if (q) { const p = byId(q.dataset.quick); if (addToCart(p.id, defaultOpts(p), 1)) { bumpBag(); q.classList.add('added'); setTimeout(() => q.classList.remove('added'), 1400);
      toast(`${esc(p.name)} added${p.options?.length ? ` · ${esc(Object.values(defaultOpts(p)).join(', '))}` : ''}`, { action: { label: 'View bag', fn: openCart } }); } return; }
  const rm = t.closest('[data-remove]'); const qty = t.closest('#cart [data-qty]');
  if (rm) removeLine(rm.dataset.remove);
  if (qty) { const l = lines().find((x) => x.key === qty.dataset.qty); l && setQty(l.key, l.qty + +qty.dataset.d); }
  const th = t.closest('[data-theme]'); if (th) { applyTheme(th.dataset.theme); $$('[data-theme]').forEach((b) => b.setAttribute('aria-pressed', b === th)); }
});
document.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-newsletter]'); if (!f) return;
  e.preventDefault(); const i = $('input', f), n = $('.form-note', f);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value)) { n.textContent = 'Please enter a valid email address.'; n.className = 'form-note err'; i.focus(); return; }
  n.textContent = 'Thank you — a welcome letter is on its way.'; n.className = 'form-note ok'; f.reset();
});
document.addEventListener('keydown', (e) => { if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); } });
document.addEventListener('route', (e) => { markNav(e.detail.path); closeAll(); $('#app').focus({ preventScroll: true }); });

start();
