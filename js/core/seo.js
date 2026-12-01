import { BRAND } from '../config/brand.js';
import { $ } from './util.js';

export function setMeta({ title, description, image, jsonld } = {}) {
  document.title = title ? `${title} — ${BRAND.name}` : `${BRAND.name} — ${BRAND.tagline}`;
  const d = description || 'Shawls, fabrics, tailored wear, pantry goods and homeware — slow-made and delivered across India.';
  const set = (sel, attr, val) => { const n = $(sel); if (n) n.setAttribute(attr, val); };
  set('meta[name="description"]', 'content', d);
  set('meta[property="og:title"]', 'content', document.title);
  set('meta[property="og:description"]', 'content', d);
  if (image) set('meta[property="og:image"]', 'content', new URL(image, location.origin).href);
  set('link[rel="canonical"]', 'href', location.origin + location.pathname);
  let ld = $('#jsonld'); if (ld) ld.remove();
  if (jsonld) { ld = document.createElement('script'); ld.id = 'jsonld'; ld.type = 'application/ld+json'; ld.textContent = JSON.stringify(jsonld); document.head.appendChild(ld); }
}
