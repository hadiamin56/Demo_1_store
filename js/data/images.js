/**
 * Image manifest — the single source of truth for photography.
 * key -> { id: Unsplash photo id, alt, pos: CSS object-position, focus: [x,y] used for detail crops }
 *
 * `npm run images` downloads every entry, then writes optimised WebP files to /assets/img:
 *   {key}-480.webp, {key}-960.webp, {key}-1600.webp  (+ {key}--d1 / --d2 detail crops for products)
 * To re-skin the demo for another business, replace ids here (or drop your own files into /assets/img
 * using the same naming) and run `npm run images`. Photography © respective photographers, Unsplash License.
 */
export const IMAGES = {
  // — Editorial —
  hero:        { id: '1610030469983-98e550d6193c', alt: 'Woman draped in a purple and gold zari silk saree against a crimson wall', pos: '50% 25%' },
  lake:        { id: '1595815771614-ade9d652a65d', alt: 'Painted wooden houseboats on a still lake beneath snow-covered mountains', pos: '50% 60%' },
  story1:      { id: '1506905925346-21bda4d32df4', alt: 'Snow peaks rising above a sea of cloud at dusk', pos: '50% 50%' },
  story2:      { id: '1464822759023-fed622ff2c3b', alt: 'Green alpine valley with pine forest below high mountains', pos: '50% 50%' },
  about1:      { id: '1470071459604-3b5ec3a7fe05', alt: 'Mist drifting over green hills at first light', pos: '50% 50%' },
  about2:      { id: '1469474968028-56623f02e42e', alt: 'Rocky ridgeline and soft evening light over the valley', pos: '50% 50%' },
  // — Collections —
  'col-shawls':      { id: '1571513800374-df1bbe650e56', alt: 'Woman in a long warm-toned wrap coat holding dried flowers', pos: '50% 35%' },
  'col-fabrics':     { id: '1600166898405-da9535204843', alt: 'Rolled gold-patterned woven rug resting on fringe', pos: '50% 40%' },
  'col-traditional': { id: '1595777457583-95e059d581b8', alt: 'Woman in a floral festive dress in soft daylight', pos: '50% 30%' },
  'col-essentials':  { id: '1532336414038-cf19250c5757', alt: 'Brass bowls filled with whole spices on a wooden table', pos: '50% 50%' },
  'col-home':        { id: '1618220179428-22790b461013', alt: 'Styled room with brass console, plants and an orange armchair', pos: '50% 50%' },
  // — Promotions —
  'promo-winter':  { id: '1512436991641-6745cdb1723f', alt: 'Rail of cream, camel, rust and patterned layers on white hangers', pos: '50% 40%' },
  'promo-wedding': { id: '1594938328870-9623159c8c99', alt: 'Man in a royal blue tailored suit with pocket square', pos: '50% 30%' },
  // — Shawls & Wraps —
  'p-wrap':     { id: '1434389677669-e08b4cac3105', alt: 'Cream open-knit fringed wrap on a wooden hanger', focus: [0.5, 0.65] },
  'p-dupatta':  { id: '1583391733956-3750e0ff4e8b', alt: 'Ivory embroidered net dupatta and anarkali in motion', pos: '50% 35%', focus: [0.5, 0.35] },
  'p-knit':     { id: '1558769132-cb1aea458c5e', alt: 'Hand-knit merino cardigans in oat and cocoa on a rail', pos: '60% 50%', focus: [0.62, 0.45] },
  'p-cape':     { id: '1539109136881-3be0616acf4b', alt: 'Woman in a cornflower-blue wool coat belted at the waist', pos: '50% 40%', focus: [0.4, 0.5] },
  // — Fabrics & Textiles —
  'p-linen':    { id: '1528458909336-e7a0adfed0a5', alt: 'Close view of natural undyed linen weave', focus: [0.5, 0.5] },
  'p-lace':     { id: '1509319117193-57bab727e09d', alt: 'Ivory lace voile draped over a hanger', focus: [0.45, 0.6] },
  'p-kilim':    { id: '1594040226829-7f251ab46d80', alt: 'Hand-woven kilim in red, teal and ochre geometric bands', focus: [0.5, 0.5] },
  // — Traditional & Tailored —
  'p-saree':    { id: '1617627143750-d86bc21e42bb', alt: 'Woman in a red and gold silk saree with temple jewellery', pos: '50% 30%', focus: [0.5, 0.45] },
  'p-suit3':    { id: '1594938298603-c8148c4dae35', alt: 'Blue windowpane three-piece suit with white shirt and tie', pos: '50% 30%', focus: [0.5, 0.35] },
  'p-suit2':    { id: '1507679799987-c73779587ccf', alt: 'Midnight navy suit with striped tie, jacket being buttoned', pos: '50% 35%', focus: [0.5, 0.4] },
  'p-suit-cobalt': { id: '1617137968427-85924c800a22', alt: 'Man striding in a cobalt blue slim-fit suit', pos: '50% 30%', focus: [0.5, 0.4] },
  'p-tunic':    { id: '1584030373081-f37b7bb4fa8e', alt: 'Pale striped linen tunic hanging against a wall', pos: '50% 40%', focus: [0.5, 0.45] },
  // — Everyday Essentials —
  'p-honey1':   { id: '1558642452-9d2a7deb7f62', alt: 'Honey dripping from a wooden dipper into a jar', focus: [0.5, 0.4] },
  'p-honey2':   { id: '1471943311424-646960669fbc', alt: 'Jar of golden honey beside orange blossom and a mandarin', focus: [0.5, 0.45] },
  'p-almond':   { id: '1508061253366-f7da158b6d46', alt: 'Heap of whole raw almonds', focus: [0.5, 0.5] },
  'p-spice':    { id: '1506368249639-73a05d6f6488', alt: 'Silver spoons of ground spices laid on a pale table', focus: [0.5, 0.5] },
  'p-spice2':   { id: '1596040033229-a9821ebd058d', alt: 'Whole spices and dried chillies scattered on white boards', focus: [0.4, 0.4] },
  'p-tea':      { id: '1544787219-7f47ccb76574', alt: 'Cup of milky tea beside two cookies on a wooden board', focus: [0.5, 0.45] },
  // — Home & Living —
  'p-plates':   { id: '1578749556568-bc2c40e68b61', alt: 'Stack of hand-glazed blue stoneware plates on a wooden table', focus: [0.5, 0.45] },
  'p-cups':     { id: '1610701596007-11502861dcfa', alt: 'Speckled stoneware cups on a pale shelf', focus: [0.45, 0.68] },
  'p-vases':    { id: '1584589167171-541ce45f1eea', alt: 'Two turned-wood bud vases with green leaves', focus: [0.5, 0.5] },
  'p-tableware':{ id: '1610701596061-2ecf227e85b2', alt: 'Cream tableware, bowls and wooden boards on a table', focus: [0.5, 0.5] },
  'p-pillow':   { id: '1584100936595-c0654b55a2e2', alt: 'White goose-down pillow against a saffron wall', focus: [0.35, 0.72] },
  'p-bed':      { id: '1540518614846-7eded433c457', alt: 'Bed dressed in white linen with rust velvet ottomans', focus: [0.5, 0.6] },
  'p-frames':   { id: '1513519245088-0e12902e5a38', alt: 'Gallery wall of framed prints above a shelf with plants', focus: [0.5, 0.5] },
};
