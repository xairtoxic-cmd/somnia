/* Somnia bedding: one photographed bed, recoloured live.
   The photo is split into a neutral shading layer and a mask per piece, so any of the eight linens can go on the
   sheet, the duvet and each pillow: 8 x 8 x 8 x 8 = 4,096 beds. Drag a linen onto a piece, or tap a piece then a linen. */

const BED_FABRICS = [
  { id: 'sage', name: 'Sage', hex: '#aeab94' },
  { id: 'flax', name: 'Flax', hex: '#d4c4b4' },
  { id: 'ivory', name: 'Ivory', hex: '#ece3d8' },
  { id: 'mist', name: 'Mist Blue', hex: '#b7c2ce' },
  { id: 'dot', name: 'Ink Dot', hex: '#ece1d4', layer: 'dots' },
  { id: 'charcoal', name: 'Charcoal', hex: '#595554' },
  { id: 'cocoa', name: 'Cocoa', hex: '#502f1f' },
  { id: 'rose', name: 'Rose', hex: '#e9bab1' },
  { id: 'leopard', name: 'Leopard', hex: '#d8b78d', layer: 'leopard' },
];
const BED_SIZES = ['Twin', 'Queen', 'King'];
const bedColours = BED_FABRICS.map(d => ({ name: d.name, hex: d.hex, img: 'b-' + d.id, gallery: [] }));
const BED = [
  { id: 'fitted-sheet', bed: 1, name: 'Linen Fitted Sheet', price: 140, prices: { Twin: 120, Queen: 140, King: 165 }, colours: bedColours },
  { id: 'duvet-cover', bed: 1, name: 'Linen Duvet Cover', price: 290, prices: { Twin: 240, Queen: 290, King: 330 }, colours: bedColours },
  { id: 'pillowcase', bed: 1, name: 'Linen Pillowcase', price: 48, prices: { Twin: 48, Queen: 48, King: 55 }, colours: bedColours },
];
const BED_PIECES = [
  { key: 'duvet', label: 'Duvet cover', product: 'duvet-cover', dot: [112, 30] },
  { key: 'p1', label: 'Left pillowcase', product: 'pillowcase', dot: [50, 12] },
  { key: 'p2', label: 'Right pillowcase', product: 'pillowcase', dot: [50, 12] },
  { key: 'sheet', label: 'Fitted sheet', product: 'fitted-sheet', dot: [50, 12] },
];
const BED_W = 1200, BED_H = 1607;
const bedFresh = () => ({ size: 'Queen', sel: 'duvet', f: { duvet: 4, p1: 4, p2: 2, sheet: 2 }, on: { duvet: true, p1: true, p2: true, sheet: true } });
let bedState = (() => { try { const s = JSON.parse(localStorage.getItem('somnia-bed2')); if (s && s.f && BED_PIECES.every(p => BED_FABRICS[s.f[p.key]])) return s; } catch {} return bedFresh(); })();
const bedSave = () => localStorage.setItem('somnia-bed2', JSON.stringify(bedState));
const bedPrice = (key, size = bedState.size) => BED.find(b => b.id === BED_PIECES.find(p => p.key === key).product).prices[size];
const BED_SAVE = 0.15;   // take the whole bed (duvet cover, fitted sheet, two pillowcases) and it costs 15% less
const bedSum = () => BED_PIECES.reduce((s, p) => s + (bedState.on[p.key] ? bedPrice(p.key) : 0), 0);
const bedFull = () => BED_PIECES.every(p => bedState.on[p.key]);
const bedCut = () => bedFull() ? Math.round(bedSum() * BED_SAVE) : 0;
const bedTotal = () => bedSum() - bedCut();
function bedSaving(lines) {   // the same saving, worked out from what is in the bag
  let off = 0;
  for (const z of BED_SIZES) { const q = id => lines.filter(l => l.id === id && l.size === z).reduce((n, l) => n + l.qty, 0), pr = id => BED.find(b => b.id === id).prices[z];
    off += Math.min(q('duvet-cover'), q('fitted-sheet'), Math.floor(q('pillowcase') / 2)) * Math.round((pr('duvet-cover') + pr('fitted-sheet') + 2 * pr('pillowcase')) * BED_SAVE); }
  return off;
}
const bedChip = d => `<i class="bed-chip${d.layer ? ' ' + d.layer : ''}" style="--c:${d.hex}"></i>`;

function bedPanelHTML() {
  const s = bedState;
  return `<div class="bed-rows">${BED_PIECES.map(p => { const on = s.on[p.key], d = BED_FABRICS[s.f[p.key]]; return `<div class="bed-row ${s.sel === p.key ? 'sel' : ''} ${on ? '' : 'off'}">
      <button class="bed-pick" data-bedsel="${p.key}" aria-pressed="${s.sel === p.key}">${bedChip(d)}<span><b>${p.label}</b><small>${on ? d.name : 'Not included'}</small></span></button>
      <span class="bed-cost">${on ? money(bedPrice(p.key)) : '—'}</span>
      <button class="bed-toggle" data-bedtoggle="${p.key}" aria-label="${on ? 'Remove' : 'Add'} ${p.label.toLowerCase()}">${on ? 'Remove' : 'Add'}</button></div>`; }).join('')}</div>
    ${bedFull() ? `<div class="bed-deal on"><span>Whole bed, 15% off</span><span>−${money(bedCut())}</span></div>` : `<div class="bed-deal"><span>Take all four pieces and the bed is 15% off</span></div>`}
    <div class="sum"><span>Your bed · ${s.size}</span><span>${bedCut() ? `<s>${money(bedSum())}</s> ` : ''}${money(bedTotal())}</span></div>
    <button class="btn wide" data-bedadd ${bedTotal() ? '' : 'disabled'}>Add bedding to bag · ${money(bedTotal())}</button>`;
}
function bedBuilderHTML() {
  const s = bedState;
  return `<div class="bedding" id="bedding">
      <div class="bed-stage"><canvas id="bed-canvas" width="${BED_W}" height="${BED_H}" role="img" aria-label="A bed seen from above, dressed in the linens you choose"></canvas>
        <p class="bed-said" id="bed-said"></p>
        <div class="bed-tools"><button data-bedlucky>Surprise me</button><button data-bedmatch>Match everything</button><button data-bedreset>Start again</button></div></div>
      <div class="bed-panel">
        <div class="label">Bed size</div>
        <div class="chips" id="bed-sizes">${BED_SIZES.map(z => `<button class="${z === s.size ? 'on' : ''}" data-bedsize="${z}" aria-pressed="${z === s.size}">${z}</button>`).join('')}</div>
        <div class="label" id="bed-linen-label">Linen <span id="bed-linen-for">for the ${BED_PIECES.find(p => p.key === s.sel).label.toLowerCase()}</span></div>
        <div class="bed-designs">${BED_FABRICS.map((d, i) => `<button class="${s.f[s.sel] === i && s.on[s.sel] ? 'on' : ''}" data-design="${i}" title="${d.name}" aria-label="${d.name}">${bedChip(d)}<small>${d.name}</small></button>`).join('')}</div>
        <div class="label">Your pieces</div>
        <div id="bed-panel">${bedPanelHTML()}</div>
        <p class="trust">Pillowcases from ${money(BED[2].prices.Twin)} each. Nine linens on four pieces: 6,561 ways to make it.</p>
      </div>
    </div>`;
}
function beddingView() {
  return `<section class="page-head"><h1>Make your bed</h1><p>Nine washed linens, four pieces, every combination. Tap the duvet, a pillow or the sheet, then pick its linen.</p></section>
    <section class="bedwrap">${bedBuilderHTML()}</section>`;
}

/* ---------- the picture ---------- */
let bedArt = null;   // promise of { base, masks: {key: img}, hit: {key: alpha at low res}, hw, hh }
function bedLoad() {
  if (bedArt) return bedArt;
  const load = src => new Promise((ok, no) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = no; i.src = src; });
  return bedArt = Promise.all([load(AB + 'bed-base.webp?v=5'), load(AB + 'bed-dots.png?v=5'), load(AB + 'bed-leopard.webp?v=5'), ...BED_PIECES.map(p => load(`${AB}bed-mask-${p.key}.png?v=5`))]).then(([base, dots, leopard, ...ms]) => {
    const hw = 300, hh = Math.round(300 * BED_H / BED_W), c = Object.assign(document.createElement('canvas'), { width: hw, height: hh }), x = c.getContext('2d', { willReadFrequently: true });
    const masks = {}, hit = {};
    BED_PIECES.forEach((p, i) => { masks[p.key] = ms[i]; x.clearRect(0, 0, hw, hh); x.drawImage(ms[i], 0, 0, hw, hh); const d = x.getImageData(0, 0, hw, hh).data, a = new Uint8Array(hw * hh); for (let n = 0; n < a.length; n++) a[n] = d[n * 4 + 3]; hit[p.key] = a; });
    const all = Object.assign(document.createElement('canvas'), { width: BED_W, height: BED_H }), ax = all.getContext('2d');
    ms.forEach(m => ax.drawImage(m, 0, 0, BED_W, BED_H));   // every piece together: used to cut the bed out of its white background
    const rings = {};
    BED_PIECES.forEach((p, i) => { const r = Object.assign(document.createElement('canvas'), { width: BED_W, height: BED_H }), x = r.getContext('2d');
      for (let n = 0; n < 12; n++) x.drawImage(ms[i], Math.cos(n * Math.PI / 6) * 5, Math.sin(n * Math.PI / 6) * 5, BED_W, BED_H);
      x.globalCompositeOperation = 'destination-out'; x.drawImage(ms[i], 0, 0, BED_W, BED_H);
      x.globalCompositeOperation = 'source-in'; x.fillStyle = '#b3475f'; x.fillRect(0, 0, BED_W, BED_H); rings[p.key] = r; });
    return { base, layers: { dots, leopard }, all, rings, masks, hit, hw, hh };
  });
}
let bedTint, bedOff;
function bedPaint(art, preview) {
  const cv = document.getElementById('bed-canvas'); if (!cv) return;
  bedTint ||= Object.assign(document.createElement('canvas'), { width: BED_W, height: BED_H });
  bedOff ||= Object.assign(document.createElement('canvas'), { width: BED_W, height: BED_H });
  const t = bedTint.getContext('2d'), o = bedOff.getContext('2d'), c = cv.getContext('2d');
  t.globalCompositeOperation = 'source-over'; t.fillStyle = '#fff'; t.fillRect(0, 0, BED_W, BED_H);
  for (const p of BED_PIECES) {
    const f = preview && preview.key === p.key ? preview.f : bedState.on[p.key] ? bedState.f[p.key] : -1;
    if (f < 0) continue;                                   // a piece you removed stays plain, undyed linen
    o.globalCompositeOperation = 'source-over'; o.fillStyle = BED_FABRICS[f].hex; o.fillRect(0, 0, BED_W, BED_H);
    if (BED_FABRICS[f].layer) o.drawImage(art.layers[BED_FABRICS[f].layer], 0, 0, BED_W, BED_H);   // the dots were bent along the folds when the layers were made
    o.globalCompositeOperation = 'destination-in'; o.drawImage(art.masks[p.key], 0, 0, BED_W, BED_H);
    t.drawImage(bedOff, 0, 0);
  }
  c.globalCompositeOperation = 'source-over'; c.drawImage(art.base, 0, 0, BED_W, BED_H);
  c.globalCompositeOperation = 'multiply'; c.drawImage(bedTint, 0, 0);
  c.globalCompositeOperation = 'destination-in'; c.drawImage(art.all, 0, 0);   // nothing but the bed, so it sits on a light or dark page alike
  c.globalCompositeOperation = 'source-over';
  c.drawImage(art.rings[bedState.sel], 0, 0);
}
function bedDraw() {
  const panel = document.getElementById('bed-panel'); if (!panel) return;
  panel.innerHTML = bedPanelHTML();
  const st = bedState, lab = document.querySelector('#bed-linen-for'); if (lab) lab.textContent = 'for the ' + BED_PIECES.find(p => p.key === st.sel).label.toLowerCase();
  document.querySelectorAll('.bed-designs button').forEach(b => b.classList.toggle('on', st.on[st.sel] && st.f[st.sel] === +b.dataset.design));
  document.querySelectorAll('#bed-sizes button').forEach(b => { const on = b.dataset.bedsize === bedState.size; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  const sp = BED_PIECES.find(p => p.key === bedState.sel);
  document.getElementById('bed-said').innerHTML = `<b>${sp.label}</b> · ${bedState.on[sp.key] ? BED_FABRICS[bedState.f[sp.key]].name : 'not included'}`;
  bedSave();
  bedLoad().then(art => bedPaint(art));
}
function setupBedding() {
  const root = document.getElementById('bedding'); if (!root) return;
  const cv = document.getElementById('bed-canvas');
  // phones: the linens sit right under the bed and the two stay on screen together, so nobody scrolls between them
  if (matchMedia('(max-width: 1000px)').matches) {
    const stage = root.querySelector('.bed-stage'), panel = root.querySelector('.bed-panel'), tools = root.querySelector('.bed-tools');
    stage.append(document.getElementById('bed-linen-label'), root.querySelector('.bed-designs'));
    panel.append(tools);
    root.classList.add('compact');
  }
  let art = null;
  bedLoad().then(a => { art = a; bedDraw(); });
  const pieceAt = e => {
    if (!art) return null;
    const r = cv.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * art.hw), y = Math.floor((e.clientY - r.top) / r.height * art.hh);
    if (x < 0 || y < 0 || x >= art.hw || y >= art.hh) return null;
    return BED_PIECES.find(p => art.hit[p.key][y * art.hw + x] > 90)?.key || null;
  };
  cv.addEventListener('pointermove', e => { cv.style.cursor = pieceAt(e) ? 'pointer' : ''; });
  cv.addEventListener('click', e => { const k = pieceAt(e); if (k) { bedState.sel = k; bedDraw(); } });
  root.addEventListener('click', e => {
    const t = e.target.closest('[data-design],[data-bedsel],[data-bedtoggle],[data-bedsize],[data-bedlucky],[data-bedmatch],[data-bedreset],[data-bedadd]');
    if (!t) return;
    const s = bedState;
    if (t.dataset.design) { s.f[s.sel] = +t.dataset.design; s.on[s.sel] = true; }
    else if (t.dataset.bedsel) s.sel = t.dataset.bedsel;
    else if (t.dataset.bedtoggle) s.on[t.dataset.bedtoggle] = !s.on[t.dataset.bedtoggle];
    else if (t.dataset.bedsize) s.size = t.dataset.bedsize;
    else if ('bedlucky' in t.dataset) BED_PIECES.forEach(p => { s.f[p.key] = Math.floor(Math.random() * BED_FABRICS.length); s.on[p.key] = true; });
    else if ('bedmatch' in t.dataset) BED_PIECES.forEach(p => { s.f[p.key] = s.f[s.sel]; s.on[p.key] = true; });
    else if ('bedreset' in t.dataset) bedState = bedFresh();
    else if ('bedadd' in t.dataset) {
      BED_PIECES.filter(p => s.on[p.key]).forEach(p => { const l = bag.find(b => b.id === p.product && b.size === s.size && (b.colour || 0) === s.f[p.key]); l ? l.qty++ : bag.push({ id: p.product, size: s.size, qty: 1, colour: s.f[p.key] }); });
      saveBag(); openDrawer('bag'); return;
    }
    bedDraw();
  });
}
