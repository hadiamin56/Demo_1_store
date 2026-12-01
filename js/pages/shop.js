import { COLLECTIONS } from '../data/collections.js';
import { PRODUCTS } from '../data/products.js';
import { $, $$, esc, money, icon, debounce } from '../core/util.js';
import { filterProducts, facets, PRICE_RANGE, collectionOf } from '../core/catalog.js';
import { productCard } from '../components/productCard.js';
import { openLayer, closeLayer } from '../core/ui.js';
import { setMeta } from '../core/seo.js';

const [PMIN, PMAX] = PRICE_RANGE;
const SORTS = [['featured', 'Featured'], ['new', 'Newest'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['rating', 'Top rated']];
const ALL_KEYS = ['Material', 'Colour'];

const parse = (params, q) => {
  const attrs = {}; for (const [k, v] of q) if (k.startsWith('f_')) attrs[k.slice(2)] = v.split('|').filter(Boolean);
  return { collection: params.collection || null, q: q.get('q') || '', sort: q.get('sort') || 'featured', view: q.get('view') || 'grid',
    min: q.has('min') ? +q.get('min') : PMIN, max: q.has('max') ? +q.get('max') : PMAX,
    stock: q.get('stock') === '1', new: q.get('new') === '1', sale: q.get('sale') === '1', attrs };
};
const toURL = (s) => {
  const q = new URLSearchParams();
  if (s.q) q.set('q', s.q); if (s.sort !== 'featured') q.set('sort', s.sort); if (s.view !== 'grid') q.set('view', s.view);
  if (s.min > PMIN) q.set('min', s.min); if (s.max < PMAX) q.set('max', s.max);
  if (s.stock) q.set('stock', 1); if (s.new) q.set('new', 1); if (s.sale) q.set('sale', 1);
  for (const [k, v] of Object.entries(s.attrs)) if (v.length) q.set('f_' + k, v.join('|'));
  const qs = q.toString(); return (s.collection ? `/shop/${s.collection}` : '/shop') + (qs ? '?' + qs : '');
};
const query = (s) => ({ ...s, min: s.min > PMIN ? s.min : null, max: s.max < PMAX ? s.max : null });

export function shop({ params, query: q }) {
  const s = parse(params, q);
  const col = s.collection ? collectionOf(s.collection) : null;
  if (s.collection && !col) return null;
  const title = s.q ? `Results for “${s.q}”` : s.new ? 'New arrivals' : s.sale ? 'On offer' : col ? col.name : 'All products';
  setMeta({ title, description: col?.tagline });
  const html = `
  <div class="page shop">
    <header class="page-head">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/shop">Shop</a>${col ? `<span>/</span><span aria-current="page">${esc(col.short)}</span>` : ''}</nav>
      <h1 data-title>${esc(title)}</h1>
      <p class="page-lede" data-lede>${esc(col ? col.tagline : s.new ? 'The newest pieces, straight from the atelier and the farm.' : 'Everything the house makes, grows and gathers.')}</p>
    </header>
    <nav class="col-nav" aria-label="Collections"><ul>
      <li><a href="/shop" class="${!col ? 'on' : ''}">All</a></li>
      ${COLLECTIONS.map((c) => `<li><a href="/shop/${c.id}" class="${col?.id === c.id ? 'on' : ''}">${esc(c.short)}</a></li>`).join('')}</ul></nav>
    <div class="toolbar">
      <button class="btn btn-line btn-sm filter-btn" type="button" data-open-filters>${icon('sliders')}Filters<i class="count on" data-fcount></i></button>
      <label class="tb-search">${icon('search')}<span class="sr">Search within results</span><input type="search" data-q placeholder="Search products" value="${esc(s.q)}"></label>
      <p class="tb-count" data-count aria-live="polite"></p>
      <label class="tb-sort"><span>Sort</span><select data-sort>${SORTS.map(([v, l]) => `<option value="${v}" ${s.sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <div class="view-toggle" role="group" aria-label="Layout"><button type="button" data-view="grid" aria-pressed="${s.view === 'grid'}" aria-label="Grid view">${icon('tiles')}</button><button type="button" data-view="list" aria-pressed="${s.view === 'list'}" aria-label="List view">${icon('list')}</button></div>
    </div>
    <div class="shop-body">
      <aside id="filters" class="filters layer sheet" aria-label="Filters" aria-hidden="true"></aside>
      <div class="results"><div data-active class="active"></div><div data-grid></div></div>
    </div>
  </div>`;
  return { html, mount: (root) => mountShop(root, s) };
}

function mountShop(root, s) {
  const filtersEl = $('#filters', root), grid = $('[data-grid]', root);
  const base = () => (s.collection ? PRODUCTS.filter((p) => p.collection === s.collection) : PRODUCTS);
  const keys = () => (s.collection ? collectionOf(s.collection).filters : ALL_KEYS);

  const renderFilters = (n) => {
    const fx = facets(keys(), base());
    const active = activeCount();
    const toggle = (k, label, on) => `<label class="switch"><input type="checkbox" data-flag="${k}" ${on ? 'checked' : ''}><span class="sw"></span><span>${label}</span></label>`;
    filtersEl.innerHTML = `
      <div class="f-head"><h2>Filters</h2><button class="icon-btn" type="button" data-fclose aria-label="Close filters">${icon('close')}</button></div>
      <div class="f-scroll">
        <fieldset><legend>Availability</legend>${toggle('stock', 'In stock only', s.stock)}${toggle('sale', 'On offer', s.sale)}${toggle('new', 'New arrivals', s.new)}</fieldset>
        <fieldset class="f-price"><legend>Price</legend>
          <div class="range" style="--a:${((s.min - PMIN) / (PMAX - PMIN)) * 100}%;--b:${((s.max - PMIN) / (PMAX - PMIN)) * 100}%">
            <input type="range" data-min min="${PMIN}" max="${PMAX}" step="100" value="${s.min}" aria-label="Minimum price"><input type="range" data-max min="${PMIN}" max="${PMAX}" step="100" value="${s.max}" aria-label="Maximum price"></div>
          <p class="range-out"><span>${money(s.min)}</span><span>${money(s.max)}</span></p></fieldset>
        ${fx.map((f) => `<fieldset><legend>${esc(f.key)}</legend><div class="fchips">${f.values.map(([v, c]) => { const on = (s.attrs[f.key] || []).includes(v);
          return `<label class="fchip ${on ? 'on' : ''}"><input type="checkbox" data-attr="${esc(f.key)}" value="${esc(v)}" ${on ? 'checked' : ''}><span>${esc(v)}</span><small>${c}</small></label>`; }).join('')}</div></fieldset>`).join('')}
      </div>
      <div class="f-foot"><button class="btn btn-line" type="button" data-clear ${active ? '' : 'disabled'}>Clear all</button><button class="btn btn-ink" type="button" data-fclose>Show <b data-n>${n}</b> <span data-nl>${n === 1 ? 'result' : 'results'}</span></button></div>`;
  };
  const activeCount = () => Object.values(s.attrs).reduce((a, v) => a + v.length, 0) + (s.stock ? 1 : 0) + (s.new ? 1 : 0) + (s.sale ? 1 : 0) + (s.min > PMIN || s.max < PMAX ? 1 : 0);

  const paint = ({ filters = true } = {}) => {
    const list = filterProducts(query(s));
    $('[data-count]', root).textContent = `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`;
    const ac = activeCount(); const fc = $('[data-fcount]', root); fc.textContent = ac || ''; fc.hidden = !ac;
    const chips = [];
    Object.entries(s.attrs).forEach(([k, v]) => v.forEach((x) => chips.push([`attr:${k}:${x}`, x])));
    if (s.stock) chips.push(['stock', 'In stock']); if (s.sale) chips.push(['sale', 'On offer']); if (s.new) chips.push(['new', 'New']);
    if (s.min > PMIN || s.max < PMAX) chips.push(['price', `${money(s.min)} – ${money(s.max)}`]);
    $('[data-active]', root).innerHTML = chips.length ? `<ul class="achips">${chips.map(([k, l]) => `<li><button type="button" data-rm="${esc(k)}">${esc(l)}${icon('close', 'sm')}</button></li>`).join('')}<li><button type="button" class="link-btn" data-clear>Clear all</button></li></ul>` : '';
    if (filters) renderFilters(list.length); else { const n = $('[data-n]', filtersEl); if (n) { n.textContent = list.length; $('[data-nl]', filtersEl).textContent = list.length === 1 ? 'result' : 'results'; } }
    grid.innerHTML = list.length
      ? `<div class="grid ${s.view === 'list' ? 'is-list' : ''}">${list.map((p) => productCard(p, { list: s.view === 'list', sizes: s.view === 'list' ? '(min-width:900px) 220px, 40vw' : '(min-width:1200px) 24vw, (min-width:900px) 32vw, 50vw' })).join('')}</div>`
      : `<div class="empty big"><div class="empty-ic">${icon('search')}</div><h3>Nothing matches those filters</h3><p>Loosen a filter or two — or start again.</p><button class="btn btn-ink" type="button" data-clear>Reset filters</button></div>`;
    $$('[data-view]', root).forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === s.view));
    history.replaceState({}, '', toURL(s));
  };

  const reset = () => { s.q = ''; s.min = PMIN; s.max = PMAX; s.stock = s.new = s.sale = false; s.attrs = {}; $('[data-q]', root).value = ''; paint(); };
  paint();

  root.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('[data-sort]')) { s.sort = t.value; paint({ filters: false }); }
    else if (t.matches('[data-flag]')) { s[t.dataset.flag] = t.checked; paint(); }
    else if (t.matches('[data-attr]')) { const k = t.dataset.attr; const cur = new Set(s.attrs[k] || []); t.checked ? cur.add(t.value) : cur.delete(t.value); s.attrs[k] = [...cur]; paint(); }
  });
  root.addEventListener('input', (e) => {
    const t = e.target;
    if (t.matches('[data-min],[data-max]')) {
      const lo = +$('[data-min]', filtersEl).value, hi = +$('[data-max]', filtersEl).value;
      if (t.matches('[data-min]')) s.min = Math.min(lo, hi - 100); else s.max = Math.max(hi, lo + 100);
      t.value = t.matches('[data-min]') ? s.min : s.max;
      const r = $('.range', filtersEl); r.style.setProperty('--a', ((s.min - PMIN) / (PMAX - PMIN)) * 100 + '%'); r.style.setProperty('--b', ((s.max - PMIN) / (PMAX - PMIN)) * 100 + '%');
      $('.range-out', filtersEl).innerHTML = `<span>${money(s.min)}</span><span>${money(s.max)}</span>`;
      applyPrice();
    } else if (t.matches('[data-q]')) { s.q = t.value.trim(); applyQ(); }
  });
  const applyPrice = debounce(() => paint({ filters: false }), 120);
  const applyQ = debounce(() => paint({ filters: true }), 200);

  root.addEventListener('click', (e) => {
    const t = e.target;
    if (t.closest('[data-open-filters]')) { openLayer(filtersEl); return; }
    if (t.closest('[data-fclose]')) { closeLayer(filtersEl); return; }
    if (t.closest('[data-clear]')) { reset(); return; }
    const rm = t.closest('[data-rm]');
    if (rm) { const k = rm.dataset.rm;
      if (k.startsWith('attr:')) { const [, key, ...rest] = k.split(':'); s.attrs[key] = (s.attrs[key] || []).filter((x) => x !== rest.join(':')); }
      else if (k === 'price') { s.min = PMIN; s.max = PMAX; } else s[k] = false;
      paint(); return; }
    const v = t.closest('[data-view]'); if (v) { s.view = v.dataset.view; paint({ filters: false }); }
  });
}
