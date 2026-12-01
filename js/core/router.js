/** Minimal History-API router with page transitions. Routes: [pattern, handler]. */
const routes = [];
export const route = (pattern, handler) => routes.push([new RegExp('^' + pattern.replace(/:(\w+)/g, '(?<$1>[^/]+)') + '/?$'), handler]);
let outlet, notFound;
export const setOutlet = (el, nf) => { outlet = el; notFound = nf; };

export function navigate(url, { replace = false } = {}) {
  const u = new URL(url, location.origin);
  if (u.origin !== location.origin) { location.href = url; return; }
  const same = u.pathname + u.search === location.pathname + location.search;
  history[replace || same ? 'replaceState' : 'pushState']({}, '', u.pathname + u.search + u.hash);
  render();
}
let token = 0;
export async function render() {
  const t = ++token;
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const query = new URLSearchParams(location.search);
  let match; for (const [re, h] of routes) { const m = re.exec(path); if (m) { match = { h, params: m.groups || {} }; break; } }
  const view = match ? match.h : notFound;
  outlet.classList.add('leaving');
  await new Promise((r) => setTimeout(r, 90));
  if (t !== token) return;
  outlet.classList.remove('leaving');
  outlet.innerHTML = '';
  const res = await view({ params: match?.params || {}, query, path, outlet });
  if (t !== token) return;
  if (typeof res === 'string') outlet.innerHTML = res;
  else if (res) { outlet.innerHTML = res.html; res.mount?.(outlet); }
  outlet.classList.remove('entering'); void outlet.offsetWidth; outlet.classList.add('entering');
  if (!location.hash) window.scrollTo(0, 0);
  document.dispatchEvent(new CustomEvent('route', { detail: { path, query } }));
}
export function start() {
  addEventListener('popstate', render);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-link], a[href^="/"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || a.hasAttribute('download')) return;
    const href = a.getAttribute('href'); if (!href || href.startsWith('//')) return;
    e.preventDefault(); navigate(href);
  });
  render();
}
