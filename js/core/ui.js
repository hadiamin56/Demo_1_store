import { $, $$, icon } from './util.js';

/** Toast (aria-live) */
export function toast(msg, { action } = {}) {
  const host = $('#toasts'); if (!host) return;
  const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status');
  el.innerHTML = `${icon('check')}<span>${msg}</span>${action ? `<button type="button" class="toast-act">${action.label}</button>` : ''}`;
  if (action) el.querySelector('.toast-act').addEventListener('click', () => { action.fn(); el.remove(); });
  host.appendChild(el);
  requestAnimationFrame(() => el.classList.add('in'));
  setTimeout(() => { el.classList.remove('in'); setTimeout(() => el.remove(), 300); }, 3200);
}

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
let open = [];
/** Opens a layer (drawer/sheet/overlay) with scrim, focus trap, Esc to close, scroll lock. */
export function openLayer(el, { onClose } = {}) {
  if (el.classList.contains('open')) return;
  const last = document.activeElement;
  el.classList.add('open'); el.setAttribute('aria-hidden', 'false');
  document.documentElement.classList.add('lock');
  const scrim = $('#scrim'); scrim.classList.add('on');
  const entry = { el, last, onClose };
  open.push(entry);
  const focusable = $$(FOCUSABLE, el).filter((n) => n.offsetParent !== null);
  (el.querySelector('[data-autofocus]') || focusable[0] || el).focus({ preventScroll: true });
  return entry;
}
export function closeLayer(el) {
  const i = open.findIndex((o) => o.el === el); if (i < 0) return;
  const [{ last, onClose }] = open.splice(i, 1);
  el.classList.remove('open'); el.setAttribute('aria-hidden', 'true');
  if (!open.length) { document.documentElement.classList.remove('lock'); $('#scrim').classList.remove('on'); }
  onClose?.(); last?.focus?.({ preventScroll: true });
}
export const closeAll = () => [...open].reverse().forEach((o) => closeLayer(o.el));
export const isOpen = (el) => el.classList.contains('open');

document.addEventListener('keydown', (e) => {
  if (!open.length) return;
  const top = open[open.length - 1].el;
  if (e.key === 'Escape') { closeLayer(top); return; }
  if (e.key === 'Tab') {
    const f = $$(FOCUSABLE, top).filter((n) => n.offsetParent !== null); if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
document.addEventListener('click', (e) => { if (e.target.id === 'scrim') closeAll(); });
