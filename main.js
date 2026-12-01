/* Somnia storefront — static prototype. Bag and wishlist live in localStorage; nothing is sent anywhere. */

const FREE_SHIP = 150; // placeholder threshold, CAD
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

const FABRICS = {
  silk: {
    name: 'Washable Silk', kicker: 'Coolest to the touch',
    line: 'Fluid mulberry silk with a low, even sheen. It moves heat away from the body and goes in the machine on a cold delicate cycle.',
    feel: 'Fluid, cool', warmth: 2, care: 'Machine wash cold, in a bag',
  },
  cotton: {
    name: 'Cotton Poplin', kicker: 'Crisp and airy',
    line: 'Tightly woven cotton that feels like a good shirt on day one and softens with every wash. Breathes easily on warm nights.',
    feel: 'Crisp, dry', warmth: 3, care: 'Machine wash warm',
  },
  jersey: {
    name: 'Modal Jersey', kicker: 'Softest and stretchiest',
    line: 'A fine knit with a little give in every direction. The one to reach for when the heating is off and the duvet is on.',
    feel: 'Soft, stretchy', warmth: 4, care: 'Machine wash cold',
  },
};

const P = [
  { id: 'feather-satin-set', name: 'Feather Satin Set', fabric: 'silk', fabricName: 'Satin with feather trim', cat: 'feather', price: 245, colour: 'Cream', hex: '#f1e6cf', img: 'p-feather-front', tag: 'New', best: 1,
    video: 'feather-set-walk', gallery: ['p-feather-side', 'p-feather-arms'],
    colours: [
      { name: 'Cream', hex: '#f1e6cf', img: 'p-feather-front', video: 'feather-set-walk', gallery: ['p-feather-side', 'p-feather-arms'] },
      { name: 'Black', hex: '#17161a', img: 'p-feather-black-front', fit: 1, video: 'feather-set-walk-black', filmBg: '#c7bdb5', gallery: ['p-feather-black-side', 'p-feather-black-arms', 'p-feather-black-pockets'] },
      { name: 'Burgundy', hex: '#5a1426', img: 'p-feather-burgundy-front', video: 'feather-set-walk-burgundy', filmBg: '#b2a8a0', gallery: ['p-feather-burgundy-side', 'p-feather-burgundy-arms', 'p-feather-burgundy-pocket'] },
    ],
    fab: { name: 'Satin', line: 'A fluid satin with a soft, even sheen, finished with a full feather trim at each cuff and trouser hem.', care: 'Hand wash cold, keep the feathers dry' },
    careLong: 'Hand wash cold or dry clean. Keep the feather trim out of water where you can, shake it out and let it air dry, and never tumble dry or iron over the feathers.',
    lede: 'The one for getting ready, staying in and being photographed. An oversized satin shirt and wide-leg trouser in cream, with feather cuffs and feather hems that move when you do.',
    details: ['Oversized shirt with notch lapel collar and covered buttons', 'Dropped shoulder and wide sleeve with feather cuffs', 'Wide-leg trouser with elastic waist and feather hems', 'Model wears size S'] },
  { id: 'forest-check-set', name: 'Forest Check Set', fabric: 'cotton', fabricName: 'Brushed cotton', cat: 'check', price: 145, colour: 'Forest Check', hex: '#4a4a3c', img: 'p-check-front', tag: 'New', best: 1, word: 'check', video: 'forest-check-set-walk', filmBg: '#a89a8d',
    gallery: ['p-check-side', 'p-check-arms', 'p-check-pockets'],
    fab: { name: 'Brushed cotton', line: 'A soft cotton brushed on the surface so it feels warm the moment you put it on, woven in a dark forest-green check.', care: 'Machine wash cold', feel: 'Soft, brushed, warm', warmth: 4 },
    pitch: 'for cold nights and slow mornings.',
    lede: 'A long-sleeve shirt and wide-leg trouser in a dark forest-green check, with pale piping and Somnia stitched on the chest.',
    details: ['Oversized shirt with notch collar and pale piping', 'Wide-leg trouser with drawstring waist and pockets', 'Somnia embroidered on the chest and at the hip', 'Model wears size S'] },
  { id: 'leopard-shirt-set', name: 'Leopard Shirt Set', fabric: 'silk', fabricName: 'Printed satin', cat: 'leopard', price: 165, colour: 'Leopard', hex: '#a9773f', img: 'p-leopard-shirt-front', tag: 'New', best: 1, word: 'leopard', video: 'leopard-shirt-set-walk', filmBg: '#bbb6ae',
    gallery: ['p-leopard-shirt-side', 'p-leopard-shirt-arms', 'p-leopard-shirt-hip'],
    fab: { name: 'Printed satin', line: 'A fluid satin with a soft sheen, printed all over in a small golden leopard spot.', care: 'Machine wash cold, in a bag' },
    pitch: 'a little bit wild. a lot of sleep.',
    lede: 'An oversized long-sleeve shirt with a matching short in small-spot leopard. Buttoned up for bed, thrown over a tee for breakfast.',
    details: ['Oversized long-sleeve shirt with notch collar', 'Matching short with a curved hem', 'Elastic waist', 'Model wears size S'] },
  { id: 'leopard-cami-set', name: 'Leopard Cami Set', fabric: 'jersey', fabricName: 'Soft stretch jersey', cat: 'leopard', price: 95, colour: 'Leopard', hex: '#c9a57f', img: 'p-leopard-cami-front', tag: 'New', best: 1, word: 'cami', video: 'leopard-cami-set-walk', filmBg: '#b4ab9f',
    gallery: ['p-leopard-cami-side', 'p-leopard-cami-arms', 'p-leopard-cami-hip', 'p-leopard-cami-back-hands'],
    fab: { name: 'Stretch jersey', line: 'A fine, soft jersey with stretch in every direction, printed in a large leopard spot and trimmed in blush pink.', care: 'Machine wash cold', warmth: 2, feel: 'Soft, stretchy, light' },
    pitch: 'the least you can wear to bed. the most fun.',
    lede: 'A scoop-neck cami and a low-rise short in big-spot leopard, with thin straps and a blush pink trim. Made for warm nights and warm sleepers.',
    details: ['Scoop-neck cami with thin straps', 'Low-rise short', 'Blush pink trim at the neckline and waist', 'Model wears size S'] },
];

const CATS = {
  all: { title: 'All Pajamas', text: 'Every Somnia set in one place.', img: 'p-feather-burgundy-arms' },
  feather: { title: 'Feather Sets', text: 'Satin pajamas with feather cuffs and hems, for the nights you dress up to stay in.', img: 'p-feather-arms' },
  leopard: { title: 'Leopard', text: 'Two leopard sets: a long-sleeve shirt with shorts, and a cami with shorts.', img: 'p-leopard-shirt-arms' },
  check: { title: 'Forest Check', text: 'Brushed cotton in a dark forest-green check, for cold nights.', img: 'p-check-arms' },
};

const ICON = d => `<svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const FIND = [
  { q: 'The Starfish', sub: 'Runs warm. Takes the whole bed.', c: '#f6e27a', pick: 'leopard-cami-set', why: 'A cami and a short in light stretch jersey: as little as possible between you and the cool side of the bed.',
    icon: '<path d="M24 5l5.600 12.400 13.400 1.600-9.900 9.300 2.600 13.400L24 35l-11.700 6.700 2.600-13.400L5 19l13.400-1.600z"/>' },
  { q: 'The Burrito', sub: 'Always cold. Fully wrapped.', c: '#cfe3d2', pick: 'forest-check-set', why: 'Brushed cotton, long sleeves and a wide leg. Warm the moment it is on.',
    icon: '<rect x="5" y="15" width="38" height="18" rx="9"/><path d="M15 15v18M33 15v18M21 24h6"/>' },
  { q: 'The Flipper', sub: 'Hot, cold, hot. Turns the pillow.', c: '#cfe1f7', pick: 'leopard-shirt-set', why: 'Long sleeves on top, shorts below. Covered where you get cold, free where you get warm.',
    icon: '<path d="M10 20a15 15 0 0 1 27-5M38 28a15 15 0 0 1-27 5"/><path d="M38 7v9h-9M10 41v-9h9"/>' },
  { q: 'The Lounger', sub: 'Still in pajamas at noon.', c: '#f8cdd6', pick: 'feather-satin-set', why: 'Satin and feathers are wasted on sleep alone. This is the one you keep on well past breakfast.',
    icon: '<path d="M9 17h24v12a10 10 0 0 1-10 10h-4A10 10 0 0 1 9 29z"/><path d="M33 20h3a5 5 0 0 1 0 10h-3"/><path d="M16 5c-2 3 2 4 0 7M25 5c-2 3 2 4 0 7"/>' },
];
const WORDS = ['sleeping in', 'staying in', 'long breakfasts', 'doing nothing', 'five more minutes'];
const NOTICES = ['Complimentary shipping across Canada on orders over $150', 'Just dropped: the Feather Satin Set in three colours', 'Five more minutes is a lifestyle'];
const SAYINGS = ['five more <em>minutes</em>', 'do not <em>disturb</em>', 'snooze <em>approved</em>', 'out of <em>office</em>', 'back to <em>bed</em>', 'lights <em>out</em>'];
const SHEEP = `<svg width="84" height="64" viewBox="0 0 64 49" aria-hidden="true"><path d="M23 36v10M29 37v9M37 37v9M43 36v10" stroke="#1d1d1f" stroke-width="3" stroke-linecap="round"/><g fill="#fff" stroke="#1d1d1f" stroke-width="2"><circle cx="19" cy="22" r="10"/><circle cx="45" cy="22" r="10"/><circle cx="25" cy="30" r="9"/><circle cx="39" cy="30" r="9"/><circle cx="32" cy="16" r="11"/></g><circle cx="32" cy="24" r="9" fill="#fff"/><ellipse cx="53" cy="19" rx="7" ry="8" fill="#1d1d1f"/><circle cx="55.500" cy="17" r="1.600" fill="#fff"/><path d="M48 12l-4-3" stroke="#1d1d1f" stroke-width="3" stroke-linecap="round"/></svg>`;

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => '$' + n.toFixed(2).replace(/\.00$/, '');
const img = (n, alt = '', eager) => `<img src="assets/${n}.webp" alt="${alt}" ${eager ? '' : 'loading="lazy"'}>`;
const byId = id => P.find(p => p.id === id);
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};
let bag = store.get('somnia-bag', []).filter(l => byId(l.id));   // [{id, size, qty}]; lines for products that no longer exist are dropped
let wish = store.get('somnia-wish', []).filter(byId); // [id]
const HEART = '<svg width="18" height="16" viewBox="0 0 22 20"><path d="M11 18.5S1.5 13 1.5 6.6A4.9 4.9 0 0 1 11 4.4a4.9 4.9 0 0 1 9.5 2.2C20.5 13 11 18.5 11 18.5Z" stroke-linejoin="round"/></svg>';

function toast(text) {
  $('.toast')?.remove();
  const t = Object.assign(document.createElement('div'), { className: 'toast', textContent: text });
  t.setAttribute('role', 'status');
  document.body.append(t);
  setTimeout(() => t.remove(), 2200);
}

/* ---------- pieces ---------- */
function card(p) {
  return `<article class="card" style="--c:${p.hex}">
    <a class="card-img" href="#/p/${p.id}">${img(p.img, `${p.name} in ${p.colour}`)}
      <span class="big-word" aria-hidden="true">${word(p)}</span>
      ${p.tag ? `<span class="badge"><span>${p.tag === 'Bestseller' ? 'Best<br>seller' : p.tag}</span></span>` : ''}</a>
    <button class="wish ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Save ${p.name}" aria-pressed="${wish.includes(p.id)}">${HEART}</button>
    <div class="card-row"><h3><a href="#/p/${p.id}">${p.name}</a></h3>
      <button class="add-pill" data-quick="${p.id}" aria-label="${p.oneSize ? 'Add' : 'Choose a size for'} ${p.name}">Add +</button></div>
    <p class="fab">${(p.colours || [{ hex: p.hex }]).map(c => `<i style="background:${c.hex}"></i>`).join('')}${p.fabricName} · ${p.colours ? p.colours.length + ' colours' : p.colour}</p>
    <p class="price">${money(p.price)}</p>
  </article>`;
}
let colourAt = 0;
const shade = (p, i = colourAt) => p.colours ? p.colours[i] || p.colours[0] : { name: p.colour, hex: p.hex, img: p.img, video: p.video, filmBg: p.filmBg, gallery: p.gallery || (p.extra ? [p.extra] : []) };
function galleryHTML(p) {
  const c = shade(p), more = c.gallery || [];
  const wears = (p.details.find(d => /^Model wears/.test(d)) || '').replace('size ', '');
  return `${c.video ? `<figure class="film"><video src="assets/video/${c.video}.mp4" poster="assets/video/${c.video}.jpg" autoplay muted loop playsinline preload="metadata" aria-label="${p.name} worn by a model who walks in, poses and walks out"></video>
          <button class="film-btn" data-film aria-label="Pause the film" aria-pressed="false">Pause</button></figure>` : ''}
        <figure>${img(c.img, `${p.name} in ${c.name}`, 1)}${wears ? `<figcaption class="wears">${wears}</figcaption>` : ''}</figure>
        ${more.map(g => `<figure>${img(g, `${p.name} in ${c.name}, another view`)}</figure>`).join('')}`;
}
const word = p => p.word || 'feather';
const BOW = '<svg width="26" height="22" viewBox="0 0 26 22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M13 9C10 3 3 2 2 6s5 6 11 3Zm0 0c3-6 10-7 11-3s-5 6-11 3Zm0 0-5 11m5-11 5 11"/></svg>';
const ARROW = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const SHOPBY = [
  ['feather', 'Feather sets', 'p-feather-black-arms', '#/shop/feather'], ['leopard', 'Leopard shirt set', 'p-leopard-shirt-hip', '#/p/leopard-shirt-set'],
  ['check', 'Forest check', 'p-check-pockets', '#/shop/check'], ['cami', 'Leopard cami set', 'p-leopard-cami-hip', '#/p/leopard-cami-set'],
];
const PANELS = { 'feather-satin-set': ['Feather', 'dressed up for staying in.', 'p-feather-burgundy-arms'], 'leopard-shirt-set': ['Leopard', 'a little bit wild.', 'p-leopard-shirt-arms'], 'forest-check-set': ['Check', 'warm the moment it is on.', 'p-check-arms'] };
function fabricPanel(k) {
  const p = byId(k), f = { ...FABRICS[p.fabric], ...p.fab }, [, head, pic] = PANELS[k];
  return `<div class="ft-copy"><div class="pills" role="tablist">${Object.entries(PANELS).map(([t, v]) => `<button role="tab" aria-selected="${t === k}" class="${t === k ? 'on' : ''}" data-ftab="${t}">${v[0]}</button>`).join('')}</div>
      <h2>${head}</h2><p>${f.line}</p>
      <dl><dt>Feel</dt><dd>${f.feel}</dd><dt>Warmth</dt><dd>${meter(f.warmth)}</dd><dt>Care</dt><dd>${f.care}</dd></dl>
      <a class="btn dark" href="#/p/${p.id}">Shop the ${p.name}</a></div>
    <figure class="ft-pic">${img(pic, p.name)}</figure>`;
}
const meter = n => `<span class="meter" role="img" aria-label="${n} of 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'f' : ''}"></i>`).join('')}</span>`;

/* the home page "desktop": a headline window, product windows you can drag, and a few shortcuts */
const WINS = [
  ['feather-satin-set', 'p-feather-front', 'feather.set', 11, 40, 17],
  ['leopard-shirt-set', 'p-leopard-shirt-front', 'leopard.set', 31, 52, 15],
  ['forest-check-set', 'p-check-front', 'forest-check.set', 60.500, 45, 15.500],
  ['leopard-cami-set', 'p-leopard-cami-front', 'cami.set', 78, 52, 14.500],
];
const DESK_ICONS = {
  quiz: ['Sleeper quiz', '<path d="M24 5l5.600 12.400 13.400 1.600-9.900 9.300 2.600 13.400L24 35l-11.700 6.700 2.600-13.400L5 19l13.400-1.600z"/>'],
  sheep: ['Count sheep', '<circle cx="17" cy="24" r="8"/><circle cx="29" cy="24" r="8"/><circle cx="23" cy="17" r="8"/><circle cx="23" cy="30" r="7"/><path d="M36 20c4-1 7 2 7 5s-3 5-6 4M18 37v6M28 37v6"/>'],
  lights: ['Lights out', '<path d="M40 29A17 17 0 0 1 19 8a17 17 0 1 0 21 21Z"/>'],
  shop: ['All pajamas', '<path d="M8 16h32l-3 26H11L8 16Z"/><path d="M17 16v-3a7 7 0 0 1 14 0v3"/>'],
};
function deskHTML() {
  const icon = (k, attr) => `<button class="desk-icon" ${attr}>${ICON(DESK_ICONS[k][1])}<span>${DESK_ICONS[k][0]}</span></button>`;
  return `<section class="desk" id="desk" aria-label="Featured">
      <span class="desk-moon" aria-hidden="true"></span>
      <div class="desk-icons">${icon('quiz', 'data-goto=".finder"')}${icon('sheep', 'data-goto="#sheep"')}${icon('lights', 'data-lights')}${icon('shop', 'data-goto="#/shop"')}</div>
      <div class="win win-main" style="--x:25%;--y:7%;--w:48%">
        <div class="win-bar"><span>goodnight.somnia</span><button data-winclose aria-label="Close this window">✕</button></div>
        <div class="win-body"><h1>pajamas for <em class="word" id="swap">${WORDS[0]}</em></h1>
          <p>Feathers, leopard and a forest check. Just dropped.</p><a class="btn dark" href="#/shop">Shop all pajamas</a></div>
      </div>
      ${WINS.map(([id, pic, name, x, y, w]) => { const p = byId(id); return `<div class="win win-pic" style="--x:${x}%;--y:${y}%;--w:${w}%">
        <div class="win-bar"><span>${name}</span><button data-winclose aria-label="Close this window">✕</button></div>
        <a class="win-body" href="#/p/${id}" draggable="false">${img(pic, `${p.name}`, 1)}<b>${p.name} · ${money(p.price)}</b></a></div>`; }).join('')}
      <div class="win win-note" style="--x:80%;--y:9%;--w:14%">
        <div class="win-bar"><span>gift.wrap</span><button data-winclose aria-label="Close this window">✕</button></div>
        <div class="win-body"><span class="note-bow">${BOW}</span><p>Every set can be wrapped in a pink box with a bow.</p><button class="note-ok" data-winclose>Ok</button></div>
      </div>
      <button class="desk-reset" data-deskreset hidden>Bring the windows back</button>
    </section>`;
}

/* ---------- views ---------- */
const views = {
  home() {
    const tabs = [['all', 'All'], ['feather', 'Feather'], ['leopard', 'Leopard'], ['check', 'Check']];
    return `
    ${deskHTML()}

    <section class="sec">
      <div class="sec-head"><h2>current faves</h2><a class="more" href="#/shop">Shop all</a></div>
      <div class="tabs" id="home-tabs">${tabs.map(([k, t], i) => `<button class="${i ? '' : 'on'}" data-tab="${k}">${t}</button>`).join('')}
        <span class="arrows"><button class="round" data-rail="-1" aria-label="Previous">←</button><button class="round" data-rail="1" aria-label="Next">→</button></span></div>
      <div class="rail" id="home-rail">${P.map(card).join('')}</div>
    </section>

    <div class="marq" aria-hidden="true"><div class="marq-track">${[0, 1].map(() => SAYINGS.map(s => `<span>${s}</span>`).join('')).join('')}</div></div>

    <section class="state" data-rv><span class="stars"></span><span class="moon"></span><span class="cloud" style="--w:190px;top:22%;--d:70s;--at:-20s;--rest:12%"></span><span class="cloud" style="--w:120px;top:68%;--d:95s;--at:-60s;--rest:70%"></span><span class="cloud" style="--w:90px;top:40%;--d:120s;--at:-100s;--rest:84%"></span>
      <p>Somnia is the Latin word for dreams. We make the things you wear to get there: satin with feathers, leopard two ways and a brushed forest check, cut to be slept in and good enough to be seen in.</p>
    </section>

    <section class="sec">
      <div class="sec-head"><h2>shop by mood</h2><a class="more" href="#/shop">Shop all</a></div>
      <div class="shopby">${SHOPBY.map(([k, label, pic, link]) => `<a class="by" href="${link}" data-rv>${img(pic, '')}<span class="by-arrow">${ARROW}</span><b>${label}</b></a>`).join('')}</div>
    </section>

    <section class="sec"><div data-rv>${finderHTML()}</div></section>

    <section class="ftabs" id="ftabs" data-rv>${fabricPanel('feather-satin-set')}</section>

    <section class="sheep" id="sheep" aria-label="Counting sheep">
      <div class="sheep-copy"><h2>Can't sleep? <em>Count sheep.</em></h2><p id="sheep-say">Tap one as it jumps the fence.</p></div>
      <div class="sheep-n" id="sheep-n" aria-live="polite">0</div>
      <span class="sheep-moon"></span><span class="cloud" style="--w:170px;top:34%;--d:80s;--at:-30s;--rest:30%"></span><span class="cloud" style="--w:110px;top:20%;--d:110s;--at:-85s;--rest:62%"></span><div class="sheep-ground"></div>
      <svg class="fence" width="90" height="58" viewBox="0 0 90 58" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="M12 56V10M45 56V6M78 56V10M4 24h82M4 42h82"/></svg>
    </section>`;
  },

  shop(cat = 'all') {
    if (!CATS[cat]) cat = 'all';
    const c = CATS[cat];
    const count = k => (k === 'all' ? P : P.filter(p => p.cat === k)).length;
    return `
    <section class="banner">${img(c.img, '', 1)}<div><h1>${c.title}</h1><p>${c.text}</p></div></section>
    <section class="shop">
      <aside class="filters"><div class="group"><h3>Categories</h3>
        ${Object.entries(CATS).map(([k, v]) => `<a class="${k === cat ? 'on' : ''}" href="#/shop${k === 'all' ? '' : '/' + k}">${k === 'all' ? 'All products' : v.title}<span>${count(k)}</span></a>`).join('')}
      </div></aside>
      <div><div class="shop-top"><span id="shop-count"></span>
          <label>Sort <select id="sort" aria-label="Sort products"><option value="">Featured</option><option value="lo">Price, low to high</option><option value="hi">Price, high to low</option></select></label></div>
        <div class="grid three" id="shop-grid" data-cat="${cat}"></div></div>
    </section>`;
  },

  p(id) {
    const p = byId(id);
    if (!p) return views.missing();
    const f = { ...FABRICS[p.fabric], ...p.fab };
    const others = P.filter(o => o.id !== p.id).slice(0, 4);
    const more = p.gallery || (p.extra ? [p.extra] : []);
    const wears = (p.details.find(d => /^Model wears/.test(d)) || '').replace('size ', '');
    const points = p.details.filter(d => !/^Model wears/.test(d)).slice(0, 3);
    const type = FIND.find(t => t.pick === p.id);
    const care = p.careLong || `${f.care}. Wash with like colours, skip the bleach and fabric softener, and dry flat or on a line out of direct sun.`;
    const temp = f.warmth <= 2 ? 'It sleeps on the cool side.' : f.warmth >= 4 ? 'It sleeps on the warm side.' : 'It sits in the middle: not too warm, not too cool.';
    const faq = [
      ['How does it fit?', p.oneSize ? 'It comes in one size.' : `A relaxed, easy cut in XS to XL. ${wears ? wears + '. ' : ''}If you are between sizes, the size finder next to the size buttons will pick for you.`],
      ['Will I be too warm or too cold?', `${f.line} ${temp}`],
      ['How do I wash it?', care],
      ['Can I wear it out of bed?', 'Yes, that is the idea. Somnia is cut to look put together, so it holds up to breakfast, the couch and answering the door.'],
    ];
    return `
    <section class="pdp">
      <div class="gallery" id="gallery">${galleryHTML(p)}</div>
      <div class="info">
        <p class="crumb"><a href="#/shop">Shop</a> / <a href="#/shop/${p.cat}">${CATS[p.cat].title}</a></p>
        <p class="eyebrow">${p.fabricName}</p>
        <div class="title-row"><h1>${p.name}</h1>${p.tag ? `<span class="badge static"><span>${p.tag === 'Bestseller' ? 'Best<br>seller' : p.tag}</span></span>` : ''}</div>
        <p class="price big">${money(p.price)}</p>

        <div class="label">Colour <span id="colour-said">${shade(p).name}</span></div>
        <div class="sw-row">${(p.colours || [shade(p)]).map((c, i) => `<button class="${i === colourAt ? 'on' : ''}" data-colour="${i}" style="background:${c.hex}" aria-label="${c.name}" aria-pressed="${i === colourAt}" title="${c.name}"></button>`).join('')}</div>

        ${p.oneSize ? '' : `<div class="label">Size <span id="size-said">Select a size</span></div>
        <div class="sizes" id="sizes">${SIZES.map(s => `<button data-size="${s}" aria-pressed="false">${s}</button>`).join('')}</div>
        <details class="sizer"><summary>Not sure? Find my size</summary>
          <div class="sizer-body">
            <p>Your usual top size</p><div class="chips" id="sz-usual">${SIZES.map(s => `<button data-usual="${s}" aria-pressed="false">${s}</button>`).join('')}</div>
            <p>How do you like your pajamas?</p><div class="chips" id="sz-fit">${[['-1', 'Closer'], ['0', 'Easy'], ['1', 'Roomy']].map(([v, t]) => `<button data-fit="${v}" aria-pressed="false">${t}</button>`).join('')}</div>
            <p class="sizer-say" id="sizer-say" role="status">Pick one of each and we will choose for you.</p>
          </div></details>`}

        <label class="gift"><span class="gift-bow" aria-hidden="true">${BOW}</span>
          <span><b>Make it a gift</b><small>Wrapped in a pink Somnia box with a bow, on us.</small></span>
          <input type="checkbox" id="gift"><i class="switch" aria-hidden="true"></i></label>

        <div class="buy"><button class="btn dark" id="add" data-id="${p.id}">Add to bag · ${money(p.price)}</button>
          <button class="wish ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Save ${p.name}" aria-pressed="${wish.includes(p.id)}">${HEART}</button></div>
        <p class="hint" id="hint" role="alert"></p>
        <p class="trust"><span>Complimentary shipping over ${money(FREE_SHIP)}</span><span>${f.care}</span></p>

        <div class="pd-box"><h2>${p.pitch || 'made to be slept in. good enough to be seen in.'}</h2><p>${p.lede}</p>
          <ul>${points.map(d => `<li>${d}</li>`).join('')}</ul></div>

        <div class="sleeps"><h3>How it sleeps</h3>
          <dl><dt>Warmth</dt><dd>${meter(f.warmth)}</dd><dt>Feel</dt><dd>${f.feel}</dd>
          ${type ? `<dt>Made for</dt><dd><a href="#/" data-goto=".finder">${type.q}</a>. ${type.sub}</dd>` : ''}</dl></div>

        <details class="acc" open><summary>Details</summary><div><ul>${p.details.map(d => `<li>${d}</li>`).join('')}</ul></div></details>
        <details class="acc"><summary>Fabric</summary><div><p>${f.name}. ${f.line}</p></div></details>
        <details class="acc"><summary>Care guide</summary><div><p>${care}</p></div></details>
        <details class="acc"><summary>Shipping</summary><div><p>Complimentary shipping in Canada on orders over ${money(FREE_SHIP)}.</p></div></details>

        <div class="also"><h3>You will also love</h3><div class="also-row">${others.slice(0, 3).map(o => `<a href="#/p/${o.id}"><span class="also-pic">${img(o.img, '')}</span><b>${o.name}</b><span>${money(o.price)}</span></a>`).join('')}</div></div>
      </div>
    </section>

    <section class="sec"><div class="sec-head"><h2>more to sleep in</h2><a class="more" href="#/shop">Shop all</a></div><div class="grid">${others.map(card).join('')}</div></section>

    <section class="sec"><div class="sec-head"><h2>shop by mood</h2></div>
      <div class="shopby">${SHOPBY.map(([k, label, pic, link]) => `<a class="by" href="${link}">${img(pic, '')}<span class="by-arrow">${ARROW}</span><b>${label}</b></a>`).join('')}</div></section>

    <section class="sec faq"><h2>before you add to bag</h2>
      ${faq.map(([q, a]) => `<details class="acc"><summary>${q}</summary><div><p>${a}</p></div></details>`).join('')}</section>

    <div class="buybar" id="buybar"><span><b>${p.name}</b>${money(p.price)}</span><button class="btn dark" data-buybar>Add to bag</button></div>`;
  },

  wishlist() {
    const items = P.filter(p => wish.includes(p.id));
    return `<section class="page"><div class="page-head"><h1>Wishlist</h1>
      <p>${items.length ? 'Saved on this device.' : 'Nothing saved yet. Tap the heart on anything you like.'}</p></div>
      ${items.length ? `<div class="grid" style="margin-top:40px">${items.map(card).join('')}</div>` : `<p style="margin-top:28px"><a class="btn dark" href="#/shop">Shop all</a></p>`}</section>`;
  },

  about() {
    return `<section class="page">
      <div class="page-head"><h1>Made for the hours you are not counting</h1>
        <p>Somnia is the Latin word for dreams. We make pajamas around one idea: what you wear to bed should feel as considered as what you wear out.</p></div>
      <div class="duo"><figure data-rv>${img('p-feather-arms', 'The Feather Satin Set in cream')}</figure>
        <div data-rv><h2>a small range, on purpose</h2><p>Right now Somnia is four sets: satin with feather trim in three colours, leopard two ways, and a brushed forest check.</p><p>Each one is cut loose enough to sleep in and put together enough to answer the door in.</p></div></div>
      <div class="rules">
        <div data-rv><b>01</b><h3>Cut to move</h3><p>Room through the shoulder and the leg, because nobody sleeps standing still.</p></div>
        <div data-rv><b>02</b><h3>Dressed up for staying in</h3><p>Feather cuffs and satin for the nights you get ready to go nowhere.</p></div>
        <div data-rv><b>03</b><h3>A little bit wild</h3><p>Leopard as a long shirt with shorts, or as a cami set for warm nights.</p></div>
        <div data-rv><b>04</b><h3>Warm when it counts</h3><p>A brushed forest check for when the heating is off and the duvet is on.</p></div>
      </div>
      <div class="duo"><div data-rv><h2>start with a set</h2><p>Not sure which one is yours? The sleeper quiz on the home page picks a set from how you sleep.</p>
        <p style="margin-top:24px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn dark" href="#/shop">Shop all pajamas</a><a class="btn" href="#/" data-goto=".finder">Take the quiz</a></p></div>
        <figure data-rv>${img('p-check-arms', 'The Forest Check Set')}</figure></div>
    </section>`;
  },

  care() {
    const rows = P.map(p => { const f = { ...FABRICS[p.fabric], ...p.fab }; return [p.name, p.careLong || `${f.care}. Wash with like colours, skip the bleach and fabric softener, and dry flat or on a line out of direct sun.`]; });
    return `<section class="page"><div class="page-head"><h1>Care</h1><p>How to look after each set so it keeps looking new.</p></div>
      <div class="care">${rows.map(([t, d], i) => `<details class="acc" ${i ? '' : 'open'}><summary>${t}</summary><div><p>${d}</p></div></details>`).join('')}</div></section>`;
  },

  missing() {
    return `<section class="page"><div class="page-head"><h1>We could not find that page</h1><p>It may have moved.</p></div><p style="margin-top:28px"><a class="btn dark" href="#/shop">Shop all</a></p></section>`;
  },
};

function finderHTML() {
  return `<div class="finder">
    <div class="finder-q"><h2>What kind of <em>sleeper</em> are you?</h2><p>Pick your type and we will find your pajamas.</p>
      <div class="types" id="find-opts">${FIND.map((f, i) => `<button class="${i ? '' : 'on'}" data-find="${i}" style="--t:${f.c}" aria-pressed="${!i}">${ICON(f.icon)}<b>${f.q}</b><span>${f.sub}</span></button>`).join('')}</div></div>
    <div class="finder-a" id="find-a" style="--t:${FIND[0].c}">${finderCard(0)}</div></div>`;
}

function finderCard(i) {
  const f = FIND[i], p = byId(f.pick);
  return `<a class="card-img" href="#/p/${p.id}">${img(p.img, `${p.name} in ${p.colour}`)}</a>
    <div><small>${f.q} wears ${(p.fab?.name || p.fabricName).toLowerCase()}</small><h3>${p.name}</h3><p>${f.why}</p>
    <a class="btn dark" href="#/p/${p.id}">View · ${money(p.price)}</a></div>`;
}

/* ---------- bag ---------- */
function saveBag() { store.set('somnia-bag', bag); drawBag(); }
function addToBag(id, size, gift = false, colour = 0) {
  const line = bag.find(l => l.id === id && l.size === size && !!l.gift === gift && (l.colour || 0) === colour);
  line ? line.qty++ : bag.push({ id, size, qty: 1, gift, colour });
  saveBag(); openDrawer('bag');
}
function drawBag() {
  const n = bag.reduce((s, l) => s + l.qty, 0);
  const total = bag.reduce((s, l) => s + l.qty * byId(l.id).price, 0);
  $('#bag-n').textContent = n;
  const wc = $('#wish-count'); wc.textContent = wish.length; wc.hidden = !wish.length;
  const left = FREE_SHIP - total;
  $('#bag-ship').innerHTML = `${!n ? `Complimentary shipping over ${money(FREE_SHIP)}` : left > 0 ? `${money(left)} away from complimentary shipping` : 'You have complimentary shipping'}
    <div class="bar"><i style="width:${Math.min(100, total / FREE_SHIP * 100)}%"></i></div>`;
  $('#bag-lines').innerHTML = n ? bag.map((l, i) => { const p = byId(l.id), c = shade(p, l.colour || 0); return `<div class="line">
      <a class="thumb" href="#/p/${p.id}">${img(c.img, '')}</a>
      <div><h3>${p.name}</h3><small>${c.name}${l.size ? ' · ' + l.size : ''}${l.gift ? ' · Gift wrapped' : ''}</small>
        <span class="qty"><button data-qty="${i}:-1" aria-label="One fewer">−</button>${l.qty}<button data-qty="${i}:1" aria-label="One more">+</button></span>
        <button class="rm" data-qty="${i}:0">Remove</button></div>
      <span>${money(p.price * l.qty)}</span></div>`; }).join('')
    : `<p class="empty">Your bag is empty.</p>`;
  $('#bag-foot').innerHTML = n ? `<div class="sum"><span>Subtotal</span><span>${money(total)}</span></div>
    <p>Taxes and shipping are worked out at checkout.</p><button class="btn dark wide" id="checkout">Checkout</button>`
    : `<a class="btn dark wide" href="#/shop">Shop all</a>`;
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

/* ---------- per-view setup ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let heroTimer, wordTimer, sheepTimer, counted = 0;

function zzz(el) {
  if (calm) return;
  const r = el.getBoundingClientRect();
  ['z', 'z', 'Z'].forEach((ch, i) => {
    const z = Object.assign(document.createElement('span'), { className: 'zz', textContent: ch });
    z.style.cssText = `left:${r.left + r.width / 2 + i * 14 - 14}px;top:${r.top - 6}px;font-size:${18 + i * 8}px;animation-delay:${i * .12}s;--dx:${(i - 1) * 26}px;--rot:${(i - 1) * 18}deg`;
    document.body.append(z); setTimeout(() => z.remove(), 1600);
  });
}

function sheepSay() {
  const say = $('#sheep-say'); if (!say) return;
  const night = document.documentElement.classList.contains('night');
  say.innerHTML = counted >= 10 ? (night ? 'Ten sheep and the lights are off. Goodnight.' : 'That is ten. Time for <button data-lights>lights out</button>?')
    : counted >= 5 ? 'Yawning yet? Keep going.' : counted ? 'Nice catch. They keep coming.' : 'Tap one as it jumps the fence.';
}
function spawnSheep(still) {
  const field = $('#sheep'); if (!field) return;
  const ewe = Object.assign(document.createElement('button'), { className: 'ewe' + (still ? ' still' : ''), innerHTML: `<span>${SHEEP}</span>` });
  ewe.setAttribute('aria-label', 'Count this sheep');
  ewe.onclick = () => {
    counted++; ewe.classList.add('got');
    const n = $('#sheep-n'); n.textContent = counted; n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump');
    zzz(ewe); sheepSay();
    setTimeout(() => ewe.remove(), 800);
  };
  ewe.onanimationend = e => { if (e.animationName === 'run') ewe.remove(); };
  (still ? $('.sheep-still', field) : field).append(ewe);
}

function setLights(on) {
  document.documentElement.classList.toggle('night', on);
  localStorage.setItem('somnia-night', on ? '1' : '0');
  const b = $('#lights'); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Lights on' : 'Lights out');
  sheepSay();
}

function setup() {
  clearInterval(heroTimer); clearInterval(wordTimer); clearInterval(sheepTimer);
  const swap = $('#swap');
  if (swap && !calm) {
    let w = 0;
    wordTimer = setInterval(() => { w = (w + 1) % WORDS.length; swap.textContent = WORDS[w]; swap.classList.remove('go'); void swap.offsetWidth; swap.classList.add('go'); }, 2200);
  }
  if ($('#sheep')) {
    $('#sheep-n').textContent = counted; sheepSay();
    if (calm) { $('#sheep').insertAdjacentHTML('beforeend', '<div class="sheep-still"></div>'); for (let i = 0; i < 4; i++) spawnSheep(true); }
    else { spawnSheep(); sheepTimer = setInterval(() => { if (!document.hidden) spawnSheep(); }, 2600); }
  }
  // drag the home page windows by their title bars (mouse and touch); the newest one touched comes to the front
  let top = 5;
  $$('#desk .win').forEach(w => {
    const bar = $('.win-bar', w); let sx, sy, ox = 0, oy = 0, on = false;
    w.addEventListener('pointerdown', () => { w.style.zIndex = ++top; });
    bar.addEventListener('pointerdown', e => {
      if (e.target.closest('button') || matchMedia('(max-width: 1000px)').matches) return;
      on = true; sx = e.clientX - ox; sy = e.clientY - oy; bar.setPointerCapture(e.pointerId); w.classList.add('held');
    });
    bar.addEventListener('pointermove', e => { if (!on) return; ox = e.clientX - sx; oy = e.clientY - sy; w.style.transform = `translate(${ox}px, ${oy}px)`; });
    const drop = () => { on = false; w.classList.remove('held'); };
    bar.addEventListener('pointerup', drop); bar.addEventListener('pointercancel', drop);
  });
  const slides = $$('.slide'), dots = $$('.dots button');
  if (slides.length) {
    let at = 0;
    const go = i => { at = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('on', k === at)); dots.forEach((d, k) => d.classList.toggle('on', k === at)); };
    const run = () => { clearInterval(heroTimer); heroTimer = setInterval(() => go(at + 1), 6000); };
    dots.forEach((d, i) => d.onclick = () => { go(i); run(); });
    run();
  }
  const grid = $('#shop-grid');
  if (grid) {
    const draw = () => {
      let list = grid.dataset.cat === 'all' ? [...P] : P.filter(p => p.cat === grid.dataset.cat);
      const s = $('#sort').value;
      if (s) list.sort((a, b) => s === 'lo' ? a.price - b.price : b.price - a.price);
      grid.innerHTML = list.map(card).join('');
      $('#shop-count').textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
    };
    $('#sort').onchange = draw; draw();
  }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('[data-rv]').forEach(el => io.observe(el));
}

function route() {
  const [name = '', arg] = location.hash.replace(/^#\/?/, '').split('/');
  const view = name === '' ? views.home : views[name] && name !== 'home' && name !== 'missing' ? views[name] : views.missing;
  $('#app').innerHTML = view(arg);
  const titles = { '': 'Pajamas for sleeping in', shop: (CATS[arg] || CATS.all).title, p: byId(arg)?.name, about: 'Our story', care: 'Care', wishlist: 'Wishlist' };
  document.title = `${titles[name] || 'Not found'} | Somnia`;
  closeDrawers(true);
  window.scrollTo({ top: 0, behavior: 'instant' });
  setup();
  if (pendingGoto) { const el = $(pendingGoto); pendingGoto = null; el?.scrollIntoView({ block: 'center' }); }
}

/* ---------- events ---------- */
let size = null, pendingGoto = null;
document.addEventListener('click', e => {
  const t = e.target.closest('[data-goto],[data-winclose],[data-deskreset],[data-colour],[data-usual],[data-fit],[data-buybar],[data-film],[data-ftab],[data-lights],[data-wish],[data-quick],[data-tab],[data-rail],[data-find],[data-size],[data-qty],[data-close],#add,#checkout,#menu-open,#bag-open,#scrim');
  if (!t) return;
  if (t.dataset.goto) {
    const where = t.dataset.goto;
    if (where.startsWith('#/')) { location.hash = where; return; }
    if (t.tagName === 'A' && location.hash.replace(/^#\/?/, '') !== '') { pendingGoto = where; return; }
    e.preventDefault();
    $(where)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
  } else if ('winclose' in t.dataset) {
    const w = t.closest('.win'); zzz(t); w.classList.add('asleep');
    setTimeout(() => { w.hidden = true; $('[data-deskreset]').hidden = false; }, 380);
  } else if ('deskreset' in t.dataset) {
    $$('#desk .win').forEach(w => { w.hidden = false; w.classList.remove('asleep'); w.style.transform = ''; });
    t.hidden = true;
  } else if (t.dataset.colour) {
    colourAt = +t.dataset.colour;
    const p = byId($('#add').dataset.id);
    $$('.sw-row button').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); });
    $('#colour-said').textContent = shade(p).name;
    const g = $('#gallery'); g.innerHTML = galleryHTML(p); g.scrollLeft = 0;
    g.classList.remove('swapped'); void g.offsetWidth; g.classList.add('swapped');
  } else if (t.dataset.usual || t.dataset.fit) {
    const row = t.parentElement;
    $$('button', row).forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); });
    const u = $('#sz-usual .on'), fit = $('#sz-fit .on');
    if (u && fit) {
      const pick = SIZES[Math.max(0, Math.min(SIZES.length - 1, SIZES.indexOf(u.dataset.usual) + Number(fit.dataset.fit)))];
      $('#sizer-say').innerHTML = `We would go with <b>${pick}</b>. It is selected for you.`;
      $(`#sizes [data-size="${pick}"]`).click();
    }
  } else if ('buybar' in t.dataset) {
    if ($('#sizes') && !size) { $('#sizes').scrollIntoView({ block: 'center', behavior: 'smooth' }); $('#hint').textContent = 'Choose a size first.'; }
    else $('#add').click();
  } else if ('film' in t.dataset) {
    const v = t.parentElement.querySelector('video'), stop = !v.paused;
    stop ? v.pause() : v.play();
    t.textContent = stop ? 'Play' : 'Pause'; t.setAttribute('aria-pressed', stop); t.setAttribute('aria-label', stop ? 'Play the film' : 'Pause the film');
  } else if ('lights' in t.dataset) {
    const on = !document.documentElement.classList.contains('night');
    setLights(on); toast(on ? 'Lights out. Sweet dreams.' : 'Good morning.');
  } else if (t.dataset.wish) {
    const id = t.dataset.wish, on = !wish.includes(id);
    wish = on ? [...wish, id] : wish.filter(w => w !== id);
    store.set('somnia-wish', wish);
    $$(`[data-wish="${id}"]`).forEach(b => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); });
    drawBag(); toast(on ? 'Saved to your wishlist' : 'Removed from your wishlist');
    if (location.hash === '#/wishlist' && !on) route();
  } else if (t.dataset.quick) {
    const p = byId(t.dataset.quick);
    if (p.oneSize) { zzz(t); addToBag(p.id, ''); } else location.hash = '#/p/' + p.id;
  } else if (t.dataset.tab) {
    $$('#home-tabs [data-tab]').forEach(b => b.classList.toggle('on', b === t));
    const k = t.dataset.tab, rail = $('#home-rail');
    rail.innerHTML = P.filter(p => k === 'all' || p.cat === k).map(card).join('');
    rail.scrollLeft = 0;
  } else if (t.dataset.rail) {
    const rail = $('#home-rail');
    rail.scrollBy({ left: +t.dataset.rail * rail.clientWidth * .8, behavior: 'smooth' });
  } else if (t.dataset.ftab) {
    const box = $('#ftabs'); box.innerHTML = fabricPanel(t.dataset.ftab);
    box.classList.remove('swapped'); void box.offsetWidth; box.classList.add('swapped');
    $(`[data-ftab="${t.dataset.ftab}"]`, box).focus();
  } else if (t.dataset.find) {
    $$('#find-opts button').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); });
    const a = $('#find-a'); a.innerHTML = finderCard(+t.dataset.find); a.style.setProperty('--t', FIND[+t.dataset.find].c);
    a.classList.remove('swap'); void a.offsetWidth; a.classList.add('swap');
  } else if (t.dataset.size) {
    size = t.dataset.size;
    $$('#sizes button').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); });
    $('#size-said').textContent = size; $('#hint').textContent = '';
  } else if (t.id === 'add') {
    const p = byId(t.dataset.id);
    if (!p.oneSize && !size) { $('#hint').textContent = 'Choose a size first.'; return; }
    zzz(t); addToBag(p.id, p.oneSize ? '' : size, !!$('#gift')?.checked, colourAt);
  } else if (t.dataset.qty) {
    const [i, d] = t.dataset.qty.split(':').map(Number);
    if (d === 0 || bag[i].qty + d < 1) bag.splice(i, 1); else bag[i].qty += d;
    saveBag();
  } else if (t.id === 'checkout') {
    toast('Checkout is not connected in this preview');
  } else if (t.id === 'menu-open') openDrawer('menu');
  else if (t.id === 'bag-open') openDrawer('bag');
  else closeDrawers();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawers(); });
$('#news').addEventListener('submit', e => {
  e.preventDefault();
  const ok = /^\S+@\S+\.\S+$/.test(e.target.email.value.trim());
  $('#news-note').textContent = ok ? 'Thank you. Sign-up is not connected in this preview, so nothing was sent.' : 'Enter an email address, like name@example.com.';
});
window.addEventListener('hashchange', () => { size = null; colourAt = 0; route(); });

/* stars, notice rotation, footer wordmark */
$('#sky').innerHTML = Array.from({ length: 70 }, (_, i) => `<i class="${i % 9 ? '' : 'big'}" style="left:${(i * 37.7) % 100}%;top:${(i * 61.3) % 100}%;animation-delay:${(i % 10) * .3}s"></i>`).join('');
$('#lights').setAttribute('aria-pressed', document.documentElement.classList.contains('night'));
$('#notice-track').innerHTML = [0, 1, 2, 3].map(() => NOTICES.map(n => `<span>${n}</span>`).join('')).join('');

drawBag();
route();
