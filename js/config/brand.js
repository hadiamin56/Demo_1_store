/**
 * BRAND CONFIG — everything that makes this "Chinar House" lives here (and in themes.js / data/*).
 * Swap this file + data to re-skin the template for a shawl maker, fabric merchant, boutique or grocer.
 */
export const BRAND = {
  name: 'Chinar House',
  short: 'Chinar',
  tagline: 'Heritage retail from the valley, since 1952',
  est: '1952',
  city: 'Srinagar',
  locale: 'en-IN',
  currency: 'INR',
  freeShippingAt: 5000,
  taxRate: 0.05,            // GST shown as included in prices
  promoCodes: { CHINAR10: 0.1, WELCOME: 0.05 },
  shipping: { standard: { label: 'Standard delivery', note: '3–5 working days', price: 150 }, express: { label: 'Express delivery', note: '1–2 working days', price: 350 } },
  contact: { email: 'care@chinarhouse.example', phone: '+91 194 000 0000', address: 'Residency Road, Srinagar, J&K 190001', hours: 'Mon–Sat · 10:00–19:00 IST' },
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Pinterest', href: 'https://www.pinterest.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
    { label: 'WhatsApp', href: 'https://wa.me/' },
  ],
  nav: [
    { label: 'Shop', href: '/shop' },
    { label: 'Collections', href: '/shop', mega: true },
    { label: 'New Arrivals', href: '/shop?new=1' },
    { label: 'About', href: '/about' },
  ],
  hero: {
    eyebrow: 'The Autumn Atelier · 2026',
    title: ['Woven in', 'the valley.', 'Worn for a', 'lifetime.'],
    accent: 'lifetime.',
    lede: 'Seventy years of shawl-makers, tailors and pantry-keepers — gathered in one house. Slow-made, honestly priced, delivered to your door.',
    cta: { label: 'Shop the edit', href: '/shop' },
    cta2: { label: 'Our story', href: '/about' },
    caption: 'No. 07 — Zari silk, hand-finished',
  },
  story: {
    eyebrow: 'Heritage & craft',
    title: 'Made slowly, by people we know by name.',
    body: 'Every Chinar House piece begins with someone we have worked with for years — a weaver in Budgam, a spice-grower in Pampore, a tailor three streets from our first shop. We buy less, pay fairly and keep what we make honest.',
    pillars: [
      { n: '01', t: 'Sourced at altitude', d: 'Fibre from high-pasture herds, saffron and almonds from named family farms. Nothing anonymous.' },
      { n: '02', t: 'Finished by hand', d: 'Every stole is washed, stretched and checked by an artisan before it earns our label.' },
      { n: '03', t: 'Guaranteed for life', d: 'If a seam fails or a weave loosens, we mend it. A promise we have kept since 1952.' },
    ],
    stats: [['70+', 'years trading'], ['120', 'artisan families'], ['38k', 'orders delivered']],
    quote: '“Buy one good thing, and look after it.”',
    quoteBy: 'Ghulam Nabi, founder',
  },
  promos: [
    { id: 'layers', eyebrow: 'Seasonal edit', title: 'The Layering Edit', text: 'Wraps, knits and easy layers in oat, camel and rust.', cta: 'Shop the edit', href: '/shop/shawls', image: 'promo-winter', tag: 'Up to 25% off' },
    { id: 'wedding', eyebrow: 'Save the date', title: 'Wedding season, tailored', text: 'Bespoke suiting and festive wear, fitted within 10 days.', cta: 'See tailoring', href: '/shop/traditional', image: 'promo-wedding', tag: 'Free alterations' },
  ],
  trust: [
    { icon: 'shield', t: 'Secure payments', d: 'UPI, cards & net-banking, encrypted end-to-end.' },
    { icon: 'truck', t: 'Free delivery over ₹5,000', d: 'Insured shipping across India, tracked.' },
    { icon: 'return', t: '15-day easy returns', d: 'Changed your mind? Return it, no questions.' },
    { icon: 'seal', t: 'Authenticity promised', d: 'Every piece ships with its maker’s card.' },
  ],
  testimonials: [
    { q: 'The wrap arrived in a cotton pouch with a note from the weaver. It feels like it has been in the family for years.', n: 'Aaliyah R.', c: 'Delhi', p: 'Ivory Fringe Wrap' },
    { q: 'Ordered fabric by the metre for a sofa — the kilim weave is even better than the photos. Swatches in two days.', n: 'Tarun M.', c: 'Bengaluru', p: 'Kilim Weave Fabric' },
    { q: 'Tailored my wedding suit in nine days, perfect fit. The honey and almonds I added to the box were a lovely surprise.', n: 'Imran H.', c: 'Mumbai', p: 'Windowpane Three-Piece' },
  ],
  newsletter: { title: 'Letters from the valley', text: 'New arrivals, harvest dispatches and an invitation to our atelier sales. Twice a month, never more.' },
  footerLinks: {
    Shop: [['All products', '/shop'], ['New arrivals', '/shop?new=1'], ['On offer', '/shop?sale=1'], ['Wishlist', '/wishlist']],
    House: [['Our story', '/about'], ['Craft & care', '/info/care'], ['Contact', '/info/contact']],
    Support: [['Shipping', '/info/shipping'], ['Returns & exchanges', '/info/returns'], ['Size & fabric guide', '/info/size-guide'], ['FAQs', '/info/faq']],
  },
  policies: [['Privacy', '/info/privacy'], ['Terms', '/info/terms'], ['Shipping', '/info/shipping'], ['Returns', '/info/returns']],
};
