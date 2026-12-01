/**
 * COLLECTIONS — category names, imagery and which product attributes become filters.
 * `filters` lists keys from product.attrs, so a fabric store can filter by Width and a grocer by Weight/Origin
 * without any change to the shop or product components.
 */
export const COLLECTIONS = [
  { id: 'shawls', name: 'Shawls & Wraps', short: 'Shawls', tagline: 'Wool, merino and fine net — made to be passed on.', image: 'col-shawls', filters: ['Material', 'Craft', 'Colour'], unit: 'piece' },
  { id: 'fabrics', name: 'Fabrics & Textiles', short: 'Fabrics', tagline: 'By the metre, cut to order, with swatches in 48 hours.', image: 'col-fabrics', filters: ['Material', 'Width', 'Colour'], unit: 'metre' },
  { id: 'traditional', name: 'Traditional & Tailored', short: 'Traditional', tagline: 'Sarees, festive wear and made-to-measure suiting.', image: 'col-traditional', filters: ['Fabric', 'Fit', 'Colour'], unit: 'piece' },
  { id: 'essentials', name: 'Everyday Essentials', short: 'Essentials', tagline: 'Honey, nuts, spices and tea from named valley farms.', image: 'col-essentials', filters: ['Type', 'Origin', 'Weight'], unit: 'pack' },
  { id: 'home', name: 'Home & Living', short: 'Home', tagline: 'Stoneware, linens and objects for slower rooms.', image: 'col-home', filters: ['Material', 'Room', 'Colour'], unit: 'piece' },
];
