import { BRAND } from '../config/brand.js';
import { IMAGES } from '../data/images.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = new Intl.NumberFormat(BRAND.locale, { style: 'currency', currency: BRAND.currency, maximumFractionDigits: 0 });
export const money = (n) => fmt.format(n);
export const debounce = (fn, ms = 160) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
export const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};

/** Responsive <img> from the local manifest. `sizes` hints layout width to the browser. */
export function img(key, { sizes = '100vw', cls = '', eager = false, alt, fit } = {}) {
  const m = IMAGES[key] || {};
  const isCrop = key.includes('--');
  const ws = isCrop ? [480, 960, 1200] : [480, 960, 1600];
  const srcset = ws.map((w) => `/assets/img/${key}-${w}.webp ${w}w`).join(', ');
  const base = key.split('--')[0];
  const pos = IMAGES[base]?.pos || m.pos || '50% 50%';
  const a = alt ?? IMAGES[base]?.alt ?? '';
  return `<img class="img ${cls}" src="/assets/img/${key}-${ws[1]}.webp" srcset="${srcset}" sizes="${sizes}" alt="${esc(a)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'} style="object-position:${fit || pos}" onload="this.classList.add('is-in')">`;
}

export const icons = {
  bag: '<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  tiles: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2.2 2.2L15 10"/>',
  truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  return: '<path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 0 12"/>',
  seal: '<circle cx="12" cy="10" r="5"/><path d="m9 14-1 7 4-2 4 2-1-7"/>',
  star: '<path d="m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8L12 3Z"/>',
  trash: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
};
export const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n] || ''}</svg>`;

/** The Chinar leaf mark + wordmark. Swap this SVG/markup to re-brand. */
export const logoMark = (size = 26) => `<svg class="logo-mark" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 2.5 19.2 9.6 26.8 7.4 24.2 14.6 30 17.8 22.4 19.2 23.4 25.6 16 22.8 8.6 25.6 9.6 19.2 2 17.8 7.8 14.6 5.2 7.4 12.8 9.6Z"/><path d="M16 22.4V30" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`;
export const logo = (cls = '') => `<span class="logo ${cls}">${logoMark()}<span class="logo-word"><b>Chinar</b><i>House</i></span></span>`;
