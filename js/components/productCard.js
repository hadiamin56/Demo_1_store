import { esc, money, img, icon } from '../core/util.js';
import { isWished } from '../core/store.js';
import { collectionOf } from '../core/catalog.js';

export const stockLabel = (p) => (p.stock === 'out' ? 'Sold out' : p.stock === 'low' ? 'Only a few left' : 'In stock');

/** variant: '' | 'tall' | 'wide' — editorial composition control (aspect ratio + grid span set in CSS). */
export function productCard(p, { variant = '', sizes = '(min-width:900px) 25vw, 50vw', list = false } = {}) {
  const wished = isWished(p.id);
  const off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  const unitNote = p.unit === 'metre' ? '<span class="per">/ metre</span>' : '';
  return `<article class="pcard ${variant} ${list ? 'is-list' : ''} ${p.stock === 'out' ? 'is-out' : ''}">
    <div class="pcard-media">
      <a href="/product/${p.id}" class="pcard-link" aria-label="${esc(p.name)}">
        ${img(p.images[0], { sizes, cls: 'pcard-img a' })}${img(p.images[1], { sizes, cls: 'pcard-img b' })}
      </a>
      ${p.badge || off ? `<span class="badge ${off ? 'sale' : ''}">${off ? `−${off}%` : esc(p.badge)}</span>` : ''}
      <button class="wish" type="button" data-wish="${p.id}" aria-pressed="${wished}" aria-label="${wished ? 'Remove from' : 'Add to'} wishlist: ${esc(p.name)}">${icon('heart')}</button>
      <button class="quick" type="button" data-quick="${p.id}" ${p.stock === 'out' ? 'disabled' : ''} aria-label="Quick add ${esc(p.name)} to bag"><span class="quick-t">${p.stock === 'out' ? 'Sold out' : 'Quick add'}</span>${icon('plus')}</button>
    </div>
    <div class="pcard-body">
      <p class="kind">${esc(p.kind)}</p>
      <h3 class="pname"><a href="/product/${p.id}">${esc(p.name)}</a></h3>
      <p class="price"><b>${money(p.price)}</b>${unitNote}${p.was ? `<s>${money(p.was)}</s>` : ''}</p>
      ${list ? `<p class="pdesc">${esc(p.desc)}</p><p class="stock s-${p.stock}">${stockLabel(p)} · ${esc(collectionOf(p.collection).short)}</p>` : ''}
    </div>
  </article>`;
}
