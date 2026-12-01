/**
 * THEME PRESETS — design tokens only. Colours + type. Applied as CSS custom properties on <html>.
 * Try them live: add ?theme=fabric | grocery | boutique to any URL (or use the footer switcher).
 */
export const THEMES = {
  chinar: {
    label: 'Heritage Shawls', note: 'Chinar — autumn rust & deep valley green',
    vars: { '--paper': '#f4efe6', '--paper-2': '#ebe3d5', '--ink': '#17150f', '--ink-2': '#4a463c', '--line': '#d9cfbd', '--accent': '#b2401f', '--accent-ink': '#ffffff', '--deep': '#1e3b36', '--deep-ink': '#f4efe6', '--sand': '#e4dac8',
      '--font-display': "'Fraunces', 'Iowan Old Style', Georgia, serif", '--font-body': "'Hanken Grotesk', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" },
  },
  fabric: {
    label: 'Fabric Merchant', note: 'Indigo & madder-red dye house',
    vars: { '--paper': '#f1f0ec', '--paper-2': '#e6e5df', '--ink': '#111522', '--ink-2': '#424759', '--line': '#d3d3cc', '--accent': '#c2352a', '--accent-ink': '#ffffff', '--deep': '#18264a', '--deep-ink': '#eef0f6', '--sand': '#dedcd3',
      '--font-display': "'Fraunces', Georgia, serif", '--font-body': "'Hanken Grotesk', system-ui, sans-serif" },
  },
  grocery: {
    label: 'Grocery & Pantry', note: 'Fresh market green & citrus',
    vars: { '--paper': '#f6f3ea', '--paper-2': '#ece8da', '--ink': '#14211a', '--ink-2': '#44524a', '--line': '#d8d6c3', '--accent': '#e3851a', '--accent-ink': '#14211a', '--deep': '#15402c', '--deep-ink': '#f6f3ea', '--sand': '#e6e2cf',
      '--font-display': "'Fraunces', Georgia, serif", '--font-body': "'Hanken Grotesk', system-ui, sans-serif" },
  },
  boutique: {
    label: 'Fashion Boutique', note: 'Noir, blush & champagne',
    vars: { '--paper': '#f7f3f1', '--paper-2': '#eee7e3', '--ink': '#161316', '--ink-2': '#51494f', '--line': '#ddd3cf', '--accent': '#a2345b', '--accent-ink': '#ffffff', '--deep': '#1b1519', '--deep-ink': '#f7f3f1', '--sand': '#e8dcd7',
      '--font-display': "'Fraunces', Georgia, serif", '--font-body': "'Hanken Grotesk', system-ui, sans-serif" },
  },
};
export const DEFAULT_THEME = 'chinar';
