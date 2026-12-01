import { THEMES, DEFAULT_THEME } from '../config/themes.js';
import { store as ls } from './util.js';

let current = DEFAULT_THEME;
export const currentTheme = () => current;
export function applyTheme(key) {
  const t = THEMES[key] || THEMES[DEFAULT_THEME]; current = THEMES[key] ? key : DEFAULT_THEME;
  Object.entries(t.vars).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
  document.documentElement.dataset.theme = current;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.vars['--paper']);
  ls.set('ch.theme', current);
}
export function initTheme() {
  const q = new URLSearchParams(location.search).get('theme');
  applyTheme(q && THEMES[q] ? q : ls.get('ch.theme', DEFAULT_THEME));
}
