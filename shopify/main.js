/* Somnia storefront — static prototype. Bag and wishlist live in localStorage; nothing is sent anywhere. */

let FREE_SHIP = 55; // placeholder threshold, USD. Somnia is based in California
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

const FABRICS = {
  silk: {
    name: '100% silk', kicker: 'Coolest to the touch',
    line: 'Fluid mulberry silk with a low, even sheen. It moves heat away from the body and goes in the machine on a cold delicate cycle.',
    feel: 'Fluid, cool', warmth: 2, care: 'Machine wash cold, in a bag',
  },
  cotton: {
    name: '100% cotton', kicker: 'Crisp and airy',
    line: 'Tightly woven cotton that feels like a good shirt on day one and softens with every wash. Breathes easily on warm nights.',
    feel: 'Crisp, dry', warmth: 3, care: 'Machine wash warm',
  },
};

const P = [
  { id: 'feather-satin-set', name: 'Feather Trim Silk Satin Pajama Set', fabric: 'silk', fabricName: '100% silk satin with feather trim', cat: 'silk', price: 305, was: 435, colour: 'Cream', hex: '#f1e6cf', img: 'p-feather-front',
    video: 'feather-set-walk', gallery: ['p-feather-side', 'p-feather-arms'],
    colours: [
      { name: 'Cream', hex: '#f1e6cf', img: 'p-feather-front', video: 'feather-set-walk', gallery: ['l-feather-bath', 'p-feather-side', 'p-feather-arms'] },
      { name: 'Black', hex: '#17161a', img: 'p-feather-black-front', fit: 1, video: 'feather-set-walk-black', filmBg: '#c7bdb5', gallery: ['p-feather-black-side', 'p-feather-black-arms', 'p-feather-black-pockets'] },
      { name: 'Burgundy', hex: '#5a1426', img: 'p-feather-burgundy-front', video: 'feather-set-walk-burgundy', filmBg: '#b2a8a0', gallery: ['p-feather-burgundy-side', 'p-feather-burgundy-arms', 'p-feather-burgundy-pocket'] },
    ],
    fab: { name: '100% silk satin', line: 'A fluid silk satin with a soft, even sheen, finished with a full feather trim at each cuff and trouser hem.', care: 'Hand wash cold, keep the feathers dry' },
    careLong: 'Hand wash cold or dry clean. Keep the feather trim out of water where you can, shake it out and let it air dry, and never tumble dry or iron over the feathers.',
    lede: 'The one for getting ready, staying in and being photographed. An oversized satin shirt and wide-leg trouser in cream, with feather cuffs and feather hems that move when you do.',
    details: ['Oversized shirt with notch lapel collar and covered buttons', 'Dropped shoulder and wide sleeve with feather cuffs', 'Wide-leg trouser with elastic waist and feather hems', 'Model wears size S'] },
  { id: 'forest-check-set', name: 'Brushed Cotton Check Pajama Set', fabric: 'cotton', fabricName: '100% brushed cotton', cat: 'cotton', price: 140, was: 200, colour: 'Forest', hex: '#4a4a3c', img: 'p-check-front', word: 'check', video: 'forest-check-set-walk',
    gallery: ['p-check-side', 'p-check-arms', 'p-check-pockets'],
    colours: [
      { name: 'Forest', hex: '#4a4a3c', img: 'p-check-front', video: 'forest-check-set-walk', gallery: ['l-check-bed', 'p-check-side', 'p-check-arms', 'p-check-pockets'] },
      { name: 'Cloud', hex: '#e9e7e2', img: 'p-check-cloud-front', video: 'check-set-walk-cloud', gallery: ['p-check-cloud-side', 'p-check-cloud-arms', 'p-check-cloud-pockets'] },
    ],
    fab: { name: '100% brushed cotton', line: 'A soft cotton brushed on the surface so it feels warm the moment you put it on, woven in a fine check.', care: 'Machine wash cold', feel: 'Soft, brushed, warm', warmth: 4 },
    pitch: 'for cold nights and slow mornings.',
    lede: 'A long-sleeve shirt and wide-leg trouser in brushed cotton check, with contrast piping and Somnia stitched on the chest. In dark forest green or pale cloud grey.',
    details: ['Oversized shirt with notch collar and contrast piping', 'Wide-leg trouser with pockets', 'Somnia embroidered on the chest and at the waist', 'Model wears size S'] },
  { id: 'leopard-shirt-set', name: 'Leopard Print Silk Shirt & Shorts Pajama Set', fabric: 'silk', fabricName: '100% silk satin', cat: 'silk', price: 305, was: 435, colour: 'Leopard', hex: '#a9773f', img: 'p-leopard-shirt-front', word: 'leopard', video: 'leopard-shirt-set-walk', filmBg: '#bbb6ae',
    gallery: ['p-leopard-shirt-side', 'p-leopard-shirt-arms', 'p-leopard-shirt-hip'],
    fab: { name: '100% silk satin', line: 'A fluid silk satin with a soft sheen, printed all over in a small golden leopard spot.', care: 'Machine wash cold, in a bag' },
    pitch: 'a little bit wild. a lot of sleep.',
    lede: 'An oversized long-sleeve shirt with a matching short in small-spot leopard. Buttoned up for bed, thrown over a tee for breakfast.',
    details: ['Oversized long-sleeve shirt with notch collar', 'Matching short with a curved hem', 'Elastic waist', 'Model wears size S'] },
  { id: 'leopard-cami-set', name: 'Leopard Print Silk Cami & Shorts Pajama Set', fabric: 'silk', fabricName: '100% silk', cat: 'silk', price: 305, was: 435, colour: 'Leopard', hex: '#c9a57f', img: 'p-leopard-cami-front', word: 'cami', video: 'leopard-cami-set-walk', filmBg: '#b4ab9f',
    gallery: ['l-cami-sofa', 'p-leopard-cami-side', 'l-cami-door-2', 'p-leopard-cami-arms', 'l-cami-pillows', 'p-leopard-cami-hip', 'l-cami-door-1', 'p-leopard-cami-back-hands'],
    fab: { name: '100% silk', line: 'A fine, light silk with a soft sheen, printed in a large leopard spot and trimmed in blush pink.', care: 'Machine wash cold, in a bag', warmth: 2, feel: 'Light, smooth, cool' },
    pitch: 'the least you can wear to bed. the most fun.',
    lede: 'A scoop-neck cami and a low-rise short in 100% silk, in big-spot leopard, with thin straps and a blush pink trim. Made for warm nights and warm sleepers.',
    details: ['Scoop-neck cami with thin straps', 'Low-rise short', 'Blush pink trim at the neckline and waist', 'Model wears size S'] },
  { id: 'leopard-prowl-set', name: 'Prowling Leopard Silk Pajama Set', fabric: 'silk', fabricName: '100% silk', cat: 'silk', price: 305, was: 435, colour: 'Ivory', hex: '#efe6d8', img: 'p-prowl-front', video: 'leopard-prowl-set-walk',
    gallery: ['p-prowl-side', 'p-prowl-arms', 'p-prowl-hip'],
    fab: { name: '100% silk', line: 'A smooth ivory silk, printed with large hand-drawn leopards and finished with dark piping.', care: 'Machine wash cold, in a bag' },
    lede: 'A long-sleeve shirt and wide-leg trouser in ivory 100% silk, with big prowling leopards drawn across it and dark piping at every edge. The grown-up leopard.',
    details: ['Shirt with notch collar, chest pocket and dark piping', 'Wide-leg trouser with elastic waist', 'Large prowling leopard print', 'Model wears size S'] },
  { id: 'big-cat-cami-set', name: 'Big Cat Print Silk Cami & Trouser Pajama Set', fabric: 'silk', fabricName: '100% silk', cat: 'silk', price: 305, was: 435, colour: 'Ivory', hex: '#f1e8dc', img: 'p-bigcat-front', video: 'big-cat-cami-set-walk',
    gallery: ['l-bigcat-sofa', 'p-bigcat-side', 'p-bigcat-arms', 'p-bigcat-hands-back'],
    fab: { name: '100% silk', line: 'A smooth ivory silk, printed with oversized hand-painted leopards in black with flecks of cobalt blue.', care: 'Machine wash cold, in a bag' },
    lede: 'A loose cami with thin straps and a wide-leg trouser with a deep turned-up cuff, in ivory 100% silk with oversized painted leopards and a few cobalt-blue spots.',
    details: ['V-neck cami with thin straps', 'Wide-leg trouser with elastic waist and turned-up cuff', 'Oversized leopard print with cobalt-blue spots', 'Model wears size S'] },
  { id: 'cake-satin-set', name: 'Cake Print Silk Satin Pajama Set', fabric: 'silk', fabricName: '100% silk satin', cat: 'silk', price: 305, was: 435, colour: 'Butter', hex: '#f5ecc0', img: 'p-cake-front', video: 'cake-set-walk',
    gallery: ['p-cake-side', 'p-cake-arms'],
    fab: { name: '100% silk satin', line: 'A fluid silk satin with a soft sheen in pale butter yellow, printed all over with little vintage cakes.', care: 'Machine wash cold, in a bag' },
    lede: 'A long-sleeve shirt and wide-leg trouser in butter-yellow satin, covered in heart cakes, cherry cakes and tiered cakes. Pajamas for birthdays, and for every night that should feel like one.',
    details: ['Relaxed shirt with notch collar, piping and cuffed sleeves', 'Wide-leg trouser with elastic waist', 'All-over cake print', 'Model wears size S'] },
  { id: 'toile-lace-robe', name: 'Toile Print Silk Satin Robe with Lace Trim', fabric: 'silk', fabricName: '100% silk satin with lace trim', cat: 'silk', price: 305, was: 435, colour: 'Rose', hex: '#e56a9c', img: 'p-toile-front', video: 'toile-robe-walk', robe: 1,
    gallery: ['p-toile-side', 'p-toile-arms', 'p-toile-hands-back'],
    fab: { name: '100% silk satin with lace trim', line: 'A fluid silk satin with a soft sheen in pale pink, printed with a raspberry toile of trees and deer and finished with scalloped lace.', care: 'Hand wash cold or dry clean' },
    careLong: 'Hand wash cold or dry clean. Wash it on its own the first time, keep the lace away from zips and hooks, skip the bleach and fabric softener, and dry flat out of direct sun.',
    lede: 'A mid-calf wrap robe in pale pink satin, printed with a raspberry toile of trees and deer. Lace runs down the front and opens into wide bell cuffs, and the belt ties in a bow.',
    details: ['Wrap front with a lace-trimmed neckline and front edge', 'Wide bell cuffs in scalloped lace', 'Matching printed belt', 'Falls to mid-calf', 'Model wears size S'] },
  { id: 'gingerbread-set', name: 'Gingerbread Brushed Cotton Holiday Pajama Set', fabric: 'cotton', fabricName: '100% brushed cotton', cat: 'cotton', price: 145, was: 207, colour: 'Cream', hex: '#efe2cf', img: 'p-ginger-front', video: 'gingerbread-set-walk',
    gallery: ['p-ginger-side', 'p-ginger-arms', 'p-ginger-pockets'],
    fab: { name: '100% brushed cotton', line: 'A soft cotton brushed on the surface so it feels warm the moment you put it on, in cream with a knit-style holiday pattern.', care: 'Machine wash cold', feel: 'Soft, brushed, warm', warmth: 4 },
    lede: 'A long-sleeve shirt and wide-leg trouser in brushed cream cotton, banded with gingerbread figures, little green trees and red stitching. For December mornings and matching photos.',
    details: ['Shirt with notch collar and chest pocket', 'Wide-leg trouser with elastic waist and pockets', 'Banded gingerbread and tree pattern', 'Model wears size S'] },
  { id: 'watercolour-set', name: 'Watercolour Print Silk Pajama Set', fabric: 'silk', fabricName: '100% silk', cat: 'silk', price: 305, was: 435, colour: 'Watercolour', hex: '#b9c4e6', img: 'p-water-front', video: 'watercolour-set-walk',
    gallery: ['p-water-side', 'p-water-arms'],
    fab: { name: '100% silk', line: 'A smooth silk printed with soft washes of blue, green, orange and pink that run into each other like wet paint.', care: 'Machine wash cold, in a bag' },
    lede: 'A long-sleeve shirt and wide-leg trouser in 100% silk, printed like a watercolour: periwinkle, leaf green, orange and pink bleeding into each other. No two panels look the same.',
    details: ['Shirt with notch collar, contrast trim and a chest pocket', 'Wide-leg trouser with elastic waist and a piped cuff', 'All-over watercolour print', 'Model wears size S'] },
  { id: 'stripe-couples-set', name: 'His & Hers Striped Cotton Pajama Set', fabric: 'cotton', fabricName: '100% cotton', cat: 'cotton', price: 160, was: 229, pair: 1, colour: 'Blush & Sand', hex: '#e6cfc0', img: 'p-stripe-front', video: 'stripe-couples-set-walk',
    gallery: ['p-stripe-lean', 'p-stripe-arms', 'p-stripe-straight'],
    fab: { name: '100% cotton', line: 'Pure cotton with a woven stripe: soft, breathable and easy to wash, and it gets softer every time.', care: 'Machine wash cold' },
    lede: 'Two matching sets in one: hers in cream with a fine blush stripe, his in sand with a brown stripe. Long-sleeve shirts and straight trousers in 100% cotton, sold together as a pair. Pick a size for each of you.',
    details: ['Two full sets: a shirt and trouser for her, a shirt and trouser for him', 'Notch collar and button front on both shirts', 'Elastic-waist trousers with pockets', '100% cotton', 'Choose her size and his size separately'] },
  { id: 'santa-knit-set', name: 'Santa Leopard Cashmere Blend Knit Holiday Set', fabric: 'cotton', fabricName: 'Cashmere blend knit', cat: 'santa', santa: 1, price: 155, was: 221, colour: 'Santa leopard', hex: '#8a5a3a', img: 'p-knit-santa-front', video: 'santa-knit-set-walk',
    gallery: ['p-knit-santa-side', 'p-knit-santa-pockets', 'p-knit-santa-arms'],
    fab: { name: 'Cashmere blend knit', kicker: 'Soft and warm', line: 'A thick, soft cashmere blend knit with the pattern knitted into the fabric: brown leopard spots with a Santa in a red hat tucked between them.', care: 'Hand wash cold or dry clean', feel: 'Soft, thick, warm', warmth: 5 },
    careLong: 'Hand wash cold with a wool or cashmere detergent, or dry clean. Do not wring: press the water out in a towel, reshape while damp and dry flat, because hanging a wet knit stretches it. Do not bleach or tumble dry.',
    lede: 'The set the campaign is named after. A cropped crew-neck sweater and wide-leg trouser in a brown leopard cashmere blend knit, with small Santa faces in red hats hiding between the spots. Festive from across the room, funny up close.',
    details: ['Cropped crew-neck sweater with wide sleeves', 'Wide-leg trouser with a fold-over waistband and drawstring', 'Leopard and Santa pattern knitted in', 'Cashmere blend knit', 'Model wears size S'] },
  { id: 'leopard-knit-set', name: 'Leopard Cashmere Blend Knit Lounge Set', fabric: 'cotton', fabricName: 'Cashmere blend knit', cat: 'santa', santa: 1, price: 150, was: 214, colour: 'Leopard', hex: '#b08a5a', img: 'p-knit-leopard-front', video: 'leopard-knit-set-walk',
    gallery: ['p-knit-leopard-side', 'p-knit-leopard-hips', 'p-knit-leopard-arms'],
    fab: { name: 'Cashmere blend knit', kicker: 'Soft and warm', line: 'A thick, soft cashmere blend knit with a large leopard spot knitted in, in tan and dark brown.', care: 'Hand wash cold or dry clean', feel: 'Soft, thick, warm', warmth: 5 },
    careLong: 'Hand wash cold with a wool or cashmere detergent, or dry clean. Do not wring: press the water out in a towel, reshape while damp and dry flat, because hanging a wet knit stretches it. Do not bleach or tumble dry.',
    lede: 'A cropped crew-neck sweater and wide-leg trouser in a tan and brown leopard cashmere blend knit. Warm enough for the sofa in December, good enough to answer the door in.',
    details: ['Cropped crew-neck sweater with wide sleeves', 'Wide-leg trouser with a fold-over waistband and drawstring', 'Large leopard pattern knitted in', 'Cashmere blend knit', 'Model wears size S'] },
  { id: 'burgundy-knit-set', name: 'Burgundy Cashmere Blend Knit Lounge Set', fabric: 'cotton', fabricName: 'Cashmere blend knit', cat: 'santa', santa: 1, price: 130, was: 186, colour: 'Burgundy', hex: '#5a1f2a', img: 'p-knit-burgundy-front', video: 'burgundy-knit-set-walk',
    gallery: ['p-knit-burgundy-side', 'p-knit-burgundy-hands-back', 'p-knit-burgundy-arms'],
    fab: { name: 'Cashmere blend knit', kicker: 'Soft and warm', line: 'A thick, soft cashmere blend knit in a deep burgundy, plain so the colour does the work.', care: 'Hand wash cold or dry clean', feel: 'Soft, thick, warm', warmth: 5 },
    careLong: 'Hand wash cold with a wool or cashmere detergent, or dry clean. Do not wring: press the water out in a towel, reshape while damp and dry flat, because hanging a wet knit stretches it. Do not bleach or tumble dry.',
    lede: 'A cropped crew-neck sweater and wide-leg trouser in deep burgundy cashmere blend knit. The quiet one of the three: one colour, head to ankle, for the days between the parties.',
    details: ['Cropped crew-neck sweater with wide sleeves', 'Wide-leg trouser with a fold-over waistband and drawstring', 'Solid burgundy knit', 'Cashmere blend knit', 'Model wears size S'] },
  { id: 'silk-eye-mask', name: 'Five More Minutes Silk Sleep Mask', fabric: 'silk', fabricName: '100% silk', cat: 'silk', price: 58, was: 68, colour: 'Cream', hex: '#efe3cc', img: 'p-eye-mask', oneSize: 1,
    fab: { name: '100% silk', line: 'Smooth silk with a soft sheen, cool against the skin and gentle on lashes and hair.', care: 'Hand wash cold' },
    careLong: 'Hand wash cold with a mild detergent, press the water out in a towel and dry flat out of direct sun. Do not wring, bleach or tumble dry.',
    lede: 'A cream silk eye mask with a ruffled edge and "Five more minutes" embroidered across the front in soft grey. For lie-ins, naps and long flights.',
    details: ['Ruffled silk edge', '"Five more minutes" embroidered in grey', 'Silk-covered elastic strap', 'One size'] },
  /* catalogue:start (written by redesign/v71/build.py, do not edit by hand) */
  {"id": "prima-midi-dress", "name": "Prima Feather Midi Dress", "cat": "dresses", "wear": 1, "price": 965, "fabricName": "97% polyester, 3% elastane, natural feather trim", "colour": "Black", "hex": "#17161a", "img": "p-m001-01",
    colours: [
      {"name": "Black", "hex": "#17161a", "img": "p-m001-01", "gallery": ["p-m001-02", "p-m001-03", "p-m001-04", "p-m001-05", "p-m001-06", "p-m001-07"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "97% polyester, 3% elastane, natural feather trim", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted off-the-shoulder midi dress with a boa of natural white feathers flecked with black. The feathers are made as separate sleeves that slip over the arms.",
    details: ["Off-the-shoulder neckline", "Fitted shape, midi length", "Separate sleeves in natural white feathers with black flecks"] },
  {"id": "prima-mini-dress", "name": "Prima Feather Mini Dress", "cat": "dresses", "wear": 1, "price": 860, "fabricName": "97% polyester, 3% elastane, natural feather trim", "colour": "Black", "hex": "#17161a", "img": "p-m002-01",
    colours: [
      {"name": "Black", "hex": "#17161a", "img": "p-m002-01", "gallery": ["p-m002-02", "p-m002-03", "p-m002-04", "p-m002-05", "p-m002-06", "p-m002-07", "p-m002-08"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "97% polyester, 3% elastane, natural feather trim", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted off-the-shoulder mini dress with a boa of natural white feathers and black accents. The feathers are made as separate sleeves that slip over the arms and frame the shoulders.",
    details: ["Off-the-shoulder neckline", "Fitted shape, mini length", "Separate sleeves in natural white feathers with black accents"] },
  {"id": "mystique-fishtail-skirt", "name": "Mystique Fishtail Skirt", "cat": "skirts", "wear": 1, "price": 360, "fabricName": "97% polyester, 3% elastane", "colour": "Black", "hex": "#17161a", "img": "p-m003-01",
    colours: [
      {"name": "Black", "hex": "#17161a", "img": "p-m003-01", "gallery": ["p-m003-02", "p-m003-03", "p-m003-04"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "97% polyester, 3% elastane", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A long black skirt cut close through the hip and thigh that opens into a fishtail at the hem.",
    details: ["Fitted through the hip and thigh", "Fishtail hem", "Floor length"] },
  {"id": "allure-halter-corset", "name": "Allure Halter Corset Top", "cat": "tops", "wear": 1, "price": 860, "fabricName": "97% polyester, 3% elastane", "colour": "Black", "hex": "#17161a", "img": "p-m004-01",
    colours: [
      {"name": "Black", "hex": "#17161a", "img": "p-m004-01", "gallery": ["p-m004-02", "p-m004-03", "p-m004-04"], "sizes": ["XS-S", "M-L", "XL"]},
    ],
    fab: {"name": "97% polyester, 3% elastane", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A black halter corset top with a deep plunging neckline.",
    details: ["Halter neck", "Deep plunging neckline", "Corset body"] },
  {"id": "marina-glow-mini-dress", "name": "Marina Glow Sequin Mini Dress", "cat": "dresses", "wear": 1, "price": 475, "fabricName": "95% polyester, 5% spandex", "colour": "Pink", "hex": "#f3b9c6", "img": "p-m005-01",
    colours: [
      {"name": "Pink", "hex": "#f3b9c6", "img": "p-m005-01", "gallery": ["p-m005-02", "p-m005-03", "p-m005-04", "p-m005-05"], "sizes": ["XS", "S", "M", "L"]},
      {"name": "Red", "hex": "#c8102e", "img": "p-m006-01", "gallery": ["p-m006-02", "p-m006-03", "p-m006-04", "p-m006-05", "p-m006-06"], "sizes": ["XS", "S", "M", "L"]},
      {"name": "Black", "hex": "#17161a", "img": "p-m007-01", "gallery": ["p-m007-02", "p-m007-03", "p-m007-04", "p-m007-05", "p-m007-06"], "sizes": ["XS", "S", "M", "L"]},
      {"name": "Rose", "hex": "#d9a79f", "img": "p-m008-01", "gallery": ["p-m008-02", "p-m008-03", "p-m008-04", "p-m008-05", "p-m008-06"], "sizes": ["XS", "S", "M", "L"]},
      {"name": "White", "hex": "#f4f1ea", "img": "p-m009-01", "gallery": ["p-m009-02", "p-m009-03", "p-m009-04"], "sizes": ["XS", "S", "M", "L"]},
      {"name": "Blue", "hex": "#a9cdea", "img": "p-m010-01", "gallery": ["p-m010-02", "p-m010-03", "p-m010-04", "p-m010-05"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "95% polyester, 5% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A mini dress in stretch mesh covered in sequins, with a high neck and a scalloped hem. It pulls on with no zip, so if you are between two sizes, think about the fit before you choose.",
    details: ["Stretch mesh with all-over sequins", "High neck, sleeveless", "No zip: it pulls on", "Lightly fitted"] },
  {"id": "selene-gown", "name": "Selene Sequin Gown", "cat": "dresses", "wear": 1, "price": 1000, "fabricName": "95% polyester, 5% spandex", "colour": "Pink", "hex": "#f3b9c6", "img": "p-m011-01",
    colours: [
      {"name": "Pink", "hex": "#f3b9c6", "img": "p-m011-01", "gallery": ["p-m011-02", "p-m011-03", "p-m011-04"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Blue", "hex": "#a9cdea", "img": "p-m012-01", "gallery": ["p-m012-02", "p-m012-03", "p-m012-04", "p-m012-05", "p-m012-06"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Red", "hex": "#c8102e", "img": "p-m013-01", "gallery": ["p-m013-02", "p-m013-03", "p-m013-04"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Silver", "hex": "#cfd2d6", "img": "p-m039-01", "gallery": ["p-m039-02", "p-m039-03", "p-m039-04", "p-m039-05", "p-m039-06"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "95% polyester, 5% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A floor-length gown embroidered all over with shimmering sequins that shift with the light as you move. It is cut close to the body.",
    details: ["All-over sequins", "Close fit", "Floor length"] },
  {"id": "luna-cape-skirt-set", "name": "Luna Cape 2.0 Sequin Cape & Skirt Set", "cat": "sets", "wear": 1, "price": 965, "fabricName": "95% polyester, 5% spandex", "colour": "Blue", "hex": "#a9cdea", "img": "p-m014-01",
    colours: [
      {"name": "Blue", "hex": "#a9cdea", "img": "p-m014-01", "gallery": ["p-m014-02", "p-m014-03", "p-m014-04"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Red", "hex": "#c8102e", "img": "p-m015-01", "gallery": ["p-m015-02", "p-m015-03", "p-m015-04", "p-m015-05"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Black", "hex": "#17161a", "img": "p-m016-01", "gallery": ["p-m016-02", "p-m016-03", "p-m016-04", "p-m016-05"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Pink", "hex": "#f3b9c6", "img": "p-m017-01", "gallery": ["p-m017-02", "p-m017-03", "p-m017-04", "p-m017-05"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Ivory", "hex": "#efe9dc", "img": "p-m042-01", "gallery": ["p-m042-02", "p-m042-03", "p-m042-04", "p-m042-05", "p-m042-06"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "95% polyester, 5% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A cropped cape and a long skirt covered in thousands of large sequins. The cape opens across the shoulders and the skirt follows the body down to the ankle.",
    details: ["Cropped sequin cape", "Long fitted sequin skirt", "Sold together as a two-piece set"] },
  {"id": "ondina-cutout-gown", "name": "Ondina Cutout Sequin Gown", "cat": "dresses", "wear": 1, "price": 860, "fabricName": "95% polyester, 5% spandex", "colour": "Blue", "hex": "#a9cdea", "img": "p-m018-01",
    colours: [
      {"name": "Blue", "hex": "#a9cdea", "img": "p-m018-01", "gallery": ["p-m018-02", "p-m018-03", "p-m018-04", "p-m018-05"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Pink", "hex": "#f3b9c6", "img": "p-m019-01", "gallery": ["p-m019-02", "p-m019-03", "p-m019-04"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Red", "hex": "#c8102e", "img": "p-m020-01", "gallery": ["p-m020-02", "p-m020-03", "p-m020-04"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Ivory", "hex": "#efe9dc", "img": "p-m044-01", "gallery": ["p-m044-02", "p-m044-03", "p-m044-04", "p-m044-05", "p-m044-06", "p-m044-07", "p-m044-08"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "95% polyester, 5% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A long gown in large raised sequins that look like drops of water and sea foam, with a halter neck and cutouts at the waist.",
    details: ["Large raised sequins", "Halter neck", "Cutouts at the waist", "Floor length"] },
  {"id": "luna-cape-midi-skirt", "name": "Luna Cape Sequin Skirt", "cat": "skirts", "wear": 1, "price": 645, "fabricName": "95% polyester, 5% spandex", "colour": "Pink", "hex": "#f3b9c6", "img": "p-m021-01",
    colours: [
      {"name": "Pink", "hex": "#f3b9c6", "img": "p-m021-01", "gallery": ["p-m021-02", "p-m021-03"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Blue", "hex": "#a9cdea", "img": "p-m022-01", "gallery": ["p-m022-02"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Red", "hex": "#c8102e", "img": "p-m023-01", "gallery": ["p-m023-02", "p-m023-03", "p-m023-04"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Black", "hex": "#17161a", "img": "p-m024-01", "gallery": ["p-m024-02", "p-m024-03"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Ivory", "hex": "#efe9dc", "img": "p-m041-01", "gallery": ["p-m041-02", "p-m041-03", "p-m041-04"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "95% polyester, 5% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A long sequin skirt that follows the line of the body and lengthens it. It is the skirt from the Luna Cape set, sold on its own.",
    details: ["Large sequin texture", "Fitted, long line", "Pairs with the Luna cropped cape"] },
  {"id": "luna-cropped-cape", "name": "Luna Cropped Sequin Cape", "cat": "tops", "wear": 1, "price": 610, "fabricName": "95% polyester, 5% spandex", "colour": "Red", "hex": "#c8102e", "img": "p-m025-01",
    colours: [
      {"name": "Red", "hex": "#c8102e", "img": "p-m025-01", "gallery": ["p-m025-02", "p-m025-03", "p-m025-04"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Black", "hex": "#17161a", "img": "p-m026-01", "gallery": ["p-m026-02", "p-m026-03", "p-m026-04"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Pink", "hex": "#f3b9c6", "img": "p-m027-01", "gallery": ["p-m027-02", "p-m027-03", "p-m027-04"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Blue", "hex": "#a9cdea", "img": "p-m028-01", "gallery": ["p-m028-02", "p-m028-03", "p-m028-04"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Ivory", "hex": "#efe9dc", "img": "p-m040-01", "gallery": ["p-m040-02", "p-m040-03", "p-m040-04", "p-m040-05"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "95% polyester, 5% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A full cropped cape embroidered with shining sequins. It opens across the shoulders, sits above the waist and catches the light every time you move.",
    details: ["Cropped length", "All-over sequins", "Pairs with the Luna Cape sequin skirt"] },
  {"id": "lumina-halter-top", "name": "Lumina Sequin Halter Top", "cat": "tops", "wear": 1, "price": 325, "fabricName": "95% polyester, 5% spandex", "colour": "Pink", "hex": "#f3b9c6", "img": "p-m029-01",
    colours: [
      {"name": "Pink", "hex": "#f3b9c6", "img": "p-m029-01", "gallery": [], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Blue", "hex": "#a9cdea", "img": "p-m030-01", "gallery": ["p-m030-02", "p-m030-03"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Red", "hex": "#c8102e", "img": "p-m031-01", "gallery": ["p-m031-02", "p-m031-03"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Ivory", "hex": "#efe9dc", "img": "p-m045-01", "gallery": ["p-m045-02", "p-m045-03", "p-m045-04", "p-m045-05"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "95% polyester, 5% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A halter top in mesh covered with large raised sequins, inspired by sunlight on the surface of the sea.",
    details: ["Halter neck", "Large raised sequins on mesh", "Pairs with the Lumina mini skirt"] },
  {"id": "lumina-mini-skirt", "name": "Lumina Sequin Mini Skirt", "cat": "skirts", "wear": 1, "price": 360, "fabricName": "95% polyester, 5% spandex", "colour": "Red", "hex": "#c8102e", "img": "p-m032-01",
    colours: [
      {"name": "Red", "hex": "#c8102e", "img": "p-m032-01", "gallery": ["p-m032-02", "p-m032-03"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Pink", "hex": "#f3b9c6", "img": "p-m033-01", "gallery": ["p-m033-02", "p-m033-03"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Blue", "hex": "#a9cdea", "img": "p-m034-01", "gallery": ["p-m034-02", "p-m034-03"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Ivory", "hex": "#efe9dc", "img": "p-m046-01", "gallery": ["p-m046-02", "p-m046-03", "p-m046-04", "p-m046-05"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "95% polyester, 5% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A mini skirt in large raised sequins, with a surface like shells and light on water.",
    details: ["Mini length", "Large raised sequins", "Pairs with the Lumina halter top"] },
  {"id": "lumina-skirt-set", "name": "Lumina 2.0 Sequin Top & Mini Skirt Set", "cat": "sets", "wear": 1, "price": 465, "fabricName": "95% polyester, 5% spandex", "colour": "Pink", "hex": "#f3b9c6", "img": "p-m035-01",
    colours: [
      {"name": "Pink", "hex": "#f3b9c6", "img": "p-m035-01", "gallery": ["p-m035-02", "p-m035-03", "p-m035-04"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Blue", "hex": "#a9cdea", "img": "p-m036-01", "gallery": ["p-m036-02", "p-m036-03", "p-m036-04", "p-m036-05"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Red", "hex": "#c8102e", "img": "p-m037-01", "gallery": ["p-m037-02", "p-m037-03", "p-m037-04"], "sizes": ["XS", "S", "M", "L"], "pre": 1},
      {"name": "Ivory", "hex": "#efe9dc", "img": "p-m047-01", "gallery": ["p-m047-02", "p-m047-03", "p-m047-04", "p-m047-05", "p-m047-06"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "95% polyester, 5% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "The Lumina halter top and mini skirt sold together. Both are covered in large raised sequins that throw light back like the surface of the water.",
    details: ["Halter top", "Mini skirt", "Large raised sequins", "Sold together as a two-piece set"] },
  {"id": "savanna-leopard-dress", "name": "Savanna Leopard Print Dress", "cat": "dresses", "wear": 1, "price": 750, "fabricName": "97% polyester, 3% elastane", "colour": "Leopard", "hex": "#b98a52", "img": "p-m038-01",
    colours: [
      {"name": "Leopard", "hex": "#b98a52", "img": "p-m038-01", "gallery": ["p-m038-02", "p-m038-03", "p-m038-04", "p-m038-05", "p-m038-06"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "97% polyester, 3% elastane", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted leopard-print dress that follows the figure: it marks the waist, runs close over the hips and gives a long line.",
    details: ["All-over leopard print", "Fitted through the waist and hip"] },
  {"id": "mare-blanche-floral-set", "name": "Maré Blanche Embroidered Organza Set", "cat": "sets", "wear": 1, "price": 500, "fabricName": "97% polyester, 3% elastane", "colour": "White", "hex": "#f4f1ea", "img": "p-m043-01",
    colours: [
      {"name": "White", "hex": "#f4f1ea", "img": "p-m043-01", "gallery": ["p-m043-02", "p-m043-03", "p-m043-04", "p-m043-05", "p-m043-06", "p-m043-07", "p-m043-08"], "sizes": ["XS", "S", "M"]},
    ],
    fab: {"name": "97% polyester, 3% elastane", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A two-piece set in sheer organza with raised embroidery, inspired by the coast and by sea shells. Light and airy to wear.",
    details: ["Sheer organza", "Raised floral embroidery", "Top and skirt, sold together"] },
  {"id": "nerissa-mesh-gown", "name": "Nerissa Shell-Embroidered Mesh Gown", "cat": "dresses", "wear": 1, "price": 865, "fabricName": "97% polyester, 3% elastane, natural shells", "colour": "Ivory", "hex": "#efe9dc", "img": "p-m048-01",
    colours: [
      {"name": "Ivory", "hex": "#efe9dc", "img": "p-m048-01", "gallery": ["p-m048-02", "p-m048-03", "p-m048-04", "p-m048-05", "p-m048-06"], "sizes": ["XS", "S", "M"]},
      {"name": "Brown", "hex": "#5a3626", "img": "p-m049-01", "gallery": ["p-m049-02", "p-m049-03", "p-m049-04", "p-m049-05", "p-m049-06", "p-m049-07", "p-m049-08"], "sizes": ["XS", "S", "M"]},
    ],
    fab: {"name": "97% polyester, 3% elastane, natural shells", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A gown in light sheer mesh, embroidered with natural shells.",
    details: ["Sheer mesh", "Embroidered with natural shells", "Floor length"] },
  {"id": "pearl-tide-skirt-set", "name": "Pearl Tide 2.0 Shell Top & Mini Skirt Set", "cat": "sets", "wear": 1, "price": 895, "fabricName": "62% viscose, 32% nylon, 6% spandex, natural shells", "colour": "Ivory", "hex": "#efe9dc", "img": "p-m050-01",
    colours: [
      {"name": "Ivory", "hex": "#efe9dc", "img": "p-m050-01", "gallery": ["p-m050-02", "p-m050-03", "p-m050-04", "p-m050-05", "p-m050-06", "p-m050-07"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "62% viscose, 32% nylon, 6% spandex, natural shells", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted top and a mini skirt decorated with natural shells, sold together.",
    details: ["Fitted halter top", "Mini skirt", "Natural shell decoration", "Sold together as a two-piece set"] },
  {"id": "pearl-tide-halter-top", "name": "Pearl Tide Shell Halter Top", "cat": "tops", "wear": 1, "price": 645, "fabricName": "62% viscose, 32% nylon, 6% spandex, natural shells", "colour": "White", "hex": "#f4f1ea", "img": "p-m051-01",
    colours: [
      {"name": "White", "hex": "#f4f1ea", "img": "p-m051-01", "gallery": ["p-m051-02", "p-m051-03", "p-m051-04", "p-m051-05"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "62% viscose, 32% nylon, 6% spandex, natural shells", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A halter top in soft stretch fabric, finished with natural shells.",
    details: ["Halter neck", "Soft stretch fabric", "Natural shell trim", "Pairs with the Pearl Tide mini skirt"] },
  {"id": "pearl-tide-mini-skirt", "name": "Pearl Tide Shell Mini Skirt", "cat": "skirts", "wear": 1, "price": 610, "fabricName": "62% viscose, 32% nylon, 6% spandex, natural shells", "colour": "Ivory", "hex": "#efe9dc", "img": "p-m052-01",
    colours: [
      {"name": "Ivory", "hex": "#efe9dc", "img": "p-m052-01", "gallery": ["p-m052-02", "p-m052-03", "p-m052-04", "p-m052-05", "p-m052-06"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "62% viscose, 32% nylon, 6% spandex, natural shells", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A plain mini skirt covered in natural shells, sewn on by hand in layers so they shift and catch the light as you move.",
    details: ["Mini length", "Layered natural shells, sewn by hand", "Pairs with the Pearl Tide halter top"] },
  {"id": "marea-dress", "name": "Marea Shell & Sequin Mesh Dress", "cat": "dresses", "wear": 1, "price": 895, "fabricName": "97% polyester, 3% elastane, natural shells", "colour": "Ivory", "hex": "#efe9dc", "img": "p-m053-01",
    colours: [
      {"name": "Ivory", "hex": "#efe9dc", "img": "p-m053-01", "gallery": ["p-m053-02", "p-m053-03", "p-m053-04", "p-m053-05", "p-m053-06"], "sizes": ["XS", "S", "M"]},
    ],
    fab: {"name": "97% polyester, 3% elastane, natural shells", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A dress in sheer mesh with shimmering sequins and a raised cluster of natural shells, with a deep V neckline.",
    details: ["Sheer mesh with sequins", "Natural shell detail", "Deep V neckline"] },
  {"id": "azzurra-dress", "name": "Azzurra Beaded Sheer Dress", "cat": "dresses", "wear": 1, "price": 860, "fabricName": "97% polyester, 3% elastane", "colour": "Silver", "hex": "#cfd2d6", "img": "p-m054-01",
    colours: [
      {"name": "Silver", "hex": "#cfd2d6", "img": "p-m054-01", "gallery": ["p-m054-02", "p-m054-03", "p-m054-04"], "sizes": ["One size"]},
    ],
    fab: {"name": "97% polyester, 3% elastane", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A sheer dress embroidered all over with glinting beads, like crystals of sea salt in the sun. The shape is simple and follows the figure.",
    details: ["Sheer fabric", "All-over beading", "One size"] },
  {"id": "mermaid-glow-bikini-top", "name": "Mermaid Glow Shell Bikini Top", "cat": "swim", "wear": 1, "price": 465, "fabricName": "80% nylon, 20% spandex, natural shells", "colour": "White", "hex": "#f4f1ea", "img": "p-m055-01",
    colours: [
      {"name": "White", "hex": "#f4f1ea", "img": "p-m055-01", "gallery": ["p-m055-02", "p-m055-03", "p-m055-04", "p-m055-05"], "sizes": ["A", "B"]},
    ],
    fab: {"name": "80% nylon, 20% spandex, natural shells", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A bikini top trimmed with natural shells. Each shell is sewn on by hand, so no two pieces are quite the same.",
    details: ["Natural shell trim, sewn by hand", "Sizes A and B", "Briefs sold separately"] },
  {"id": "mermaid-glow-bikini-briefs", "name": "Mermaid Glow Bikini Briefs", "cat": "swim", "wear": 1, "price": 270, "fabricName": "80% nylon, 20% spandex", "colour": "White", "hex": "#f4f1ea", "img": "p-m056-01",
    colours: [
      {"name": "White", "hex": "#f4f1ea", "img": "p-m056-01", "gallery": ["p-m056-02", "p-m056-03", "p-m056-04"], "sizes": ["S", "M", "L"]},
    ],
    fab: {"name": "80% nylon, 20% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "The bikini briefs that go with the Mermaid Glow shell top.",
    details: ["Bikini briefs", "Top sold separately"] },
  {"id": "cloud-gathered-crop-top", "name": "Cloud Gathered Crop Top", "cat": "tops", "wear": 1, "price": 215, "fabricName": "97% polyester, 3% elastane", "colour": "Ecru", "hex": "#ece4d2", "img": "p-m057-01",
    colours: [
      {"name": "Ecru", "hex": "#ece4d2", "img": "p-m057-01", "gallery": ["p-m057-02", "p-m057-03", "p-m057-04"], "sizes": ["M-L"]},
      {"name": "Light blue", "hex": "#b7d3ea", "img": "p-m058-01", "gallery": ["p-m058-02", "p-m058-03", "p-m058-04"], "sizes": ["XS-S", "M-L"]},
      {"name": "Pink", "hex": "#f3b9c6", "img": "p-m059-01", "gallery": ["p-m059-02", "p-m059-03", "p-m059-04"], "sizes": ["XS-S", "M-L"]},
    ],
    fab: {"name": "97% polyester, 3% elastane", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A cropped top with a full gathered \"cloud\" front and thin straps. The soft stretch fabric has a light sheen, sits close and keeps its shape.",
    details: ["Cropped length", "Gathered front", "Thin straps"] },
  {"id": "wide-jeans", "name": "Low-Rise Wide Jeans", "cat": "pants", "wear": 1, "price": 280, "fabricName": "100% cotton", "colour": "Blue wash", "hex": "#9db7d1", "img": "p-m060-01",
    colours: [
      {"name": "Blue wash", "hex": "#9db7d1", "img": "p-m060-01", "gallery": ["p-m060-02", "p-m060-03", "p-m060-04", "p-m060-05", "p-m060-06"], "sizes": ["28", "29"]},
    ],
    fab: {"name": "100% cotton", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "Low-rise jeans with a wide leg and a loose, nineties shape, finished with contrast white details.",
    details: ["Low rise", "Wide leg", "Contrast white details", "Sizes are waist sizes"] },
  {"id": "baggy-jeans", "name": "Baggy High-Rise Jeans", "cat": "pants", "wear": 1, "price": 280, "fabricName": "100% cotton", "colour": "Blue wash", "hex": "#9db7d1", "img": "p-m061-01",
    colours: [
      {"name": "Blue wash", "hex": "#9db7d1", "img": "p-m061-01", "gallery": ["p-m061-02", "p-m061-03", "p-m061-04", "p-m061-05", "p-m061-06"], "sizes": ["25", "26", "27", "28", "29"]},
    ],
    fab: {"name": "100% cotton", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "High-rise baggy jeans with a wide leg and a worn, vintage wash.",
    details: ["High rise", "Wide leg", "Worn vintage wash", "Sizes are waist sizes"] },
  {"id": "redflag-jeans", "name": "Redflag Straight Red Jeans", "cat": "pants", "wear": 1, "price": 280, "fabricName": "100% cotton", "colour": "Red", "hex": "#c8102e", "img": "p-m062-01",
    colours: [
      {"name": "Red", "hex": "#c8102e", "img": "p-m062-01", "gallery": ["p-m062-02", "p-m062-03", "p-m062-04", "p-m062-05", "p-m062-06"], "sizes": ["26", "27", "28", "29", "30"]},
    ],
    fab: {"name": "100% cotton", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "Straight jeans in a strong red, with a high rise. The leg is relaxed and the fit at the waist is clean.",
    details: ["High rise", "Straight leg", "Sizes are waist sizes"] },
  {"id": "reverse-jeans", "name": "Reverse Layered-Waist Jeans", "cat": "pants", "wear": 1, "price": 280, "fabricName": "100% cotton", "colour": "Blue wash", "hex": "#9db7d1", "img": "p-m063-01",
    colours: [
      {"name": "Blue wash", "hex": "#9db7d1", "img": "p-m063-01", "gallery": ["p-m063-02", "p-m063-03", "p-m063-04", "p-m063-05", "p-m063-06"], "sizes": ["28"]},
    ],
    fab: {"name": "100% cotton", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "Loose jeans that sit on the hip, with wide straight legs and a waistband designed to look layered.",
    details: ["Sits on the hip", "Wide straight leg", "Layered-look waistband", "Sizes are waist sizes"] },
  {"id": "top-and-harem-pants-set", "name": "Printed Top & Harem Pants Set", "cat": "sets", "wear": 1, "price": 305, "fabricName": "80% Tencel, 20% nylon", "colour": "Floral", "hex": "#e9dfd2", "img": "p-m064-01",
    colours: [
      {"name": "Floral", "hex": "#e9dfd2", "img": "p-m064-01", "gallery": ["p-m064-02", "p-m064-03", "p-m064-04", "p-m064-05", "p-m064-06", "p-m064-07", "p-m064-08"], "sizes": ["XS-S", "M-L"]},
    ],
    fab: {"name": "80% Tencel, 20% nylon", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A cropped top with full sleeves and a tie at the front, with matching harem trousers. Light, loose and romantic.",
    details: ["Cropped top with full sleeves and a tie front", "Matching harem trousers", "Sold together as a two-piece set"] },
  {"id": "viscose-two-piece-set", "name": "Viscose Top & Midi Skirt Set", "cat": "sets", "wear": 1, "price": 290, "fabricName": "95% viscose, 5% Lycra", "colour": "Brown", "hex": "#5a3626", "img": "p-m065-01",
    colours: [
      {"name": "Brown", "hex": "#5a3626", "img": "p-m065-01", "gallery": ["p-m065-02", "p-m065-03", "p-m065-04", "p-m065-05"], "sizes": ["XS-S", "M-L"]},
    ],
    fab: {"name": "95% viscose, 5% Lycra", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted high-neck top and a gathered midi skirt in soft stretch viscose.",
    details: ["Fitted top with a high neck", "Gathered midi skirt", "Sold together as a two-piece set"] },
  {"id": "viscose-three-piece-set", "name": "Viscose Three-Piece Lounge Set", "cat": "sets", "wear": 1, "price": 315, "fabricName": "95% viscose, 5% Lycra", "colour": "Light blue", "hex": "#b7d3ea", "img": "p-m066-01",
    colours: [
      {"name": "Light blue", "hex": "#b7d3ea", "img": "p-m066-01", "gallery": ["p-m066-02", "p-m066-03", "p-m066-04", "p-m066-05", "p-m066-06", "p-m066-07", "p-m066-08"], "sizes": ["One size"]},
      {"name": "Pink", "hex": "#f3b9c6", "img": "p-m067-01", "gallery": ["p-m067-02", "p-m067-03", "p-m067-04", "p-m067-05", "p-m067-06"], "sizes": ["One size", "One size tall"]},
      {"name": "Brown", "hex": "#5a3626", "img": "p-m068-01", "gallery": ["p-m068-02", "p-m068-03", "p-m068-04", "p-m068-05", "p-m068-06"], "sizes": ["One size", "One size tall"]},
    ],
    fab: {"name": "95% viscose, 5% Lycra", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A cardigan, a long-sleeve top and wide-leg trousers in light stretch viscose. Three pieces for warm weather that work together or apart.",
    details: ["Long cardigan", "Long-sleeve top", "Wide-leg trousers", "One size, with a tall option in some colours"] },
  {"id": "qipao-jacket", "name": "Qipao Jacket", "cat": "jackets", "wear": 1, "price": 340, "fabricName": "81% polyester, 16% viscose, 3% spandex", "colour": "Light blue", "hex": "#b7d3ea", "img": "p-m069-01",
    colours: [
      {"name": "Light blue", "hex": "#b7d3ea", "img": "p-m069-01", "gallery": ["p-m069-02", "p-m069-03", "p-m069-04", "p-m069-05", "p-m069-06", "p-m069-07", "p-m069-08"], "sizes": ["S", "M"]},
    ],
    fab: {"name": "81% polyester, 16% viscose, 3% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted jacket in the qipao style, with a high collar, short sleeves and knot fastenings down the front.",
    details: ["High collar", "Short sleeves", "Knot fastenings", "Fitted shape"] },
  {"id": "qipao-mini-dress", "name": "Qipao Mini Dress", "cat": "dresses", "wear": 1, "price": 425, "fabricName": "80% polyester, 20% viscose", "colour": "Black", "hex": "#17161a", "img": "p-m070-01",
    colours: [
      {"name": "Black", "hex": "#17161a", "img": "p-m070-01", "gallery": ["p-m070-02", "p-m070-03", "p-m070-04", "p-m070-05", "p-m070-06", "p-m070-07"], "sizes": ["XS"]},
    ],
    fab: {"name": "80% polyester, 20% viscose", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted mini dress in the qipao style, with a high collar and knot fastenings.",
    details: ["High collar", "Knot fastenings", "Fitted shape, mini length"] },
  {"id": "candy-obsession-godet-skirt", "name": "Candy Obsession Godet Midi Skirt", "cat": "skirts", "wear": 1, "price": 250, "fabricName": "80% nylon, 20% spandex", "colour": "Blueberry Mousse", "hex": "#a9cfe6", "img": "p-m071-01",
    colours: [
      {"name": "Blueberry Mousse", "hex": "#a9cfe6", "img": "p-m071-01", "gallery": ["p-m071-02", "p-m071-03", "p-m071-04", "p-m071-05", "p-m071-06", "p-m071-07", "p-m071-08"], "sizes": ["XS-S", "M-L"]},
    ],
    fab: {"name": "80% nylon, 20% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted midi skirt in stretch jersey with soft draping, flaring out at the hem.",
    details: ["Fitted through the hip", "Soft draping", "Flared hem, midi length"] },
  {"id": "candy-obsession-flare-pants", "name": "Candy Obsession Flare Pants", "cat": "pants", "wear": 1, "price": 245, "fabricName": "80% nylon, 20% spandex", "colour": "Pink Marshmallow", "hex": "#f4c6d3", "img": "p-m072-01",
    colours: [
      {"name": "Pink Marshmallow", "hex": "#f4c6d3", "img": "p-m072-01", "gallery": ["p-m072-02", "p-m072-03", "p-m072-04", "p-m072-05"], "sizes": ["XS-S", "M-L"]},
      {"name": "Lemon Sugar", "hex": "#f6d48a", "img": "p-m073-01", "gallery": ["p-m073-02", "p-m073-03", "p-m073-04", "p-m073-05", "p-m073-06"], "sizes": ["XS-S", "M-L"]},
    ],
    fab: {"name": "80% nylon, 20% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "High-waisted trousers in stretch jersey that flare from the knee and lengthen the leg.",
    details: ["High waist", "Flare from the knee", "Stretch jersey"] },
  {"id": "candy-obsession-mock-neck-top", "name": "Candy Obsession Mock-Neck Top", "cat": "tops", "wear": 1, "price": 315, "fabricName": "80% nylon, 20% spandex", "colour": "Pink Marshmallow", "hex": "#f4c6d3", "img": "p-m074-01",
    colours: [
      {"name": "Pink Marshmallow", "hex": "#f4c6d3", "img": "p-m074-01", "gallery": ["p-m074-02", "p-m074-03", "p-m074-04", "p-m074-05", "p-m074-06"], "sizes": ["XS-S", "M-L"]},
      {"name": "Lemon Sugar", "hex": "#f6d48a", "img": "p-m075-01", "gallery": ["p-m075-02", "p-m075-03", "p-m075-04", "p-m075-05", "p-m075-06", "p-m075-07"], "sizes": ["XS-S", "M-L"]},
    ],
    fab: {"name": "80% nylon, 20% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted sleeveless top with a high neck and soft ruching at the sides, in stretch jersey.",
    details: ["High neck, sleeveless", "Ruched sides", "Stretch jersey"] },
  {"id": "lace-waist-halter-dress", "name": "Lace-Waist Halter Dress", "cat": "dresses", "wear": 1, "price": 430, "fabricName": "97% polyester, 3% elastane", "colour": "Light blue", "hex": "#b7d3ea", "img": "p-m076-01",
    colours: [
      {"name": "Light blue", "hex": "#b7d3ea", "img": "p-m076-01", "gallery": ["p-m076-02", "p-m076-03", "p-m076-04", "p-m076-05", "p-m076-06", "p-m076-07"], "sizes": ["XS-S", "M-L"]},
      {"name": "Brown", "hex": "#5a3626", "img": "p-m077-01", "gallery": ["p-m077-02", "p-m077-03", "p-m077-04", "p-m077-05", "p-m077-06", "p-m077-07", "p-m077-08"], "sizes": ["XS-S", "M-L"]},
      {"name": "Ecru", "hex": "#ece4d2", "img": "p-m078-01", "gallery": ["p-m078-02", "p-m078-03", "p-m078-04", "p-m078-05", "p-m078-06", "p-m078-07"], "sizes": ["XS-S", "M-L"]},
      {"name": "Pink", "hex": "#f3b9c6", "img": "p-m079-01", "gallery": ["p-m079-02", "p-m079-03", "p-m079-04", "p-m079-05", "p-m079-06"], "sizes": ["XS-S", "M-L"]},
      {"name": "Black", "hex": "#17161a", "img": "p-m080-01", "gallery": ["p-m080-02", "p-m080-03", "p-m080-04", "p-m080-05", "p-m080-06"], "sizes": ["XS-S", "M-L"]},
      {"name": "Red", "hex": "#c8102e", "img": "p-m081-01", "gallery": ["p-m081-02", "p-m081-03", "p-m081-04", "p-m081-05"], "sizes": ["XS-S", "M-L"]},
      {"name": "Yellow", "hex": "#f1e3a0", "img": "p-m082-01", "gallery": ["p-m082-02", "p-m082-03", "p-m082-04", "p-m082-05", "p-m082-06", "p-m082-07"], "sizes": ["XS-S", "M-L"]},
    ],
    fab: {"name": "97% polyester, 3% elastane", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A halter dress with a deep neckline and a wide band of lace at the waist.",
    details: ["Halter neck", "Deep neckline", "Lace panel at the waist"] },
  {"id": "draped-midi-dress", "name": "Draped Satin Midi Dress", "cat": "dresses", "wear": 1, "price": 315, "fabricName": "97% polyester, 3% elastane", "colour": "Black", "hex": "#17161a", "img": "p-m083-01",
    colours: [
      {"name": "Black", "hex": "#17161a", "img": "p-m083-01", "gallery": ["p-m083-02", "p-m083-03", "p-m083-04", "p-m083-05", "p-m083-06", "p-m083-07", "p-m083-08"], "sizes": ["XS"]},
    ],
    fab: {"name": "97% polyester, 3% elastane", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A midi dress in smooth satin that slides over the body, with a high neck, an open back and draping at the hip.",
    details: ["Smooth satin", "Open back", "Draped at the hip"] },
  {"id": "cowl-neck-dress", "name": "Cowl-Neck Open-Back Midi Dress", "cat": "dresses", "wear": 1, "price": 290, "fabricName": "97% polyester, 3% elastane", "colour": "Red", "hex": "#c8102e", "img": "p-m084-01",
    colours: [
      {"name": "Red", "hex": "#c8102e", "img": "p-m084-01", "gallery": ["p-m084-02", "p-m084-03", "p-m084-04", "p-m084-05", "p-m084-06", "p-m084-07"], "sizes": ["XS", "S", "M", "L"]},
      {"name": "Black", "hex": "#17161a", "img": "p-m085-01", "gallery": ["p-m085-02", "p-m085-03", "p-m085-04", "p-m085-05", "p-m085-06", "p-m085-07", "p-m085-08"], "sizes": ["XS", "S", "M", "L"]},
      {"name": "Brown", "hex": "#5a3626", "img": "p-m086-01", "gallery": ["p-m086-02", "p-m086-03", "p-m086-04", "p-m086-05", "p-m086-06", "p-m086-07", "p-m086-08"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "97% polyester, 3% elastane", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A midi dress with a cowl neckline that drops low at the front and an open back.",
    details: ["Cowl neckline", "Open back", "Midi length"] },
  {"id": "double-breasted-blazer", "name": "Double-Breasted Blazer", "cat": "jackets", "wear": 1, "price": 345, "fabricName": "80% polyester, 20% viscose", "colour": "Grey", "hex": "#8d8d8f", "img": "p-m087-01",
    colours: [
      {"name": "Grey", "hex": "#8d8d8f", "img": "p-m087-01", "gallery": ["p-m087-02", "p-m087-03", "p-m087-04", "p-m087-05", "p-m087-06"], "sizes": ["XS", "S"]},
    ],
    fab: {"name": "80% polyester, 20% viscose", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A longer, slightly oversized double-breasted blazer in grey.",
    details: ["Double-breasted front", "Longer length", "Slightly oversized"] },
  {"id": "knit-mini-dress", "name": "Gold-Button Knit Mini Dress", "cat": "dresses", "wear": 1, "price": 310, "fabricName": "62% viscose, 32% nylon, 6% spandex", "colour": "Black & Gold", "hex": "#17161a", "img": "p-m088-01",
    colours: [
      {"name": "Black & Gold", "hex": "#17161a", "img": "p-m088-01", "gallery": ["p-m088-02", "p-m088-03", "p-m088-04", "p-m088-05", "p-m088-06"], "sizes": ["XS", "S", "M", "L"]},
    ],
    fab: {"name": "62% viscose, 32% nylon, 6% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted long-sleeve mini dress in stretch viscose knit, in black with gold buttons down the front.",
    details: ["Stretch viscose knit", "Long sleeves", "Gold buttons"] },
  {"id": "tailored-skort", "name": "Tailored Mini Skort", "cat": "skirts", "wear": 1, "price": 215, "fabricName": "80% polyester, 20% viscose", "colour": "Black", "hex": "#17161a", "img": "p-m089-01",
    colours: [
      {"name": "Black", "hex": "#17161a", "img": "p-m089-01", "gallery": ["p-m089-02", "p-m089-03", "p-m089-04", "p-m089-05"], "sizes": ["XS", "S", "M"]},
      {"name": "Grey", "hex": "#8d8d8f", "img": "p-m090-01", "gallery": ["p-m090-02", "p-m090-03", "p-m090-04"], "sizes": ["XS", "S", "M"]},
    ],
    fab: {"name": "80% polyester, 20% viscose", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A tailored mini skort: it looks like a skirt and wears like shorts. Made to go with the blazers.",
    details: ["Skirt front with shorts built in", "Mini length"] },
  {"id": "long-sleeve-crewneck", "name": "Fitted Long-Sleeve Crewneck Top", "cat": "tops", "wear": 1, "price": 200, "fabricName": "Cotton and acrylic blend", "colour": "Grey", "hex": "#8d8d8f", "img": "p-m091-01",
    colours: [
      {"name": "Grey", "hex": "#8d8d8f", "img": "p-m091-01", "gallery": ["p-m091-02", "p-m091-03", "p-m091-04", "p-m091-05", "p-m091-06"], "sizes": ["S", "M", "L", "XL"]},
      {"name": "Black", "hex": "#17161a", "img": "p-m092-01", "gallery": ["p-m092-02", "p-m092-03", "p-m092-04", "p-m092-05", "p-m092-06"], "sizes": ["XS", "S", "M", "L", "XL"]},
      {"name": "White", "hex": "#f4f1ea", "img": "p-m093-01", "gallery": ["p-m093-02", "p-m093-03", "p-m093-04", "p-m093-05", "p-m093-06"], "sizes": ["XS", "S", "M", "L", "XL"]},
    ],
    fab: {"name": "Cotton and acrylic blend", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted long-sleeve top with a crew neck. A plain layer for everything else, in grey, black and white.",
    details: ["Crew neck", "Long sleeves", "Fitted shape"] },
  {"id": "rounded-mini-skort", "name": "Rounded Mini Skort", "cat": "skirts", "wear": 1, "price": 215, "fabricName": "81% polyester, 16% viscose, 3% spandex", "colour": "Black", "hex": "#17161a", "img": "p-m094-01",
    colours: [
      {"name": "Black", "hex": "#17161a", "img": "p-m094-01", "gallery": ["p-m094-02", "p-m094-03", "p-m094-04", "p-m094-05", "p-m094-06"], "sizes": ["XS", "S", "M"]},
    ],
    fab: {"name": "81% polyester, 16% viscose, 3% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A mini skort with a rounded shape: it looks like a skirt and wears like shorts.",
    details: ["Skirt front with shorts built in", "Mini length"] },
  {"id": "fitted-button-down-shirt", "name": "Fitted Button-Down Shirt", "cat": "tops", "wear": 1, "price": 215, "fabricName": "65% polyester, 35% cotton", "colour": "White", "hex": "#f4f1ea", "img": "p-m095-01",
    colours: [
      {"name": "White", "hex": "#f4f1ea", "img": "p-m095-01", "gallery": ["p-m095-02", "p-m095-03", "p-m095-04", "p-m095-05"], "sizes": ["S", "M", "L"]},
    ],
    fab: {"name": "65% polyester, 35% cotton", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted white shirt with a clean, classic shape.",
    details: ["Fitted shape", "Button front", "Classic collar"] },
  {"id": "fabric-bomber-jacket", "name": "Cropped Bomber Jacket", "cat": "jackets", "wear": 1, "price": 315, "fabricName": "77% polyester, 16% viscose, 7% spandex", "colour": "Beige", "hex": "#cdbfa8", "img": "p-m096-01",
    colours: [
      {"name": "Beige", "hex": "#cdbfa8", "img": "p-m096-01", "gallery": ["p-m096-02", "p-m096-03", "p-m096-04", "p-m096-05", "p-m096-06"], "sizes": ["S", "M"]},
    ],
    fab: {"name": "77% polyester, 16% viscose, 7% spandex", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A cropped, oversized bomber jacket in beige for spring and autumn.",
    details: ["Cropped length", "Oversized shape", "Zip front"] },
  {"id": "leather-look-blazer", "name": "Glossy Leather-Look Blazer", "cat": "jackets", "wear": 1, "price": 315, "fabricName": "50% polyurethane, 25% polyester, 25% cotton", "colour": "Green", "hex": "#3f4d33", "img": "p-m097-01",
    colours: [
      {"name": "Green", "hex": "#3f4d33", "img": "p-m097-01", "gallery": ["p-m097-02", "p-m097-03"], "sizes": ["S", "M"]},
      {"name": "Olive", "hex": "#7d8a3a", "img": "p-m098-01", "gallery": ["p-m098-02", "p-m098-03"], "sizes": ["L"]},
      {"name": "Burgundy", "hex": "#5a1426", "img": "p-m099-01", "gallery": ["p-m099-02", "p-m099-03"], "sizes": ["S", "M"]},
      {"name": "Black", "hex": "#17161a", "img": "p-m100-01", "gallery": ["p-m100-02", "p-m100-03", "p-m100-04", "p-m100-05", "p-m100-06"], "sizes": ["L"]},
      {"name": "Brown", "hex": "#5a3626", "img": "p-m101-01", "gallery": ["p-m101-02", "p-m101-03", "p-m101-04", "p-m101-05", "p-m101-06"], "sizes": ["S", "M", "L"]},
    ],
    fab: {"name": "50% polyurethane, 25% polyester, 25% cotton", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted blazer with a glossy leather-look finish, shaped at the waist.",
    details: ["Glossy leather-look finish", "Shaped waist"] },
  {"id": "glossy-midi-skirt", "name": "Glossy Leather-Look Midi Skirt", "cat": "skirts", "wear": 1, "price": 250, "fabricName": "50% polyurethane, 25% polyester, 25% cotton", "colour": "Green", "hex": "#3f4d33", "img": "p-m102-01",
    colours: [
      {"name": "Green", "hex": "#3f4d33", "img": "p-m102-01", "gallery": ["p-m102-02", "p-m102-03", "p-m102-04", "p-m102-05", "p-m102-06"], "sizes": ["XS"]},
    ],
    fab: {"name": "50% polyurethane, 25% polyester, 25% cotton", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A straight, high-waisted midi skirt with a glossy leather-look finish.",
    details: ["Glossy leather-look finish", "High waist", "Straight cut, midi length"] },
  {"id": "glossy-mini-skirt", "name": "Glossy Leather-Look Mini Skirt", "cat": "skirts", "wear": 1, "price": 215, "fabricName": "50% polyurethane, 25% polyester, 25% cotton", "colour": "Green", "hex": "#3f4d33", "img": "p-m103-01",
    colours: [
      {"name": "Green", "hex": "#3f4d33", "img": "p-m103-01", "gallery": ["p-m103-02", "p-m103-03", "p-m103-04", "p-m103-05", "p-m103-06"], "sizes": ["XS", "L"]},
      {"name": "Burgundy", "hex": "#5a1426", "img": "p-m104-01", "gallery": ["p-m104-02", "p-m104-03", "p-m104-04"], "sizes": ["L"]},
      {"name": "Brown", "hex": "#5a3626", "img": "p-m105-01", "gallery": ["p-m105-02", "p-m105-03", "p-m105-04", "p-m105-05"], "sizes": ["XS", "M", "L"]},
      {"name": "Olive", "hex": "#7d8a3a", "img": "p-m106-01", "gallery": ["p-m106-02", "p-m106-03", "p-m106-04", "p-m106-05"], "sizes": ["XS", "M"]},
      {"name": "Black", "hex": "#17161a", "img": "p-m107-01", "gallery": ["p-m107-02", "p-m107-03", "p-m107-04", "p-m107-05"], "sizes": ["L"]},
    ],
    fab: {"name": "50% polyurethane, 25% polyester, 25% cotton", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "A fitted, high-waisted mini skirt with a glossy leather-look finish.",
    details: ["Glossy leather-look finish", "High waist", "Mini length"] },
  {"id": "leather-look-bomber", "name": "Glossy Leather-Look Bomber Jacket", "cat": "jackets", "wear": 1, "price": 265, "fabricName": "50% polyurethane, 25% polyester, 25% cotton", "colour": "Burgundy", "hex": "#5a1426", "img": "p-m108-01",
    colours: [
      {"name": "Burgundy", "hex": "#5a1426", "img": "p-m108-01", "gallery": ["p-m108-02", "p-m108-03", "p-m108-04", "p-m108-05", "p-m108-06"], "sizes": ["S", "M"]},
      {"name": "Brown", "hex": "#5a3626", "img": "p-m109-01", "gallery": ["p-m109-02", "p-m109-03", "p-m109-04", "p-m109-05", "p-m109-06"], "sizes": ["S", "M"]},
    ],
    fab: {"name": "50% polyurethane, 25% polyester, 25% cotton", "line": ""}, careLong: "Follow the care label sewn inside the garment.",
    lede: "An oversized bomber jacket with a glossy leather-look finish.",
    details: ["Glossy leather-look finish", "Oversized shape"] },
  /* catalogue:end */
];

const MH = {"p-m007-01": 1800, "p-m007-02": 1800, "p-m007-03": 1800, "p-m007-04": 1800, "p-m007-05": 1800, "p-m007-06": 1800, "p-m008-01": 1800, "p-m008-02": 1800, "p-m008-03": 1800, "p-m008-04": 1800, "p-m008-05": 1800, "p-m008-06": 1800, "p-m009-01": 1500, "p-m009-02": 1500, "p-m009-03": 1500, "p-m009-04": 1500, "p-m010-01": 1800, "p-m010-02": 1800, "p-m010-03": 1800, "p-m010-04": 1801, "p-m010-05": 1800, "p-m015-01": 1800, "p-m015-02": 1800, "p-m015-03": 1800, "p-m015-04": 1800, "p-m015-05": 1800, "p-m023-01": 1800, "p-m023-02": 1800, "p-m023-03": 1800, "p-m023-04": 1800, "p-m025-01": 1800, "p-m025-02": 1800, "p-m025-03": 1800, "p-m025-04": 1801, "p-m043-01": 1680, "p-m043-02": 1680, "p-m043-03": 1680, "p-m043-04": 1681, "p-m043-05": 1681, "p-m043-06": 1680, "p-m043-07": 1680, "p-m043-08": 1680, "p-m044-01": 1681, "p-m044-02": 1680, "p-m044-03": 1680, "p-m044-04": 1681, "p-m044-05": 1679, "p-m044-06": 1681, "p-m044-07": 1680, "p-m044-08": 1681, "p-m045-01": 1500, "p-m045-02": 1500, "p-m045-03": 1500, "p-m045-04": 1500, "p-m045-05": 1500, "p-m046-01": 1500, "p-m046-02": 1500, "p-m046-03": 1500, "p-m046-04": 1500, "p-m046-05": 1500, "p-m047-01": 1500, "p-m047-02": 1500, "p-m047-03": 1500, "p-m047-04": 1500, "p-m047-05": 1500, "p-m047-06": 1500, "p-m048-01": 1680, "p-m048-02": 1680, "p-m048-03": 1681, "p-m048-04": 1680, "p-m048-05": 1681, "p-m048-06": 1680, "p-m049-01": 1681, "p-m049-02": 1681, "p-m049-03": 1681, "p-m049-04": 1681, "p-m049-05": 1681, "p-m049-06": 1681, "p-m049-07": 1680, "p-m049-08": 1680, "p-m050-01": 1500, "p-m050-02": 1681, "p-m050-03": 1500, "p-m050-04": 1500, "p-m050-05": 1500, "p-m050-06": 1500, "p-m050-07": 1500, "p-m051-01": 1681, "p-m051-02": 1500, "p-m051-03": 1500, "p-m051-04": 1500, "p-m051-05": 1500, "p-m052-01": 1500, "p-m052-02": 1500, "p-m052-03": 1500, "p-m052-04": 1500, "p-m052-05": 1500, "p-m052-06": 1500, "p-m053-01": 1680, "p-m053-02": 1680, "p-m053-03": 1680, "p-m053-04": 1680, "p-m053-05": 1680, "p-m053-06": 1680, "p-m054-01": 1498, "p-m054-02": 1500, "p-m054-03": 1499, "p-m054-04": 1500, "p-m055-01": 1499, "p-m055-02": 1500, "p-m055-03": 1499, "p-m055-04": 1499, "p-m055-05": 1499, "p-m056-01": 1499, "p-m056-02": 1499, "p-m056-03": 1499, "p-m056-04": 1497, "p-m060-01": 1500, "p-m060-02": 1500, "p-m060-03": 1500, "p-m060-04": 1500, "p-m060-05": 1500, "p-m060-06": 1500, "p-m061-01": 1500, "p-m061-02": 1500, "p-m061-03": 1500, "p-m061-04": 1500, "p-m061-05": 1500, "p-m061-06": 1500, "p-m062-01": 1500, "p-m062-02": 1500, "p-m062-03": 1500, "p-m062-04": 1500, "p-m062-05": 1500, "p-m062-06": 1500, "p-m063-01": 1500, "p-m063-02": 1500, "p-m063-03": 1500, "p-m063-04": 1500, "p-m063-05": 1500, "p-m063-06": 1500, "p-m066-02": 1605, "p-m066-05": 1629, "p-m066-07": 1568, "p-m066-08": 1560, "p-m088-02": 1800, "p-m088-03": 1800, "p-m088-04": 1800, "p-m088-05": 1800, "p-m088-06": 1800, "p-m100-02": 1607, "p-m100-03": 1607, "p-m100-04": 1607, "p-m100-05": 1607, "p-m100-06": 1607};   // photo heights at 1200 wide, where they are not 1600
const CATS = {
  all: { title: 'Shop All', h1: 'Shop all', text: 'Everything from Somnia in one place: clothing, sleepwear and knits.' },
  dresses: { title: 'Dresses', h1: 'Dresses', text: 'Mini dresses, midi dresses and gowns, in sequins, shells, satin and lace.' },
  sets: { title: 'Matching Sets', h1: 'Matching sets', text: 'Tops and bottoms made to be worn together and sold as one.' },
  tops: { title: 'Tops', h1: 'Tops', text: 'Halter tops, corsets, capes, shirts and plain layers.' },
  skirts: { title: 'Skirts', h1: 'Skirts and skorts', text: 'Mini, midi and floor-length skirts, plus two skorts.' },
  pants: { title: 'Jeans & Pants', h1: 'Jeans and pants', text: 'Wide, baggy and straight jeans, and flares in stretch jersey.' },
  jackets: { title: 'Jackets', h1: 'Jackets and blazers', text: 'Blazers and bombers, in glossy leather-look finishes and tailored cloth.' },
  swim: { title: 'Swim', h1: 'Swim', text: 'A bikini trimmed with natural shells, top and briefs sold separately.' },
  silk: { title: 'Silk', h1: '100% silk pajamas', text: '100% silk sets with a soft sheen, the robe and the silk eye mask.' },
  cotton: { title: 'Cotton', h1: '100% cotton pajamas', text: '100% cotton sets: brushed for cold nights, crisp for warm ones.' },
  sale: { title: 'Sale', h1: 'Sale', text: 'Every pajama set and knit set is 30% off, while it lasts.' },
  santa: { title: 'New in', h1: "New in: Santa's in Town", text: 'Three new knit sets for December: a Santa leopard, a leopard and a deep burgundy, in a soft cashmere blend.' },
};

const FIND = [
  { q: 'The Starfish', sub: 'Runs warm. Takes the whole bed.', c: '#f6e27a', pick: 'leopard-cami-set', why: 'A cami and a short in light silk: as little as possible between you and the cool side of the bed.',
    icon: '<path d="M24 5l5.600 12.400 13.400 1.600-9.900 9.300 2.600 13.400L24 35l-11.700 6.700 2.600-13.400L5 19l13.400-1.600z"/>' },
  { q: 'The Burrito', sub: 'Always cold. Fully wrapped.', c: '#cfe3d2', pick: 'forest-check-set', why: 'Brushed cotton, long sleeves and a wide leg. Warm the moment it is on.',
    icon: '<rect x="5" y="15" width="38" height="18" rx="9"/><path d="M15 15v18M33 15v18M21 24h6"/>' },
  { q: 'The Flipper', sub: 'Hot, cold, hot. Turns the pillow.', c: '#cfe1f7', pick: 'leopard-shirt-set', why: 'Long sleeves on top, shorts below. Covered where you get cold, free where you get warm.',
    icon: '<path d="M10 20a15 15 0 0 1 27-5M38 28a15 15 0 0 1-27 5"/><path d="M38 7v9h-9M10 41v-9h9"/>' },
  { q: 'The Lounger', sub: 'Still in pajamas at noon.', c: '#f8cdd6', pick: 'feather-satin-set', why: 'Satin and feathers are wasted on sleep alone. This is the one you keep on well past breakfast.',
    icon: '<path d="M9 17h24v12a10 10 0 0 1-10 10h-4A10 10 0 0 1 9 29z"/><path d="M33 20h3a5 5 0 0 1 0 10h-3"/><path d="M16 5c-2 3 2 4 0 7M25 5c-2 3 2 4 0 7"/>' },
];

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const INTL = false;   // international orders get the same free-shipping threshold as the US
const SOMNIA_FMT = window.SOMNIA_LOCAL && SOMNIA_LOCAL.currency !== 'USD' ? new Intl.NumberFormat('en', { style: 'currency', currency: SOMNIA_LOCAL.currency, currencyDisplay: 'symbol' }) : null;
const money = n => SOMNIA_FMT ? SOMNIA_FMT.format(n).replace(/[.,]00$/, '') : '$' + n.toFixed(2).replace(/\.00$/, '');
window.SOMNIA_T = { ship: 55, gift: 450, setOff: 20 };
if (window.somniaLocalize) somniaLocalize(v => { SOMNIA_T = v; FREE_SHIP = v.ship; });
document.querySelectorAll('[data-gift-at]').forEach(e => e.textContent = money(SOMNIA_T.gift));
// product and lifestyle photos come in two widths; the browser picks by how wide the photo is drawn
const wOf = n => n.startsWith('p-feather-black') ? 900 : /^p-feather-(arms|front|side)$/.test(n) ? 768 : 1200;
const CARD = '(max-width: 700px) 80vw, 33vw', WIDE = '(max-width: 1000px) 100vw, 50vw';
const img = (n, alt = '', eager, extra = '', sizes = CARD) => `<img src="${AB}${n}.webp"${/^[pl]-/.test(n) ? ` srcset="${AB}${n}-600.webp 600w, ${AB}${n}.webp ${wOf(n)}w" sizes="${sizes}"` : ''} alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}${extra}>`;
const byId = id => P.find(p => p.id === id) || BED.find(p => p.id === id);
const priceOf = (p, size) => p.prices?.[size] ?? p.price;
const offOf = p => p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
const priceHTML = p => p.was ? `<s>${money(p.was)}</s> <b class="now">${money(p.price)}</b>` : money(p.price);
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};
let bag = store.get('somnia-bag', []).filter(l => byId(l.id));   // [{id, size, qty, colour}]
let wish = store.get('somnia-wish', []).filter(byId);            // [id]
const HEART = '<svg width="18" height="16" viewBox="0 0 22 20" aria-hidden="true"><path d="M11 18.5S1.5 13 1.5 6.6A4.9 4.9 0 0 1 11 4.4a4.9 4.9 0 0 1 9.5 2.2C20.5 13 11 18.5 11 18.5Z" stroke-linejoin="round"/></svg>';
const fabricOf = p => ({ ...FABRICS[p.fabric], ...p.fab });
const careOf = p => p.careLong || `${fabricOf(p).care}. Wash with like colours, skip the bleach and fabric softener, and dry flat or on a line out of direct sun.`;

function toast(text) {
  $('.toast')?.remove();
  const t = Object.assign(document.createElement('div'), { className: 'toast', textContent: text });
  t.setAttribute('role', 'status');
  document.body.append(t);
  setTimeout(() => t.remove(), 2200);
}

/* ---------- pieces ---------- */
let colourAt = 0;
const shade = (p, i = colourAt) => p.colours ? p.colours[i] || p.colours[0] : { name: p.colour, hex: p.hex, img: p.img, video: p.video, gallery: p.gallery || [] };

const studio2 = c => (c.gallery || []).find(g => g.startsWith('p-'));
const sizesOf = (p, i = 0) => shade(p, i).sizes || (p.oneSize ? ['One size'] : SIZES);
const quickHTML = (p, i = 0) => { const z = sizesOf(p, i), one = z.length === 1; return `<span>${one ? 'Quick add' : 'Quick add · choose a size'}</span><div>${z.map(s => `<button data-quick="${s}">${one ? 'Add to bag' : s}</button>`).join('')}</div>`; };
const sizeBtns = p => sizesOf(p, colourAt).map(s => `<button data-size="${s}" aria-pressed="false">${s}</button>`).join('');
function card(p) {
  const c0 = shade(p, 0), second = studio2(c0);
  const dots = p.colours
    ? p.colours.map((c, i) => `<button class="${i ? '' : 'on'}" data-cardcolour="${i}" style="background:${c.hex}" aria-label="${c.name}" title="${c.name}"></button>`).join('')
    : `<i style="background:${p.hex}" title="${p.colour}"></i>`;
  return `<article class="card" data-card="${p.id}" data-at="0">
    <div class="card-media">
      <a class="card-img" href="#/p/${p.id}">${img(c0.img, `${p.name} in ${c0.name}`)}${second ? `<span class="card-alt">${img(second, '')}</span>` : ''}</a>
      <span class="tags">${p.santa || p.wear ? '<span class="tag new">New</span>' : ''}${p.was ? `<span class="tag sale">${offOf(p)}% off</span>` : ''}</span>
      ${p.pair ? '' : `<button class="quick-open" data-quickopen aria-label="Quick add ${p.name}" aria-expanded="false">+</button>
      <div class="quick">${quickHTML(p)}</div>`}
    </div>
    <div class="card-info"><h3><a href="#/p/${p.id}">${p.name}</a></h3>
      <button class="wish ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Save ${p.name}" aria-pressed="${wish.includes(p.id)}">${HEART}</button></div>
    <span class="card-price">${priceHTML(p)}</span>
    <p class="card-sub"><span class="dots">${dots}</span><span class="card-said">${p.colours ? c0.name : p.fabricName}</span></p>
  </article>`;
}

/* photos and film for the chosen colour, each shown whole at its own shape */
const ledeOf = p => p.colours ? p.lede.replace(' in cream,', ` in ${shade(p).name.toLowerCase()},`) : p.lede;
function galleryHTML(p) {
  const c = shade(p), more = c.gallery || [], dim = n => n.startsWith('p-feather-black') ? ' width="900" height="1600"' : ` width="1200" height="${MH[n] || 1600}"`;
  return `${c.video ? `<figure class="film"><video src="${VB}${c.video}.mp4" poster="${VB}${c.video}.jpg" autoplay muted loop playsinline preload="metadata" width="720" height="1280" aria-label="${p.name} worn by a model who walks in, poses and walks out"></video>
      <button class="film-btn" data-film aria-label="Pause the film" aria-pressed="false">Pause</button></figure>` : ''}
    <figure data-zoom="${c.img}">${img(c.img, `${p.name} in ${c.name}`, 1, dim(c.img), WIDE)}</figure>
    ${more.map(g => `<figure data-zoom="${g}">${img(g, `${p.name} in ${c.name}, another view`, 0, dim(g), WIDE)}</figure>`).join('')}`;
}

function finderHTML() {
  return `<div class="finder">
    <div class="finder-q"><p class="eyebrow">Sleeper quiz</p><h2>What kind of sleeper are you?</h2>
      <div class="types" id="find-opts" role="radiogroup" aria-label="Sleeper type">${FIND.map((f, i) => `<button class="${i ? '' : 'on'}" data-find="${i}" role="radio" aria-checked="${!i}"><b>${f.q}</b><span>${f.sub}</span></button>`).join('')}</div></div>
    <div class="finder-a" id="find-a">${finderCard(0)}</div></div>`;
}
function finderCard(i) {
  const f = FIND[i], p = byId(f.pick);
  return `<a class="finder-pic" href="#/p/${p.id}">${img(p.img, p.name)}</a>
    <div><p class="eyebrow">${f.q} wears</p><h3>${p.name}</h3><p>${f.why}</p>
    <a class="btn" href="#/p/${p.id}">View the set · ${money(p.price)}</a></div>`;
}

/* ---------- the walk-in: every set on film, one playing at a time, with its sizes right under it ---------- */
function reelHTML() {
  const list = P.filter(p => shade(p, 0).video);
  return `<section class="sec walkin">
    <div class="sec-head"><div><h2>The walk-in</h2><p>Every set, filmed walking. Slide through, and add your size straight from the film.</p></div>
      <div class="reel-nav"><button data-reelgo="-1" aria-label="Previous film">←</button><span id="reel-count">1 / ${list.length}</span><button data-reelgo="1" aria-label="Next film">→</button></div></div>
    <div class="reel-rail" id="reel">${list.map((p, i) => { const c = shade(p, 0); return `<article class="reel card" data-card="${p.id}" data-at="0" data-i="${i}">
      <button class="reel-film" data-reel aria-label="Play the ${p.name} film">
        <video src="${VB}${c.video}.mp4" poster="${VB}${c.video}.jpg" muted loop playsinline preload="none" loading="lazy" width="720" height="1280"></video>
        <span class="reel-no">${String(i + 1).padStart(2, '0')}</span><span class="reel-bar"><i></i></span></button>
      <div class="reel-info">
        <a class="reel-name" href="#/p/${p.id}">${img(c.img, '')}<span><b>${p.name}</b><i>${priceHTML(p)}</i></span></a>
        <div class="reel-sizes">${SIZES.map(z => `<button data-quick="${z}" aria-label="Add size ${z} to bag">${z}</button>`).join('')}</div>
        <a class="link" href="#/p/${p.id}">View the set</a>
      </div></article>`; }).join('')}</div>
  </section>`;
}
const TRYONS = [['leopard-cami-set', 'tryon-leopard-cami'], ['big-cat-cami-set', 'tryon-big-cat'], ['forest-check-set', 'tryon-check']];
function tryonHTML() {
  return `<section class="sec tryon">
    <div class="tryon-copy"><p class="eyebrow">Tried on at home</p><h2>See them on</h2>
      <p>Each set, filmed at home on a phone. Pick your size right under the video.</p>
      <a class="link" href="#/shop">Shop all</a></div>
    <div class="tryon-row">${TRYONS.map(([id, v]) => { const p = byId(id), c = shade(p, 0); return `<article class="reel live card" data-card="${id}" data-at="0">
      <button class="reel-film" data-tryon aria-label="Play or pause the ${p.name} try-on">
        <video src="${VB}${v}.mp4" poster="${VB}${v}.jpg" muted loop playsinline preload="none" loading="lazy" width="720" height="1280"></video><span class="reel-bar"><i></i></span></button>
      <div class="reel-info">
        <a class="reel-name" href="#/p/${p.id}">${img(c.img, '')}<span><b>${p.name}</b><i>${priceHTML(p)}</i></span></a>
        <div class="reel-sizes">${SIZES.map(z => `<button data-quick="${z}" aria-label="Add size ${z} to bag">${z}</button>`).join('')}</div>
        <a class="link" href="#/p/${p.id}">View the set</a>
      </div></article>`; }).join('')}</div>
  </section>`;
}
function setupTryon() {
  const vids = $$('.tryon video'); if (!vids.length) return;
  vids.forEach(v => v.addEventListener('timeupdate', () => { if (v.duration) $('.reel-bar i', v.parentElement).style.width = (v.currentTime / v.duration * 100) + '%'; }));
  if (calm) return;
  let tick = 0;
  const check = () => vids.forEach(v => { const r = v.getBoundingClientRect(), mid = r.top + r.height / 2, on = mid > 0 && mid < innerHeight && !v.dataset.held; on ? v.play().catch(() => {}) : v.pause(); });
  const onScroll = () => { if (!vids[0].isConnected) return removeEventListener('scroll', onScroll); cancelAnimationFrame(tick); tick = requestAnimationFrame(check); };
  addEventListener('scroll', onScroll, { passive: true });
  check();
}
function setupReel() {
  const rail = $('#reel'); if (!rail) return;
  const items = $$('.reel', rail);
  let live = null, tick = 0;
  const inView = () => { const r = rail.getBoundingClientRect(); return r.top < innerHeight * 0.75 && r.bottom > innerHeight * 0.25; };
  const centre = it => it.offsetLeft + it.offsetWidth / 2;
  const pick = () => {
    const mid = rail.scrollLeft + rail.clientWidth / 2;
    const seen = inView();
    const best = items.reduce((a, b) => Math.abs(centre(b) - mid) < Math.abs(centre(a) - mid) ? b : a);
    items.forEach(it => {
      const v = $('video', it), on = it === best;
      it.classList.toggle('live', on);
      if (on && seen && !calm) v.play().catch(() => {}); else v.pause();
    });
    if (best !== live) { live = best; $('#reel-count').textContent = `${+best.dataset.i + 1} / ${items.length}`; }
  };
  rail.goTo = (it, smooth = true) => rail.scrollTo({ left: centre(it) - rail.clientWidth / 2, behavior: smooth ? 'smooth' : 'instant' });
  rail.step = d => rail.goTo(items[Math.max(0, Math.min(items.length - 1, items.indexOf(live) + d))]);
  rail.addEventListener('scroll', () => { cancelAnimationFrame(tick); tick = requestAnimationFrame(pick); }, { passive: true });
  items.forEach(it => $('video', it).addEventListener('timeupdate', e => { const v = e.target; if (v.duration) $('.reel-bar i', it).style.width = (v.currentTime / v.duration * 100) + '%'; }));
  const onScroll = () => { if (!rail.isConnected) return removeEventListener('scroll', onScroll); cancelAnimationFrame(tick); tick = requestAnimationFrame(pick); };
  addEventListener('scroll', onScroll, { passive: true });
  rail.goTo(items[Math.min(1, items.length - 1)], false);
  pick();
}

/* ---------- bestsellers: one set from each fabric, and a tab per fabric ---------- */
const BEST = ['feather-satin-set', 'forest-check-set', 'leopard-cami-set', 'leopard-prowl-set', 'stripe-couples-set', 'santa-knit-set'];   // silk, cotton, silk, silk, cotton
const linenCard = () => `<article class="card">
    <div class="card-media"><a class="card-img" href="#/bedding">${img('l-linen', 'A bed dressed in Somnia linen')}</a></div>
    <div class="card-info"><h3><a href="#/bedding">Linen Bedding</a></h3><span class="card-price">from ${money(BED[2].prices.Twin)}</span></div>
    <p class="card-sub"><span class="card-said">Nine linens. Make your bed</span></p></article>`;
function bestGrid(tab) {
  if (tab === 'best') return BEST.map(id => card(byId(id))).join('');
  if (tab === 'linen') return linenCard();
  return P.filter(p => p.cat === tab).slice(0, 6).map(card).join('');
}

/* ---------- views ---------- */
const filmFile = v => v + (v === 'feather-set-walk' && matchMedia('(max-width: 700px)').matches ? '-m' : '');   // phones get the lighter copy of the home film
const JOURNAL = 'https://somniawear.com/blogs/news';
const GUIDES = { silk: ['how-to-wash-silk-pajamas', 'How to wash silk pajamas'], feather: ['how-to-care-for-feather-trim-pajamas', 'How to care for feather trim pajamas'], knit: ['how-to-wash-a-cashmere-blend-knit', 'How to wash a cashmere blend knit'], cotton: ['silk-vs-cotton-pajamas', 'Silk vs cotton pajamas'], pair: ['matching-pajamas-for-couples', 'Matching pajamas for couples'] };
const guideOf = p => GUIDES[p.id.startsWith('feather') ? 'feather' : p.santa ? 'knit' : p.pair ? 'pair' : p.fabric];
const FILMS = [['feather-satin-set', 'feather-set-walk'], ['leopard-shirt-set', 'leopard-shirt-set-walk'], ['forest-check-set', 'check-set-walk-cloud'], ['feather-satin-set', 'feather-set-walk-burgundy']];
const tileNote = k => { if (k === 'linen') return '9 linens'; const n = P.filter(o => o.cat === k && !o.oneSize).length; return n === 1 ? '1 set' : n + ' sets'; };
const TILES = [['silk', 'l-feather-bath'], ['cotton', 'l-check-bed']];
const HERO = [['feather-satin-set', 'p-feather-front'], ['leopard-shirt-set', 'p-leopard-shirt-front'], ['forest-check-set', 'p-check-front'], ['leopard-cami-set', 'p-leopard-cami-front']];

const views = {
  home() {
    return `
    <section class="banner">
      <div class="banner-films">${FILMS.slice(0, matchMedia('(max-width: 1000px)').matches ? 1 : 4).map(([id, v], i) => `<a href="#/p/${id}" aria-label="${byId(id).name}"><video data-start="${i * 1.5}" src="${VB}${filmFile(v)}.mp4" poster="${VB}${v}.jpg" ${matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : 'autoplay'} muted loop playsinline preload="metadata"></video></a>`).join('')}</div>
      <div class="banner-copy"><p class="banner-script">After Hours</p><h1>New drops for nights in</h1></div>
      <a class="boxlink" href="#/shop/santa">Shop new in</a>
    </section>
    ${tickerHTML()}
    <nav class="cats" aria-label="Categories">${[['dresses', 'Dresses', 'p-m006-01'], ['sets', 'Matching sets', 'p-m015-01'], ['tops', 'Tops', 'p-m058-01'], ['skirts', 'Skirts', 'p-m103-01'], ['jackets', 'Jackets', 'p-m097-01'], ['pants', 'Jeans & pants', 'p-m062-01'], ['silk', 'Sleepwear', 'p-feather-front'], ['sale', 'Sale', 'p-leopard-cami-front']].map(([k, t, pic]) => `<a href="#/shop/${k}">${img(pic, '')}<b>${t}</b></a>`).join('')}</nav>

    <section class="sec">
      <div class="sec-head"><h2>Shop the drop</h2></div>
      <div class="tabs" role="tablist" aria-label="Shop by category">${[['best', 'Best sellers'], ['dresses', 'Dresses'], ['sets', 'Matching sets'], ['jackets', 'Jackets'], ['santa', 'Knits'], ['silk', 'Silk'], ['cotton', 'Cotton']].map(([k, t], i) => `<button class="${i ? '' : 'on'}" role="tab" aria-selected="${!i}" data-besttab="${k}">${t}</button>`).join('')}</div>
      <div class="grid" id="best-grid" role="group" aria-label="Shop by category">${bestGrid('best')}</div>
      <div class="sec-more"><a class="pill" href="#/shop">Shop all</a></div>
    </section>

    <div class="perks">
      <div><b>Free shipping</b><span>On orders over ${money(FREE_SHIP)}</span></div>
      <div><b>30-day returns</b><span>From the day it arrives</span></div>
      <div><b>17 to 24 business days</b><span>Delivery time, with tracking</span></div>
      <div><b>Free silk eye mask</b><span>On orders over ${money(GIFT_AT)}</span></div>
    </div>

    <a class="strip" href="#/shop/santa">${img('p-knit-santa-front', 'The Santa leopard knit set')}<div><b>Santa's in Town</b><span>shop the knit sets ›</span></div></a>

    <section class="sec">
      <div class="tiles two">${TILES.map(([k, pic]) => `<a href="#/shop/${k}">${img(pic, CATS[k].title, 0, '', WIDE)}<span><em class="boxlink">${CATS[k].title} sets</em></span></a>`).join('')}</div>
    </section>

    <section class="sig">
      <a href="#/p/feather-satin-set">${img('p-feather-front', byId('feather-satin-set').name, 0, '', WIDE)}</a>
      <div><p class="sig-k">The signature</p><h2>The Feather Set</h2>
        <p>${byId('feather-satin-set').lede}</p>
        <a class="boxlink" href="#/p/feather-satin-set">Shop the Feather Set</a></div>
    </section>

    ${tryonHTML()}

    <section class="sec spread">
      <div class="spread-copy"><h2>Pajamas that leave the room</h2>
        <p>Made to be slept in, and good enough to wear down the corridor and across the lobby.</p></div>
      <div class="spread-pics">
        <a href="#/shop/cotton">${img('l-hotel-cart', 'Two friends in Somnia pajamas riding a brass luggage cart down a hotel corridor', 0, '', WIDE)}<em class="boxlink">Shop cotton</em></a>
        <a href="#/shop/silk">${img('l-hotel-lobby', 'Two friends in Somnia pajamas wheeling a luggage cart across a checkered lobby floor', 0, '', WIDE)}<em class="boxlink">Shop silk</em></a>
      </div>
    </section>

    <section class="sec" id="quiz">${finderHTML()}</section>

    <section class="sec journal">
      <div class="sec-head"><h2>From the journal</h2></div>
      <ul>${[['bridal-pajamas-wedding-morning', 'Bridal pajamas: what to wear on the wedding morning'], ['how-to-choose-pajamas-as-a-gift', 'How to choose pajamas as a gift'], ['silk-vs-cotton-pajamas', 'Silk vs cotton pajamas'], ['how-to-care-for-feather-trim-pajamas', 'How to care for feather trim pajamas']].map(([h, t]) => `<li><a href="${JOURNAL}/${h}">${t}<span aria-hidden="true">Read</span></a></li>`).join('')}</ul>
      <div class="sec-more"><a class="pill" href="${JOURNAL}">All guides</a></div>
    </section>

    <section class="statement"><h2>About Somnia</h2>
      <p>Somnia is a women's fashion label named after the Latin word for dreams. We started with sleepwear and loungewear, and the range now runs to dresses, matching sets, tops, skirts, jeans, jackets and swim. Sleepwear and knit sets are 30% off right now.</p>
      <a class="link" href="#/about">Our story</a></section>`;
  },

  shop(cat = 'all') {
    if (!CATS[cat]) cat = 'all';
    const c = CATS[cat];
    return `
    <section class="page-head"><h1>${c.h1 || c.title}</h1><p>${c.text}</p></section>
    <section class="shop">
      <div class="shop-top">
        <nav class="filters" aria-label="Categories">${Object.entries(CATS).map(([k, v]) => `<a class="${k === cat ? 'on' : ''}" href="#/shop${k === 'all' ? '' : '/' + k}">${k === 'all' ? 'All' : v.title}</a>`).join('')}</nav>
        <label class="sort">Sort <select id="sort" aria-label="Sort products"><option value="">Featured</option><option value="lo">Price, low to high</option><option value="hi">Price, high to low</option></select></label></div>
      <div class="grid" id="shop-grid" data-cat="${cat}"></div>
    </section>`;
  },

  p(id) {
    const p = byId(id);
    if (!p) return views.missing();
    if (p.bed) return views.shop();
    const f = fabricOf(p), others = [...P.filter(o => o.id !== p.id && o.cat === p.cat), ...P.filter(o => o.id !== p.id && o.cat !== p.cat)].slice(0, 3);
    const wears = p.details.find(d => /^Model wears/.test(d));
    return `
    <section class="pdp">
      <div class="gallery" id="gallery">${galleryHTML(p)}</div>
      <div class="info${p.wear ? ' wear' : ''}">
        <p class="crumb"><a href="#/shop">Shop</a> / <a href="#/shop/${p.cat}">${CATS[p.cat].title}</a></p>
        <h1>${p.name}</h1>
        <p class="price">${priceHTML(p)}${p.was ? ` <em class="off">${offOf(p)}% off</em>` : ''}</p>
        <p class="lede">${ledeOf(p)}</p>

        <div class="label">Colour <span id="colour-said">${shade(p).name}</span></div>
        <div class="sw-row">${(p.colours || [shade(p)]).map((c, i) => `<button class="${i === colourAt ? 'on' : ''}" data-colour="${i}" style="background:${c.hex}" aria-label="${c.name}" aria-pressed="${i === colourAt}" title="${c.name}"></button>`).join('')}</div>

        ${p.oneSize ? `<div class="label">Size <span>One size</span></div>` : p.pair ? ['hers', 'his'].map(w => `<div class="label">${w === 'hers' ? 'Her' : 'His'} size <span id="${w}-said">Select a size</span></div>
        <div class="sizes" id="sizes-${w}">${SIZES.map(z => `<button data-pair="${w}:${z}" aria-pressed="false">${z}</button>`).join('')}</div>`).join('') : `<div class="label">Size <span id="size-said">Select a size</span></div>
        <div class="sizes" id="sizes">${sizeBtns(p)}</div>
        <button class="textlink" data-guide>Size guide</button>
        <details class="sizer"><summary>Find my size</summary>
          <div class="sizer-body">
            <p>Your usual top size</p><div class="chips" id="sz-usual">${SIZES.map(s => `<button data-usual="${s}" aria-pressed="false">${s}</button>`).join('')}</div>
            <p>How do you like your pajamas?</p><div class="chips" id="sz-fit">${[['-1', 'Closer'], ['0', 'Easy'], ['1', 'Roomy']].map(([v, t]) => `<button data-fit="${v}" aria-pressed="false">${t}</button>`).join('')}</div>
            <p class="sizer-say" id="sizer-say" role="status">Pick one of each and we will choose for you.</p>
          </div></details>`}

        <div class="buy"><button class="btn wide" id="add" data-id="${p.id}">Add to bag · ${money(p.price)}</button>
          <button class="wish ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Save ${p.name}" aria-pressed="${wish.includes(p.id)}">${HEART}</button></div>
        <p class="hint" id="hint" role="alert"></p>
        ${p.wear ? `<p class="pre" id="pre-note"${shade(p).pre ? '' : ' hidden'}>Made to order in this colour. Allow 5 extra working days before it ships.</p>` : ''}${p.oneSize || p.wear ? '' : addonHTML()}
        <p class="trust">${INTL ? 'Flat-rate international shipping' : `Complimentary shipping over ${money(FREE_SHIP)}`} · ${p.id === MASK ? '100' : '30'}-day returns · Arrives in 17 to 24 business days${wears ? ` · ${wears}` : ''}</p>

        <details class="acc" open><summary>Details</summary><div><ul>${p.details.map(d => `<li>${d}</li>`).join('')}</ul></div></details>
        <details class="acc"><summary>Fabric</summary><div><p>${f.name}.${f.line ? ' ' + f.line : ''}</p></div></details>
        <details class="acc"><summary>Care</summary><div><p>${careOf(p)}${guideOf(p) ? ` <a class="link" href="${JOURNAL}/${guideOf(p)[0]}">${guideOf(p)[1]}</a>` : ''}</p></div></details>
        <details class="acc"><summary>Shipping</summary><div><p>${INTL ? 'International orders ship at a flat rate, shown at checkout. Duties and taxes may apply in your country.' : `Complimentary shipping on orders over ${money(FREE_SHIP)}.`} Ships within 10 business days, then 7 to 14 business days to arrive. <a class="link" href="#/shipping">Shipping</a></p></div></details>
        <details class="acc"><summary>Returns</summary><div><p>${p.id === MASK ? '100 days' : '30 days'} from delivery to return it unused, in its original packaging. <a class="link" href="#/returns">Returns & refunds</a></p></div></details>
      </div>
    </section>

    <section class="sec"><div class="sec-head"><h2>You'll also love</h2></div><div class="grid three rail" role="group" aria-label="You may also like">${others.map(card).join('')}</div></section>

    <div class="buybar" id="buybar"><span><b>${p.name}</b>${money(p.price)}</span><button class="btn" data-buybar>Add to bag</button></div>`;
  },

  bedding() { return views.shop(); },   // bedding is paused: old links land on the shop
  track() { return policyView('track'); },
  returns() { return policyView('returns'); },
  shipping() { return policyView('shipping'); },
  terms() { return policyView('terms'); },
  privacy() { return policyView('privacy'); },
  faq() { return faqView(); },

  wishlist() {
    const items = P.filter(p => wish.includes(p.id));
    return `<section class="page-head"><h1>Wishlist</h1><p>${items.length ? 'Saved on this device.' : 'Nothing saved yet. Tap the heart on anything you like.'}</p></section>
      <section class="sec tight">${items.length ? `<div class="grid">${items.map(card).join('')}</div>` : `<a class="btn" href="#/shop">Shop all</a>`}</section>`;
  },

  about() {
    return `<section class="page-head"><h1>Our story</h1>
        <p>Somnia is the Latin word for dreams. We are a women's fashion label based in California. We started with sleepwear and loungewear, made around one idea: what you wear in should feel as considered as what you wear out. Now we make the going-out half as well.</p></section>
      <section class="feature">
        <div class="feature-pic">${img('l-hotel-lobby', 'Two friends in Somnia pajamas wheeling a luggage cart across a checkered lobby floor')}</div>
        <div class="feature-copy"><h2>What we sell</h2>
          <p>Sleepwear came first. There are ten pajama sets: satin with feather trim in three colours, leopard four ways, a brushed check in two colours, a butter-yellow cake print, a watercolour print, a striped his-and-hers set and a gingerbread set for the holidays, plus a pink toile-print robe with lace cuffs and three knit sets for winter.</p>
          <p>Then came clothing: sequin dresses and gowns, pieces trimmed with natural shells and feathers, satin and lace dresses, matching sets, glossy leather-look jackets and skirts, jeans and a shell bikini.</p>
          <p>Our pajamas are 100% premium silk or 100% premium cotton, and our winter knits are a soft cashmere blend. Our clothing comes in other fabrics, including polyester blends, viscose and cotton denim, and some pieces are trimmed with natural feathers or shells. The exact composition is listed under Fabric on every product page.</p>
          <p>See them worn on Instagram at <a class="link" href="https://www.instagram.com/somniaafterhours/" target="_blank" rel="noopener">@somniaafterhours</a>.</p>
          <a class="btn" href="#/shop">Shop all</a></div>
      </section>
      <section class="sec"><div class="rules">
        <div><b>01</b><h3>Cut to move</h3><p>Room through the shoulder and the leg, because nobody sleeps standing still.</p></div>
        <div><b>02</b><h3>Dressed up for staying in</h3><p>Feather cuffs and satin for the nights you get ready to go nowhere.</p></div>
        <div><b>03</b><h3>A little bit wild</h3><p>Leopard as a long shirt with shorts, or as a cami set for warm nights.</p></div>
        <div><b>04</b><h3>Warm when it counts</h3><p>A brushed check for when the heating is off and the duvet is on.</p></div>
      </div></section>`;
  },

  care() {
    return `<section class="page-head"><h1>Care</h1><p>How to look after each set so it keeps looking new.</p></section>
      <section class="sec tight"><div class="narrow">${P.filter(p => !p.wear).map((p, i) => `<details class="acc" ${i ? '' : 'open'}><summary>${p.name}</summary><div><p>${careOf(p)}</p></div></details>`).join('')}</div></section>`;
  },

  missing() {
    return `<section class="page-head"><h1>We could not find that page</h1><p>It may have moved.</p></section><section class="sec tight"><a class="btn" href="#/shop">Shop all</a></section>`;
  },
};

/* ---------- add-on, size guide, larger photos ---------- */
const MASK = 'silk-eye-mask';
const GIFT_AT = SOMNIA_T.gift, GIFT_SET_OFF = SOMNIA_T.setOff;   // spend this much and the eye mask is free; with any set it is this much less
const isSet = l => { const p = byId(l.id); return !p.bed && !p.oneSize && !p.wear; };
function bagMath() {
  const bedOff = bedSaving(bag), mask = bag.find(l => l.id === MASK), maskPrice = byId(MASK).price;
  const gross = bag.reduce((s, l) => s + l.qty * priceOf(byId(l.id), l.size), 0);
  const rest = gross - bedOff - (mask ? mask.qty * maskPrice : 0);          // everything except eye masks
  const sets = bag.filter(isSet).reduce((n, l) => n + l.qty, 0);
  const free = rest >= GIFT_AT, giftOff = mask && free ? maskPrice : 0;
  const pairs = mask ? Math.min(sets, mask.qty - (giftOff ? 1 : 0)) : 0, setOff = Math.max(0, pairs) * GIFT_SET_OFF;
  return { bedOff, giftOff, setOff, rest, free, hasMask: !!mask, sets, total: gross - bedOff - giftOff - setOff };
}
function addonHTML() {
  const m = byId(MASK);
  return `<div class="addon"><a href="#/p/${m.id}">${img(m.img, '')}</a>
    <div><small>Make it a gift set</small><b>${m.name}</b><span><s>${money(m.price)}</s> ${money(m.price - GIFT_SET_OFF)} with any set</span></div>
    <button data-addon>Add</button></div>`;
}
const GUIDE = [['XS', '81–84', '61–64', '86–89', '32–33', '24–25', '34–35'], ['S', '86–89', '66–69', '91–94', '34–35', '26–27', '36–37'], ['M', '91–94', '71–74', '96–99', '36–37', '28–29', '38–39'], ['L', '97–102', '77–82', '102–107', '38–40', '30–32', '40–42'], ['XL', '104–109', '84–89', '109–114', '41–43', '33–35', '43–45']];
function guideHTML(unit = 0) {
  return `<h2>Size guide</h2><p>Body measurements. Our sets are cut relaxed, so take your usual size, or one down for a closer fit.</p>
    <div class="chips units">${['cm', 'in'].map((u, i) => `<button class="${i === unit ? 'on' : ''}" data-unit="${i}" aria-pressed="${i === unit}">${u}</button>`).join('')}</div>
    <table><thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th></tr></thead>
      <tbody>${GUIDE.map(r => `<tr><th>${r[0]}</th><td>${r[1 + unit * 3]}</td><td>${r[2 + unit * 3]}</td><td>${r[3 + unit * 3]}</td></tr>`).join('')}</tbody></table>
    <p class="fine">Measure the fullest part of the bust, the narrowest part of the waist and the fullest part of the hip.</p>`;
}
function openSheet(html, kind = '') {
  closeSheet();
  lastFocus = document.activeElement;
  const w = document.createElement('div');
  w.className = 'sheet-wrap ' + kind; w.dataset.sheetclose = '';
  w.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><button class="icon-btn close" data-sheetclose aria-label="Close">✕</button><div class="sheet-body">${html}</div></div>`;
  document.body.append(w); document.body.style.overflow = 'hidden';
  $('.close', w).focus();
}
function closeSheet() {
  const w = $('.sheet-wrap'); if (!w) return false;
  w.remove(); document.body.style.overflow = ''; lastFocus?.focus?.();
  return true;
}

/* ---------- bag ---------- */
function saveBag() { store.set('somnia-bag', bag); drawBag(); }
function addToBag(id, size, colour = 0) {
  const line = bag.find(l => l.id === id && l.size === size && (l.colour || 0) === colour);
  line ? line.qty++ : bag.push({ id, size, qty: 1, colour });
  saveBag(); openDrawer('bag');
}
function drawBag() {
  const n = bag.reduce((s, l) => s + l.qty, 0);
  const m = bagMath(), saving = m.bedOff, total = m.total;
  $('#bag-n').textContent = n;
  const wc = $('#wish-count'); wc.textContent = wish.length; wc.hidden = !wish.length;
  // one bar, two rewards: complimentary shipping first, then the free eye mask
  const toShip = INTL ? 0 : FREE_SHIP - total, toGift = GIFT_AT - m.rest;
  const say = !n ? `${INTL ? '' : `Complimentary shipping over ${money(FREE_SHIP)}. `}A free eye mask over ${money(GIFT_AT)}.`
    : toShip > 0 ? `You are ${money(toShip)} away from complimentary shipping`
    : toGift > 0 ? `${INTL ? '' : 'Shipping is on us. '}You are ${money(toGift)} away from a free eye mask`
    : m.hasMask ? (INTL ? 'Your eye mask is free' : 'Shipping is on us, and your eye mask is free') : (INTL ? 'You have a free eye mask waiting' : 'Shipping is on us, and you have a free eye mask waiting');
  $('#bag-ship').innerHTML = `${say}
    <div class="bar tiers"><i style="width:${Math.min(100, Math.max(0, m.rest) / GIFT_AT * 100)}%"></i>${INTL ? '' : `<b style="left:${FREE_SHIP / GIFT_AT * 100}%" class="${toShip <= 0 && n ? 'hit' : ''}"></b>`}<b style="left:100%" class="${m.free && n ? 'hit' : ''}"></b></div>
    <div class="bar-key">${INTL ? '' : `<span style="left:${FREE_SHIP / GIFT_AT * 100}%">Free shipping</span>`}<span style="left:100%">Free eye mask</span></div>
    ${n && m.free && !m.hasMask ? `<button class="gift-claim" data-addon>Add my free eye mask</button>` : ''}`;
  $('#bag-lines').innerHTML = n ? bag.map((l, i) => { const p = byId(l.id), c = shade(p, l.colour || 0); return `<div class="line">
      <a class="thumb" href="${p.bed ? '#/bedding' : '#/p/' + p.id}">${img(c.img, '')}</a>
      <div><h3>${p.name}</h3><small>${c.name}${l.size ? ' · ' + l.size : ''}</small>
        <span class="qty"><button data-qty="${i}:-1" aria-label="One fewer">−</button>${l.qty}<button data-qty="${i}:1" aria-label="One more">+</button></span>
        <button class="rm" data-qty="${i}:0">Remove</button></div>
      <span>${money(priceOf(p, l.size) * l.qty)}</span></div>`; }).join('')
    : `<p class="empty">Your bag is empty.</p>`;
  if (n && !m.hasMask && !m.free && m.sets) $('#bag-lines').insertAdjacentHTML('beforeend', `<div class="bag-add">${addonHTML()}</div>`);
  $('#bag-foot').innerHTML = n ? `${saving ? `<div class="bag-save"><span>Whole bed, 15% off</span><span>−${money(saving)}</span></div>` : ''}${m.giftOff ? `<div class="bag-save"><span>Free gift: eye mask</span><span>−${money(m.giftOff)}</span></div>` : ''}${m.setOff ? `<div class="bag-save"><span>Gift set saving</span><span>−${money(m.setOff)}</span></div>` : ''}<div class="sum"><span>Subtotal</span><span>${money(total)}</span></div>
    <p>${toShip <= 0 ? 'Shipping is free. Taxes are worked out at checkout.' : 'Taxes and shipping are worked out at checkout.'} <span class="nb">30-day returns.</span></p><button class="btn wide" id="checkout">Checkout</button>`
    : `<a class="btn wide" href="#/shop">Shop all</a>`;
}

/* ---------- drawers ---------- */
let lastFocus;
function openDrawer(which) {
  closeDrawers(true);
  lastFocus = document.activeElement;
  $('#scrim').hidden = false; $('#' + which).hidden = false;
  document.body.style.overflow = 'hidden';
  $('#' + which + ' .close').focus();
}
function closeDrawers(keep) {
  $('#scrim').hidden = $('#menu').hidden = $('#bag').hidden = true;
  document.body.style.overflow = '';
  if (!keep && lastFocus) lastFocus.focus?.();
}

const barColour = () => document.querySelector('meta[name=theme-color]')?.setAttribute('content', document.documentElement.classList.contains('night') ? '#0f0f10' : '#ffffff');
barColour();
function setLights(on) {
  document.documentElement.classList.toggle('night', on); barColour();
  localStorage.setItem('somnia-night', on ? '1' : '0');
  const b = $('#lights'); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Lights on' : 'Lights out');
}

/* ---------- per-view setup ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function setup() {
  const grid = $('#shop-grid');
  if (grid) {
    const draw = () => {
      let list = grid.dataset.cat === 'all' ? [...P] : grid.dataset.cat === 'sale' ? P.filter(p => p.was) : grid.dataset.cat === 'santa' ? P.filter(p => p.santa) : P.filter(p => p.cat === grid.dataset.cat);
      const s = $('#sort').value;
      if (s) list.sort((a, b) => s === 'lo' ? a.price - b.price : b.price - a.price);
      grid.innerHTML = list.map(card).join('');
    };
    $('#sort').onchange = draw; draw();
  }
  const add = $('#add');
  if (add && byId(add.dataset.id).oneSize) size = 'One size';
  else if (add && sizesOf(byId(add.dataset.id), colourAt).length === 1) $('#sizes button')?.click();
  // home banner: each film starts a little later than the last, so the studio is never empty across the row
  $$('.banner video').forEach(v => v.addEventListener('loadedmetadata', () => { v.currentTime = +v.dataset.start; }, { once: true }));
  setupReel();
  setupTryon();
  setupBedding();
  const banner = $('.banner');
  if (banner && 'IntersectionObserver' in window && !calm) new IntersectionObserver(([e]) => $$('video', banner).forEach(v => e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.05 }).observe(banner);
}

function route() {
  let [name = '', arg] = (location.hash.startsWith('#/') ? location.hash : '#/' + somniaHere()).replace(/^#\/?/, '').split('/');
  if (name === 'p' && arg && !byId(arg)) {   // a colour's own listing, e.g. feather-satin-set-black, opens its set on that colour
    const par = P.find(x => x.colours && arg.startsWith(x.id + '-')), i = par ? par.colours.findIndex(c => c.name.toLowerCase() === arg.slice(par.id.length + 1)) : -1;
    if (i > 0) { arg = par.id; colourAt = i; }
  }
  const view = name === '' || name === 'quiz' ? views.home : views[name] && name !== 'home' && name !== 'missing' ? views[name] : views.missing;
  $('#app').innerHTML = view(arg);
  const titles = { '': "Women's fashion", quiz: 'Sleeper quiz', shop: (CATS[arg] || CATS.all).title, p: byId(arg)?.name, about: 'Our story', track: 'Track your order', care: 'Care', wishlist: 'Wishlist', bedding: 'Shop all', returns: 'Returns & refunds', shipping: 'Shipping', terms: 'Terms of service', privacy: 'Privacy', faq: 'FAQ', blog: window.SOMNIA_TITLE };
  if (window.SOMNIA_FIRST === undefined) window.SOMNIA_FIRST = 1; else document.title = `${titles[name] || 'Not found'} | Somnia`;
  closeDrawers(true);
  window.scrollTo({ top: 0, behavior: 'instant' });
  setup();
  somniaLinks(document);
  if (name === 'quiz') $('#quiz')?.scrollIntoView({ block: 'start' });
}

/* ---------- events ---------- */
let size = null;
document.addEventListener('click', e => {
  const t = e.target.closest('[data-pair],[data-besttab],[data-tryon],[data-reel],[data-reelgo],[data-cardcolour],[data-quick],[data-quickopen],[data-guide],[data-unit],[data-addon],[data-zoom],[data-sheetclose],[data-colour],[data-usual],[data-fit],[data-buybar],[data-film],[data-lights],[data-wish],[data-find],[data-size],[data-qty],[data-close],#add,#checkout,#menu-open,#bag-open,#scrim');
  if (!t) return;
  if ('sheetclose' in t.dataset) {
    if (e.target === t || t.classList.contains('zoom')) closeSheet();
  } else if (t.dataset.besttab) {
    $$('[data-besttab]').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-selected', b === t); });
    $('#best-grid').innerHTML = bestGrid(t.dataset.besttab);
  } else if ('tryon' in t.dataset) {
    const v = $('video', t); if (v.paused) { delete v.dataset.held; v.play().catch(() => {}); } else { v.dataset.held = 1; v.pause(); }
  } else if ('reel' in t.dataset) {
    const it = t.closest('.reel'), v = $('video', it);
    if (!it.classList.contains('live')) $('#reel').goTo(it);
    else v.paused ? v.play().catch(() => {}) : v.pause();
  } else if (t.dataset.reelgo) {
    $('#reel').step(+t.dataset.reelgo);
  } else if (t.dataset.cardcolour) {
    const cardEl = t.closest('.card'), p = byId(cardEl.dataset.card), i = +t.dataset.cardcolour, c = shade(p, i);
    cardEl.dataset.at = i;
    $$('[data-cardcolour]', cardEl).forEach(b => b.classList.toggle('on', b === t));
    $('.card-img > img', cardEl).src = `${AB}${c.img}.webp`;
    const alt = $('.card-alt img', cardEl); if (alt && studio2(c)) alt.src = `${AB}${studio2(c)}.webp`;
    $('.card-said', cardEl).textContent = c.name;
    const q = $('.quick', cardEl); if (q) q.innerHTML = quickHTML(p, i);
  } else if ('quickopen' in t.dataset) {
    const cardEl = t.closest('.card'), open = !cardEl.classList.contains('open');
    $$('.card.open').forEach(c => c.classList.remove('open'));
    cardEl.classList.toggle('open', open); t.setAttribute('aria-expanded', open);
  } else if (t.dataset.quick) {
    const cardEl = t.closest('.card');
    cardEl.classList.remove('open');
    addToBag(cardEl.dataset.card, t.dataset.quick, +cardEl.dataset.at);
  } else if ('guide' in t.dataset) {
    openSheet(guideHTML(1));
  } else if (t.dataset.unit) {
    $('.sheet-body').innerHTML = guideHTML(+t.dataset.unit);
  } else if ('addon' in t.dataset) {
    addToBag(MASK, 'One size', 0);
  } else if (t.dataset.zoom) {
    openSheet(`<img src="${AB}${t.dataset.zoom}.webp" alt="">`, 'zoom');
  } else if (t.dataset.colour) {
    colourAt = +t.dataset.colour;
    const p = byId($('#add').dataset.id);
    $$('.sw-row button').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); });
    $('#colour-said').textContent = shade(p).name;
    const l = $('.lede'); if (l) l.textContent = ledeOf(p);
    const g = $('#gallery'); g.innerHTML = galleryHTML(p); g.scrollLeft = 0;
    if (p.wear) { const z = sizesOf(p, colourAt); size = null; $('#sizes').innerHTML = sizeBtns(p); $('#size-said').textContent = 'Select a size'; if (z.length === 1) $('#sizes button').click(); $('#pre-note').hidden = !shade(p).pre; }
  } else if (t.dataset.usual || t.dataset.fit) {
    $$('button', t.parentElement).forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); });
    const u = $('#sz-usual .on'), fit = $('#sz-fit .on');
    if (u && fit) {
      const pick = SIZES[Math.max(0, Math.min(SIZES.length - 1, SIZES.indexOf(u.dataset.usual) + Number(fit.dataset.fit)))];
      $('#sizer-say').innerHTML = `We would go with <b>${pick}</b>. It is selected for you.`;
      $(`#sizes [data-size="${pick}"]`).click();
    }
  } else if ('buybar' in t.dataset) {
    if (!size) { $('#sizes').scrollIntoView({ block: 'center', behavior: 'smooth' }); $('#hint').textContent = 'Choose a size first.'; }
    else $('#add').click();
  } else if ('film' in t.dataset) {
    const v = t.parentElement.querySelector('video'), stop = !v.paused;
    stop ? v.pause() : v.play();
    t.textContent = stop ? 'Play' : 'Pause'; t.setAttribute('aria-pressed', stop); t.setAttribute('aria-label', stop ? 'Play the film' : 'Pause the film');
  } else if ('lights' in t.dataset) {
    setLights(!document.documentElement.classList.contains('night'));
  } else if (t.dataset.wish) {
    const id = t.dataset.wish, on = !wish.includes(id);
    wish = on ? [...wish, id] : wish.filter(w => w !== id);
    store.set('somnia-wish', wish);
    $$(`[data-wish="${id}"]`).forEach(b => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    drawBag(); toast(on ? 'Saved to your wishlist' : 'Removed from your wishlist');
    if (location.hash === '#/wishlist' && !on) route();
  } else if (t.dataset.find) {
    $$('#find-opts button').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-checked', b === t); });
    $('#find-a').innerHTML = finderCard(+t.dataset.find);
  } else if (t.dataset.pair) {
    const [who, z] = t.dataset.pair.split(':');
    $$(`#sizes-${who} button`).forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); });
    $(`#${who}-said`).textContent = z; $('#hint').textContent = '';
    const a = $('#sizes-hers .on'), b = $('#sizes-his .on');
    size = a && b ? `Hers ${a.textContent} + His ${b.textContent}` : null;
  } else if (t.dataset.size) {
    size = t.dataset.size;
    $$('#sizes button').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); });
    $('#size-said').textContent = size; $('#hint').textContent = '';
  } else if (t.id === 'add') {
    if (!size) { $('#hint').textContent = byId(t.dataset.id).pair ? 'Choose her size and his size first.' : 'Choose a size first.'; return; }
    addToBag(t.dataset.id, size, colourAt);
  } else if (t.dataset.qty) {
    const [i, d] = t.dataset.qty.split(':').map(Number);
    if (d === 0 || bag[i].qty + d < 1) bag.splice(i, 1); else bag[i].qty += d;
    saveBag();
  } else if (t.id === 'checkout') {
    somniaCheckout();
  } else if (t.id === 'menu-open') openDrawer('menu');
  else if (t.id === 'bag-open') openDrawer('bag');
  else closeDrawers();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !closeSheet()) closeDrawers(); });
$('#news').addEventListener('submit', e => {
  const ok = /^\S+@\S+\.\S+$/.test(e.target.querySelector('input[type=email]').value.trim());
  if (!ok) { e.preventDefault(); $('#news-note').textContent = 'Enter an email address, like name@example.com.'; }
});
if (window.SOMNIA_NEWS) { $('#news-note').textContent = window.SOMNIA_NEWS === 'ok' ? 'Thank you. You are on the list.' : 'That did not go through. Please try again.'; setTimeout(() => $('#news').scrollIntoView({ block: 'center' }), 400); }
window.addEventListener('hashchange', () => { size = null; colourAt = 0; route(); });

$('#lights').setAttribute('aria-pressed', document.documentElement.classList.contains('night'));
drawBag();
somniaStart();
route();


/* ================= tracking by number, and the help chat =================
   The chat answers from the same facts as the policy pages. It is a scripted assistant, not a live model:
   when it cannot help, or when someone asks for a person, it hands over to WhatsApp (or email until a number is set). */
const trackUrl = n => 'https://t.17track.net/en#nums=' + encodeURIComponent(n);
const cleanTrack = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const isOrderNo = s => /^#?\s*\d{4,6}$/.test(String(s || '').trim());
const isTrackNo = s => { const c = cleanTrack(s); return c.length >= 9 && c.length <= 35 && /\d{4}/.test(c); };

document.addEventListener('submit', e => {
  if (e.target.id !== 'track-form') return;
  e.preventDefault();
  const raw = $('#track-no').value, hint = $('#track-hint');
  if (isOrderNo(raw)) { hint.innerHTML = 'That looks like an order number. Tracking numbers are longer and come in your shipping email. To look up an order by email instead, <a class="link" href="https://somniawear.com/account">sign in here</a>.'; return; }
  if (!isTrackNo(raw)) { hint.textContent = 'That does not look like a tracking number. Copy it from the shipping email, letters and numbers only.'; return; }
  hint.textContent = 'Opening live tracking in a new tab.';
  window.open(trackUrl(cleanTrack(raw)), '_blank', 'noopener');
});

(function helpChat() {
  const HOURS = 'Monday to Friday, 10am to 6pm Eastern';
  const open = () => {
    try {
      const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
      const d = p.find(x => x.type === 'weekday').value, h = +p.find(x => x.type === 'hour').value % 24;
      return !/Sat|Sun/.test(d) && h >= 10 && h < 18;
    } catch (e) { return false; }
  };
  const wa = typeof WHATSAPP === 'string' ? WHATSAPP.replace(/\D/g, '') : '';
  const btn = (href, label, ext) => `<a class="chat-btn" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
  const person = (lead = 'Of course.') => {
    const when = open() ? 'We are online right now.' : `We are offline right now. Our hours are ${HOURS}, and we answer first thing when we are back.`;
    const busy = 'In busy holiday weeks we are often on at weekends too.';
    return wa
      ? `${lead} Message us on WhatsApp and a person on our team will pick it up. ${when} ${busy}${btn('https://wa.me/' + wa + '?text=' + encodeURIComponent('Hi Somnia, I need help with '), 'Chat on WhatsApp', 1)}`
      : `${lead} Write to us and a person on our team will answer. ${when} ${busy}${btn('mailto:' + SUPPORT, 'Email ' + SUPPORT)}`;
  };
  const trackAsk = 'Paste your tracking number here and I will open live tracking for it. It is in the shipping email we send when your order leaves us.<br><br>No shipping email yet? Orders ship within 10 business days. You can also see every order by signing in with your email.' + btn('https://somniawear.com/account', 'See my orders');
  const INTENTS = [
    [/\b(human|person|agent|someone|somebody|representative|whats\s?app|real (person|human)|talk to|speak (to|with)|call you|phone)\b/i, person],
    [/\b(track|tracking|where('?s| is) my|order status|status of|hasn'?t (arrived|come)|not (arrived|received)|didn'?t (arrive|receive)|late|missing|lost)\b/i, () => trackAsk],
    [/\b(damaged|faulty|broken|defect|wrong item|torn|stain)/i, () => `Sorry about that. Tell us within 14 days of delivery, with your order number and photos, and we will replace or refund it. The return is on us.${btn('mailto:' + SUPPORT, 'Email ' + SUPPORT)}`],
    [/\b(exchange|swap|wrong size|different size|too (big|small)|doesn'?t fit)\b/i, () => 'You can ask for an exchange within 14 days of delivery. We do not swap item for item: once we have inspected the return, we email you store credit to order the size or colour you want.' + btn('#/returns', 'Returns policy')],
    [/\b(return|refund|send (it|them|this) back|money back)/i, () => `You have 30 days from delivery to return pajamas, and 100 days for silk eye masks. Items need to be unused, unwashed and in their original packaging.<br><br>To start, write to ${SUPPORT} with your order number and the reason before you send anything. We reply with a return label and instructions. Refunds go to your original payment method once we have inspected the parcel, usually within 5 to 7 days of it arriving.${btn('#/returns', 'Returns policy')}${btn('mailto:' + SUPPORT + '?subject=Return%20request', 'Start a return')}`],
    [/\b(cancel|change (my |the )?(order|address)|edit (my )?order|wrong address)\b/i, () => 'We can change or cancel an order within 12 hours of it being placed, and only before it ships. After that it cannot be changed, but you can return it when it arrives.<br><br>' + person('If you are inside the 12 hours, reach us straight away.')],
    [/\b(dut(y|ies)|customs|import|vat|tariff)/i, () => 'We ship worldwide. Your country may charge import duties, taxes or customs fees. Where they apply they are set and collected by your country or the carrier, they are paid by the customer, and they are not included in our prices unless checkout shows them.' + btn('#/shipping', 'Shipping details')],
    [/\b(ship|shipping|deliver|delivery|how long|arrive|postage|dispatch)/i, () => 'Orders ship within 10 business days, then take another 7 to 14 business days to arrive. Standard shipping is free on orders over $55 USD (about CA$80), worldwide. Under that, the rate for your address is shown at checkout.' + btn('#/shipping', 'Shipping details')],
    [/\b(size|sizing|fit|measure|measurement)/i, () => 'Our sets are cut relaxed, so take your usual size, or one down for a closer fit. Every product page has a size guide and a size finder next to the size buttons. The His & Hers set lets you pick a size for each of you.'],
    [/\b(hours|open|closed|working time|weekend|when are you)\b/i, () => `Our team is here ${HOURS}. ${open() ? 'We are online right now.' : 'We are offline right now.'} In busy holiday weeks we are often on at weekends too. I am here any time for tracking, returns and general questions.`],
    [/\b(pay|payment|currency|card|paypal|klarna|afterpay|shop pay|apple pay)\b/i, () => 'Prices and checkout are shown in your own currency. The payment options available for your country are listed at checkout before you pay.'],
    [/\b(discount|code|promo|coupon|sale|offer|free mask|gift set)\b/i, () => 'Every pajama set and knit set is 30% off right now. Add the silk sleep mask to any pajama set and the mask is $20 less, and it is free when the rest of your bag reaches $450.' + btn('#/shop/sale', 'Shop the sale')],
    [/\b(wash|care|iron|dry|shrink)/i, () => 'As a rule: cold wash with like colours, no bleach or softener, and dry out of direct sun. Each set has its own care note on its product page.' + btn('#/care', 'Care guide')],
    [/\b(instagram|insta|ig|social)\b/i, () => 'We are on Instagram at @somniaafterhours.' + btn('https://www.instagram.com/somniaafterhours/', 'Open Instagram', 1)],
    [/\b(fabric|material|silk|cotton|modal|lyocell|polyester|natural|cashmere|knit|made (of|from))\b/i, () => 'Our pajama sets are 100% silk or 100% cotton, and our winter knit sets are a cashmere blend. Our clothing comes in other fabrics, including polyester blends, viscose and cotton denim, and some pieces are trimmed with natural feathers or shells. The exact fabric is listed on every product page.' + btn('#/shop', 'Shop all')],
    [/^(hi|hello|hey|hiya|good (morning|afternoon|evening))\b/i, () => 'Hello. I can track an order, explain returns, or answer questions about shipping, sizing and care. What do you need?'],
    [/\b(thanks|thank you|thx|great|perfect)\b/i, () => 'You are welcome. Anything else?'],
  ];
  const STOP = new Set('what your with that this have from does much many when where which there their about would could should will they them then than some here been were into only also very just like want need know tell please'.split(' '));
  const words = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !STOP.has(w));
  const faq = q => {
    const qs = new Set(words(q)); let best = null, top = 0;
    for (const [, items] of FAQS) for (const [h, a] of items) { const n = words(h).filter(w => qs.has(w)).length; if (n > top) { top = n; best = a; } }
    return top >= 2 ? best : null;
  };
  let misses = 0;
  const answer = q => {
    if (isOrderNo(q) || /\border (number|no\.?|#)|#\s?\d{4,6}\b/i.test(q)) return 'That looks like an order number. To see that order, sign in with the email you ordered with. If you have a tracking number from the shipping email, paste it here and I will track it.' + btn('https://somniawear.com/account', 'See my orders');
    const t = (q.match(/[A-Za-z0-9][A-Za-z0-9 -]{8,40}/g) || []).map(cleanTrack).find(c => isTrackNo(c) && /\d{6}/.test(c));
    if (t) return `Here is live tracking for <b>${t}</b>. Tracking can take a day or two to show movement after the shipping email.${btn(trackUrl(t), 'Track ' + t, 1)}`;
    for (const [re, f] of INTENTS) if (re.test(q)) { misses = 0; return f(); }
    const a = faq(q); if (a) { misses = 0; return a; }
    return ++misses > 1 ? person('I do not want to guess at that one, so here is how to reach a person.') : 'I am not sure I have that one. You can ask me about tracking, returns, shipping, sizing or care, or I can put you in touch with a person on our team.';
  };

  const root = document.createElement('div');
  root.className = 'chat';
  root.innerHTML = `<button class="chat-fab" aria-label="Open help chat" aria-expanded="false"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg><span>Help</span></button>
    <section class="chat-panel" hidden aria-label="Somnia help">
      <header><div><b>How can we help?</b><span class="chat-status"></span></div><button class="chat-x" aria-label="Close help chat">×</button></header>
      <div class="chat-log" aria-live="polite"></div>
      <div class="chat-chips">${[['Track my order', 'Track my order'], ['Returns', 'How do I return something?'], ['Shipping', 'How long does shipping take?'], ['Sizing', 'How do I pick a size?'], ['Talk to a person', 'I would like to talk to a person']].map(([l, q]) => `<button data-q="${q}">${l}</button>`).join('')}</div>
      <form class="chat-form"><input aria-label="Type your question" placeholder="Send us a message" autocomplete="off" maxlength="300"><button aria-label="Send">→</button></form>
    </section>`;
  document.body.appendChild(root);
  const fab = root.querySelector('.chat-fab'), panel = root.querySelector('.chat-panel'), log = root.querySelector('.chat-log'), input = root.querySelector('input');
  const say = (html, who) => { const m = document.createElement('div'); m.className = 'chat-msg ' + who; if (who === 'me') m.textContent = html; else m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight; };
  const ask = q => { q = q.trim(); if (!q) return; say(q, 'me'); setTimeout(() => say(answer(q), 'bot'), 350); };
  const toggle = on => {
    panel.hidden = !on; fab.setAttribute('aria-expanded', on); root.classList.toggle('open', on);
    if (on) {
      root.querySelector('.chat-status').textContent = open() ? 'Team online now · Mon to Fri, 10am to 6pm ET' : 'Team offline · Mon to Fri, 10am to 6pm ET';
      if (!log.children.length) say('Hello, and welcome to Somnia. I can track an order, help with a return, or answer questions about shipping, sizing and care. If you would rather talk to a person, just say so.', 'bot');
      if (matchMedia('(min-width: 700px)').matches) input.focus();
    }
  };
  fab.addEventListener('click', () => toggle(panel.hidden));
  root.querySelector('.chat-x').addEventListener('click', () => toggle(false));
  root.querySelector('.chat-chips').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) ask(b.dataset.q); });
  root.querySelector('.chat-form').addEventListener('submit', e => { e.preventDefault(); ask(input.value); input.value = ''; });
  log.addEventListener('click', e => { if (e.target.closest('a[href^="#/"]') && matchMedia('(max-width: 700px)').matches) toggle(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) toggle(false); });
  document.addEventListener('click', e => { if (e.target.closest('[data-openchat]')) { e.preventDefault(); toggle(true); } });
})();


/* ================= sign-up pop-up: Somnia styling inside the Shopify Forms shadow root ================= */
(function popStyle() {
  const IMG = new URL(`${AB}l-cami-pillows.webp`, document.baseURI).href;
  const CSS = `
:host { --forms-accent-color: var(--ink, #151515) !important; --forms-body-font: normal 400 15px var(--font, Arial, sans-serif) !important; --forms-heading-font: normal 600 30px var(--font, Arial, sans-serif) !important; }
[class*="_overlayBackground_"] { background: rgba(21, 21, 21, .55) !important; }
[class*="_formContainer_"] { font-family: var(--font, Arial, sans-serif) !important; background: var(--bg, #fff) !important; color: var(--ink, #151515) !important; border-radius: 4px !important; overflow: hidden !important; box-shadow: 0 30px 90px rgba(0, 0, 0, .35) !important; width: min(400px, calc(100vw - 32px)) !important; max-width: none !important; }
[class*="_gridItemContent_"] { position: relative; padding: 44px 34px 30px !important; text-align: center; }
[class*="_formHeader_"]::before { content: 'A welcome gift'; display: block; margin-bottom: 14px; font-size: 11px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: var(--soft, #6f6f6f); }
[class*="_textHeading_"] { font: 600 30px/1.08 var(--font, Arial, sans-serif) !important; letter-spacing: -.02em !important; margin: 0 0 12px !important; color: var(--ink, #151515) !important; }
[class*="_textBody_"], [class*="_textBody_"] p { font: 400 15px/1.5 var(--font, Arial, sans-serif) !important; color: var(--soft, #6f6f6f) !important; }
[class*="_formHeader_"] { margin-bottom: 22px !important; }
[class*="_formFieldContainer_"] { border-radius: 2px !important; }
[class*="_formInputField_"] { border-radius: 2px !important; font-family: var(--font, Arial, sans-serif) !important; font-size: 16px !important; color: var(--ink, #151515) !important; }
[class*="_formInputFieldLabel_"] { font-family: var(--font, Arial, sans-serif) !important; color: var(--soft, #6f6f6f) !important; }
[class*="_formSubmitButton_"] { border-radius: 2px !important; background: var(--btn, #151515) !important; color: var(--btn-ink, #fff) !important; font: 600 12px/1 var(--font, Arial, sans-serif) !important; letter-spacing: .16em !important; text-transform: uppercase !important; padding: 19px 16px !important; transition: opacity .2s; }
[class*="_formSubmitButton_"]:hover { opacity: .82; }
[class*="_formDisclaimer_"], [class*="_formDisclaimer_"] p { font: 400 11px/1.5 var(--font, Arial, sans-serif) !important; color: var(--soft, #6f6f6f) !important; margin-top: 14px !important; }
[class*="_formCloseButton_"] { opacity: .7; }
[class*="_formCloseButton_"]:hover { opacity: 1; }
@media (min-width: 760px) {
  [class*="_formContainer_"] { display: grid !important; grid-template-columns: 300px 380px !important; grid-template-areas: none !important; grid-template-rows: auto !important; width: 680px !important; }
  [class*="_formContainer_"] > [class*="_gridItem_"]:first-child { grid-area: 1 / 1 / 2 / 2 !important; }
  [class*="_formContainer_"] > [class*="_gridItemContent_"] { grid-area: 1 / 2 / 2 / 3 !important; }
  [class*="_formContainer_"] > [class*="_gridItem_"]:first-child { display: block !important; width: auto !important; height: auto !important; min-height: 440px; background: var(--tint, #f6f4f1) url("${IMG}") center / cover no-repeat !important; }
  [class*="_gridItemContent_"] { display: flex !important; flex-direction: column; justify-content: center; padding: 48px 40px 34px !important; }
}
`;
  let n = 0;
  const t = setInterval(() => {
    if (++n > 240) return clearInterval(t);
    document.querySelectorAll('shopify-forms-embed').forEach(e => {
      const r = e.shadowRoot;
      if (!r || r.__somnia) return;
      try {
        const s = new CSSStyleSheet();
        s.replaceSync(CSS);
        r.adoptedStyleSheets = [...r.adoptedStyleSheets, s];
      } catch (err) {
        const el = document.createElement('style');
        el.textContent = CSS;
        r.appendChild(el);
      }
      r.__somnia = 1;
    });
  }, 250);
})();

/* ================= customer reviews (Judge.me) =================
   Shopify draws the Judge.me widget for the product the page was opened on; the layout hands it over in #somnia-reviews.
   It is shown under the product only when there is at least one review. Moving to another product without a reload
   fetches that product's widget from its own page. */
(function reviews() {
  const box = document.getElementById('somnia-reviews'), app = document.getElementById('app');
  if (!box || !app) return;
  app.after(box);
  const here = () => (location.pathname.match(/^\/products\/([^/?#]+)/) || [])[1];
  const paint = () => {
    const h = here(), mine = !!h && box.dataset.handle === h;
    // Judge.me marks a product without reviews with .jm-no-reviews-state once its widget has drawn
    box.hidden = !(mine && box.querySelector('[data-widget-container]') && !box.querySelector('.jm-no-reviews-state'));
  };
  const load = async h => {
    try {
      const d = new DOMParser().parseFromString(await (await fetch('/products/' + h)).text(), 'text/html'), nb = d.getElementById('somnia-reviews');
      if (!nb || here() !== h) return;
      box.innerHTML = nb.innerHTML; box.dataset.handle = h;
      // the widget is drawn by Judge.me's module script, which only runs once per load, so it is loaded again for the new markup
      const js = document.querySelector('script[src*="review_widget.js"]');
      if (js) import(js.src.split('?')[0] + '?r=' + Date.now()).catch(() => {});
      paint();
    } catch (e) {}
  };
  const sync = () => { paint(); const h = here(); if (h && box.dataset.handle !== h) load(h); };
  new MutationObserver(paint).observe(box, { childList: true, subtree: true });
  new MutationObserver(sync).observe(app, { childList: true });
  sync();
})();

/* ================= v67 ================= */
document.documentElement.classList.remove('night');   // the night look went with the old brand
document.addEventListener('click', e => { if (e.target.closest('[data-help]')) { e.stopPropagation(); document.querySelector('.chat-fab')?.click(); } });

/* ================= v69: the After Hours ticker =================
   The first line tells the visitor the time where they are, with a remark that changes through the day. */
function hoursLine() {
  const d = new Date(), h = d.getHours(), t = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  if (h >= 5 && h < 12) return `It's ${t}. Still in your pajamas?`;
  if (h >= 12 && h < 18) return `It's ${t}. Tonight's plans: none`;
  if (h >= 18 && h < 22) return `It's ${t}. Time to get changed`;
  return `It's ${t}. We're still up`;
}
function tickerHTML() {
  const items = [hoursLine(), 'Somnia after hours', '30% off sleepwear and knits', 'New drops for nights in'];
  const run = items.map(x => `<span>${x}</span>`).join('');
  return `<div class="ticker"><p class="sr">${items[0]}</p><div aria-hidden="true">${run.repeat(6)}</div></div>`;
}

/* ================= v70: the announcement bar takes turns =================
   Four short messages, five seconds each. It waits while the pointer or the keyboard is on it, and stays on the first for reduced motion. */
(function () {
  const bar = $('.notice'); if (!bar || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const list = () => [
    ['#/shop/sale', '30% off sleepwear and knits <span>No code needed</span>'],
    ['#/shipping', `Free shipping over ${money(FREE_SHIP)} <span>30-day returns</span>`],
    ['#/shipping', 'Arrives in 17 to 24 business days'],
    ['#/p/silk-eye-mask', `Free silk eye mask over ${money(GIFT_AT)}`],
  ];
  let i = 0, hold = false;
  ['mouseenter', 'focus'].forEach(e => bar.addEventListener(e, () => hold = true));
  ['mouseleave', 'blur'].forEach(e => bar.addEventListener(e, () => hold = false));
  setInterval(() => {
    if (hold || document.hidden) return;
    const l = list(); i = (i + 1) % l.length;
    bar.classList.add('swap');
    setTimeout(() => { bar.setAttribute('href', l[i][0]); bar.innerHTML = l[i][1]; bar.classList.remove('swap'); }, 260);
  }, 5000);
})();


/* ================= real addresses =================
   A view that has a Shopify URL is linked by it (/products/…, /collections/…, /pages/…), and moving between them
   changes the address without loading a new page. Views with no URL of their own (wishlist, tracking) stay on #/. */
function somniaPages() { return { about: 'about', faq: 'faq', care: 'pajama-care', shipping: 'shipping', returns: 'returns' }; }
function somniaUrl(r) {
  const [n = '', a] = r.split('/'), pg = somniaPages();
  if (n === '') return '/';
  if (n === 'p' && a) return '/products/' + a;
  if (n === 'shop') return '/collections/' + (a && a !== 'all' && CATS[a] ? a : 'pajamas');
  if (pg[n] && !a) return '/pages/' + pg[n];
  return null;
}
function somniaRouteOf(path) {
  const pg = somniaPages();
  let x;
  if (path === '/') return '';
  if ((x = path.match(/^\/(?:collections\/[^/]+\/)?products\/([^/]+)\/?$/))) return 'p/' + x[1];
  if ((x = path.match(/^\/collections(?:\/([^/]+))?\/?$/))) return x[1] && x[1] !== 'all' && CATS[x[1]] ? 'shop/' + x[1] : 'shop';
  if ((x = path.match(/^\/pages\/([^/]+)\/?$/))) { const k = Object.keys(pg).find(k => pg[k] === x[1]); if (k) return k; }
  return null;
}
function somniaHere() { const r = somniaRouteOf(location.pathname); return r === null ? (window.SOMNIA_ROUTE || '') : r; }
function somniaLinks(root) {
  root.querySelectorAll('a[href^="#/"]').forEach(a => { const u = somniaUrl(a.getAttribute('href').slice(2)); if (u) a.setAttribute('href', u); });
}
function somniaStart() {
  const ssr = document.querySelector('#app .ssr');
  window.SOMNIA_TITLE = document.title.split(' | Somnia')[0];
  views.blog = () => `<section class="sec tight"><div class="narrow journal">${ssr ? ssr.innerHTML : ''}</div></section>`;   // a journal page is shown as Shopify wrote it
  if (location.hash.startsWith('#/')) { const u = somniaUrl(location.hash.slice(2)); if (u) { history.replaceState(null, '', u); window.SOMNIA_FIRST = 1; } }   // an old #/ link opens at its real address
  somniaLinks(document);
  // a page change cross-fades where the browser supports it, and is instant otherwise or when motion is reduced
  const somniaGo = () => { const go = () => { size = null; colourAt = 0; route(); }; if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(go); else go(); };
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank') return;
    const h = a.getAttribute('href');
    const url = h.startsWith('#/') ? somniaUrl(h.slice(2)) : h.startsWith('/') && !h.startsWith('//') && somniaRouteOf(h.split(/[?#]/)[0]) !== null ? h.split(/[?#]/)[0] : null;
    if (!url) return;
    e.preventDefault();
    if (url !== location.pathname || location.hash) history.pushState(null, '', url);
    const c = document.querySelector('link[rel=canonical]'); if (c) c.href = location.origin + url;
    somniaGo();
  });
  window.addEventListener('popstate', somniaGo);
}
