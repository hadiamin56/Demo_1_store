import { PRODUCTS } from '../data/products.js';
import { COLLECTIONS } from '../data/collections.js';

export const collectionOf = (id) => COLLECTIONS.find((c) => c.id === id);
const haystack = (p) => [p.name, p.kind, collectionOf(p.collection)?.name, ...Object.values(p.attrs).flat()].join(' ').toLowerCase();

export function search(q, list = PRODUCTS) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return list;
  return list.map((p) => { const h = haystack(p); const name = p.name.toLowerCase();
    let s = 0; for (const t of terms) { if (!h.includes(t)) return null; s += name.includes(t) ? 3 : 1; }
    return [p, s]; }).filter(Boolean).sort((a, b) => b[1] - a[1]).map(([p]) => p);
}

/** Facet values for a collection's configured filter keys (or none for the "all" view). */
export function facets(keys, list) {
  return keys.map((key) => {
    const counts = new Map();
    list.forEach((p) => [].concat(p.attrs[key] ?? []).forEach((v) => counts.set(v, (counts.get(v) || 0) + 1)));
    return { key, values: [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true })) };
  }).filter((f) => f.values.length);
}

export function filterProducts(f) {
  let list = f.collection ? PRODUCTS.filter((p) => p.collection === f.collection) : [...PRODUCTS];
  if (f.q) list = search(f.q, list);
  if (f.new) list = list.filter((p) => p.isNew);
  if (f.sale) list = list.filter((p) => p.was);
  if (f.stock) list = list.filter((p) => p.stock !== 'out');
  if (f.min != null) list = list.filter((p) => p.price >= f.min);
  if (f.max != null) list = list.filter((p) => p.price <= f.max);
  for (const [key, vals] of Object.entries(f.attrs || {})) if (vals.length) list = list.filter((p) => vals.some((v) => [].concat(p.attrs[key] ?? []).includes(v)));
  const sorters = {
    featured: (a, b) => (b.featured || 0) - (a.featured || 0) || b.reviews - a.reviews,
    new: (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.reviews - a.reviews,
    low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
  };
  return list.sort(sorters[f.sort] || sorters.featured);
}
export const PRICE_RANGE = [Math.floor(Math.min(...PRODUCTS.map((p) => p.price)) / 100) * 100, Math.ceil(Math.max(...PRODUCTS.map((p) => p.price)) / 1000) * 1000];
