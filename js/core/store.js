/** Cart, wishlist, session and orders — tiny pub/sub store persisted to localStorage. */
import { BRAND } from '../config/brand.js';
import { byId } from '../data/products.js';
import { store as ls } from './util.js';

const state = {
  cart: ls.get('ch.cart', []),          // [{ key, id, opts:{Colour:'Ivory'}, qty }]
  wish: ls.get('ch.wish', []),          // [productId]
  user: ls.get('ch.user', null),
  orders: ls.get('ch.orders', []),
  promo: ls.get('ch.promo', null),
};
const subs = new Set();
const emit = (what) => { ls.set('ch.cart', state.cart); ls.set('ch.wish', state.wish); ls.set('ch.user', state.user); ls.set('ch.orders', state.orders); ls.set('ch.promo', state.promo); subs.forEach((f) => f(what)); };
export const subscribe = (f) => (subs.add(f), () => subs.delete(f));
export const get = () => state;

export const defaultOpts = (p) => Object.fromEntries((p.options || []).map((o) => [o.name, o.values[0].v]));
export const unitPrice = (p, opts = {}) => p.price + (p.options || []).reduce((s, o) => s + (o.values.find((v) => v.v === opts[o.name])?.delta || 0), 0);
export const unitWas = (p, opts = {}) => (p.was ? p.was + (unitPrice(p, opts) - p.price) : null);
const keyOf = (id, opts) => id + '|' + Object.entries(opts).sort().map(([k, v]) => `${k}:${v}`).join(',');

export function addToCart(id, opts, qty = 1) {
  const p = byId(id); if (!p || p.stock === 'out') return false;
  opts = opts || defaultOpts(p);
  const key = keyOf(id, opts);
  const line = state.cart.find((l) => l.key === key);
  line ? (line.qty = Math.min(20, line.qty + qty)) : state.cart.push({ key, id, opts, qty });
  emit('cart'); return true;
}
export function setQty(key, qty) { const l = state.cart.find((x) => x.key === key); if (!l) return; l.qty = Math.max(0, Math.min(20, qty)); if (!l.qty) state.cart = state.cart.filter((x) => x !== l); emit('cart'); }
export const removeLine = (key) => { state.cart = state.cart.filter((l) => l.key !== key); emit('cart'); };
export const clearCart = () => { state.cart = []; state.promo = null; emit('cart'); };
export const cartCount = () => state.cart.reduce((n, l) => n + l.qty, 0);

export function lines() {
  return state.cart.map((l) => { const p = byId(l.id); return p ? { ...l, p, unit: unitPrice(p, l.opts), total: unitPrice(p, l.opts) * l.qty } : null; }).filter(Boolean);
}
export function totals(shipKey = 'standard') {
  const ls_ = lines();
  const subtotal = ls_.reduce((s, l) => s + l.total, 0);
  const rate = state.promo ? BRAND.promoCodes[state.promo] || 0 : 0;
  const discount = Math.round(subtotal * rate);
  const after = subtotal - discount;
  const shipping = !ls_.length ? 0 : after >= BRAND.freeShippingAt && shipKey === 'standard' ? 0 : BRAND.shipping[shipKey].price;
  const total = after + shipping;
  const tax = Math.round(total - total / (1 + BRAND.taxRate));
  return { subtotal, discount, shipping, total, tax, count: cartCount(), toFree: Math.max(0, BRAND.freeShippingAt - after) };
}
export function applyPromo(code) { const c = (code || '').trim().toUpperCase(); if (BRAND.promoCodes[c]) { state.promo = c; emit('cart'); return true; } return false; }
export const clearPromo = () => { state.promo = null; emit('cart'); };

export const isWished = (id) => state.wish.includes(id);
export function toggleWish(id) { const on = !isWished(id); state.wish = on ? [...state.wish, id] : state.wish.filter((x) => x !== id); emit('wish'); return on; }

export const signIn = (u) => { state.user = u; emit('user'); };
export const signOut = () => { state.user = null; emit('user'); };
export function placeOrder(data) {
  const t = totals(data.ship);
  const order = { id: 'CH' + Math.floor(100000 + Math.random() * 899999), at: Date.now(), lines: lines().map((l) => ({ id: l.id, opts: l.opts, qty: l.qty, unit: l.unit })), totals: t, ...data };
  state.orders = [order, ...state.orders].slice(0, 10);
  state.cart = []; state.promo = null; emit('order'); return order;
}
