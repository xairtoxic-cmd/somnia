/* Somnia bedding: a bed seen from above that you dress yourself.
   Drag a design onto a piece (or tap a piece, then a design), drag the pillows and duvet around, and the price follows. */

const BED_DESIGNS = [
  { id: 'cream', name: 'Cream', hex: '#f1e6cf' },
  { id: 'blush', name: 'Blush', hex: '#f6cdd6' },
  { id: 'burgundy', name: 'Burgundy', hex: '#4f0617' },
  { id: 'dot', name: 'Ink Dot', hex: '#ece3d0' },
  { id: 'stripe', name: 'Blush Stripe', hex: '#f3d3d9' },
  { id: 'check', name: 'Forest Check', hex: '#4a4a3c' },
  { id: 'cloud', name: 'Cloud Check', hex: '#e9e7e2' },
  { id: 'leopard', name: 'Leopard', hex: '#c9a57f' },
];
const BED_SIZES = ['Twin', 'Queen', 'King'];
const bedColours = BED_DESIGNS.map(d => ({ name: d.name, hex: d.hex, img: 'b-' + d.id, gallery: [] }));
const BED = [
  { id: 'fitted-sheet', bed: 1, name: 'Fitted Sheet', price: 85, prices: { Twin: 70, Queen: 85, King: 100 }, colours: bedColours },
  { id: 'duvet-cover', bed: 1, name: 'Duvet Cover', price: 160, prices: { Twin: 130, Queen: 160, King: 190 }, colours: bedColours },
  { id: 'pillowcase', bed: 1, name: 'Pillowcase', price: 35, prices: { Twin: 35, Queen: 35, King: 40 }, colours: bedColours },
];
const BED_PIECES = [
  { key: 'sheet', label: 'Fitted sheet', product: 'fitted-sheet' },
  { key: 'duvet', label: 'Duvet cover', product: 'duvet-cover' },
  { key: 'p1', label: 'Left pillowcase', product: 'pillowcase' },
  { key: 'p2', label: 'Right pillowcase', product: 'pillowcase' },
];
const BED_HOME = { sheet: { x: 0, y: 0, r: 0 }, duvet: { x: 0, y: 0, r: 0 }, p1: { x: 182, y: 150, r: -7 }, p2: { x: 418, y: 142, r: 5 } };
const bedFresh = () => ({ size: 'Queen', sel: 'duvet', pieces: { sheet: { on: true, d: 0, ...BED_HOME.sheet }, duvet: { on: true, d: 3, ...BED_HOME.duvet }, p1: { on: true, d: 2, ...BED_HOME.p1 }, p2: { on: true, d: 3, ...BED_HOME.p2 } } });
let bedState = (() => { try { const s = JSON.parse(localStorage.getItem('somnia-bed')); if (s && s.pieces && BED_PIECES.every(p => s.pieces[p.key] && BED_DESIGNS[s.pieces[p.key].d])) return s; } catch {} return bedFresh(); })();
const bedSave = () => localStorage.setItem('somnia-bed', JSON.stringify(bedState));
const bedPrice = (key, size = bedState.size) => BED.find(b => b.id === BED_PIECES.find(p => p.key === key).product).prices[size];
const bedTotal = () => BED_PIECES.reduce((s, p) => s + (bedState.pieces[p.key].on ? bedPrice(p.key) : 0), 0);

/* the fabric patterns, drawn once and reused by the bed and the swatches */
function bedDefs() {
  return `<defs>
    <pattern id="bp-cream" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#f1e6cf"/></pattern>
    <pattern id="bp-blush" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#f6cdd6"/></pattern>
    <pattern id="bp-burgundy" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#4f0617"/></pattern>
    <pattern id="bp-dot" width="120" height="110" patternUnits="userSpaceOnUse"><rect width="120" height="110" fill="#ece3d0"/>
      <ellipse cx="28" cy="26" rx="17" ry="16" fill="#17161a"/><ellipse cx="88" cy="82" rx="16" ry="17" fill="#17161a"/><ellipse cx="94" cy="20" rx="9" ry="9" fill="#17161a"/><ellipse cx="30" cy="84" rx="10" ry="9" fill="#17161a"/></pattern>
    <pattern id="bp-stripe" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#fbf1ef"/><rect width="22" height="44" fill="#f0c3cd"/></pattern>
    <pattern id="bp-check" width="64" height="64" patternUnits="userSpaceOnUse"><rect width="64" height="64" fill="#4a4a3c"/>
      <rect x="0" y="26" width="64" height="12" fill="#3a3a2e"/><rect x="26" y="0" width="12" height="64" fill="#3a3a2e"/>
      <path d="M0 8h64M0 56h64M8 0v64M56 0v64" stroke="#d9cfb8" stroke-width="1.5" opacity=".7"/><path d="M0 32h64M32 0v64" stroke="#a3573f" stroke-width="1.5" opacity=".8"/></pattern>
    <pattern id="bp-cloud" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="#f1efea"/>
      <rect x="0" y="22" width="56" height="12" fill="#dcd9d2"/><rect x="22" y="0" width="12" height="56" fill="#dcd9d2" opacity=".8"/><path d="M0 6h56M6 0v56" stroke="#b9b5ad" stroke-width="1.2"/></pattern>
    <pattern id="bp-leopard" width="110" height="100" patternUnits="userSpaceOnUse"><rect width="110" height="100" fill="#d2ae84"/>
      <g fill="#8a5a2c"><ellipse cx="24" cy="22" rx="9" ry="7"/><ellipse cx="78" cy="30" rx="8" ry="9"/><ellipse cx="46" cy="66" rx="10" ry="8"/><ellipse cx="94" cy="80" rx="7" ry="8"/><ellipse cx="12" cy="74" rx="6" ry="7"/></g>
      <g fill="none" stroke="#2a1a10" stroke-width="5" stroke-linecap="round"><path d="M13 20c1-9 10-12 18-8M33 27c-3 6-11 7-16 3"/><path d="M68 28c0-9 8-14 16-10M88 34c-2 7-10 9-16 5"/><path d="M35 63c1-9 12-12 19-7M57 71c-4 6-13 7-19 2"/><path d="M86 78c1-7 8-10 14-6M100 86c-3 5-10 5-14 1"/><path d="M5 72c1-6 7-8 12-5"/></g></pattern>
    <radialGradient id="bg-puff" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></radialGradient>
    <linearGradient id="bg-lay" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>
    <filter id="bf-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="bf-drop" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#000" flood-opacity=".22"/></filter>
  </defs>`;
}
const BED_DUVET = 'M66 268C150 236 286 280 414 250S548 262 541 312C562 430 534 566 550 704C470 738 382 716 300 740S132 730 58 716C42 586 72 452 50 338C48 300 52 278 66 268Z';
function bedPiecesSVG() {
  const s = bedState.pieces, fill = k => `url(#bp-${BED_DESIGNS[s[k].d].id})`, sel = k => bedState.sel === k ? ' sel' : '';
  const pillow = k => !s[k].on ? '' : `<g class="bed-piece${sel(k)}" data-piece="${k}" transform="translate(${s[k].x} ${s[k].y}) rotate(${s[k].r})" filter="url(#bf-drop)">
      <rect class="shape" x="-112" y="-72" width="224" height="144" rx="30" fill="${fill(k)}"/>
      <rect x="-112" y="-72" width="224" height="144" rx="30" fill="url(#bg-puff)" pointer-events="none"/>
      <path d="M-80 -40C-40 -52 30 -46 84 -34M-86 30C-30 44 40 40 90 22" fill="none" stroke="#000" stroke-opacity=".07" stroke-width="5" stroke-linecap="round" pointer-events="none"/></g>`;
  const duvet = !s.duvet.on ? '' : `<g class="bed-piece${sel('duvet')}" data-piece="duvet" transform="translate(${s.duvet.x} ${s.duvet.y}) rotate(${s.duvet.r} 300 500)" filter="url(#bf-drop)">
      <path class="shape" d="${BED_DUVET}" fill="${fill('duvet')}"/>
      <path d="${BED_DUVET}" fill="url(#bg-lay)" pointer-events="none"/>
      <g fill="none" stroke-linecap="round" filter="url(#bf-soft)" pointer-events="none">
        <path d="M120 300C200 380 150 470 230 560S210 690 190 720" stroke="#000" stroke-opacity=".16" stroke-width="16"/>
        <path d="M430 290C380 380 470 440 410 540S440 660 470 710" stroke="#000" stroke-opacity=".14" stroke-width="18"/>
        <path d="M250 300C300 360 280 440 330 500" stroke="#fff" stroke-opacity=".3" stroke-width="20"/>
        <path d="M90 520C180 500 260 560 340 640" stroke="#fff" stroke-opacity=".22" stroke-width="16"/>
        <path d="M70 280C200 262 380 292 536 268" stroke="#000" stroke-opacity=".18" stroke-width="10"/></g></g>`;
  return `<ellipse cx="300" cy="752" rx="262" ry="20" fill="#000" opacity=".1" filter="url(#bf-soft)"/>
    <g class="bed-piece${sel('sheet')}" data-piece="sheet" data-fixed>
      <rect class="shape" x="56" y="40" width="488" height="700" rx="30" fill="${s.sheet.on ? fill('sheet') : '#fbfaf8'}" stroke="rgba(0,0,0,.12)"/>
      <rect x="56" y="40" width="488" height="700" rx="30" fill="url(#bg-lay)" pointer-events="none"/></g>
    ${(bedState.order || ['p1', 'p2', 'duvet']).map(k => k === 'duvet' ? duvet : pillow(k)).join('')}`;
}
const bedSwatch = (d, i) => `<svg viewBox="0 0 150 150" aria-hidden="true"><rect width="150" height="150" fill="url(#bp-${d.id})"/></svg>`;
function bedPanelHTML() {
  const s = bedState;
  return `<div class="bed-rows">${BED_PIECES.map(p => { const q = s.pieces[p.key], d = BED_DESIGNS[q.d]; return `<div class="bed-row ${s.sel === p.key ? 'sel' : ''} ${q.on ? '' : 'off'}">
      <button class="bed-pick" data-bedsel="${p.key}" aria-pressed="${s.sel === p.key}"><i>${bedSwatch(d)}</i><span><b>${p.label}</b><small>${q.on ? d.name : 'Not included'}</small></span></button>
      <span class="bed-cost">${q.on ? money(bedPrice(p.key)) : '—'}</span>
      <button class="bed-toggle" data-bedtoggle="${p.key}" aria-label="${q.on ? 'Remove' : 'Add'} ${p.label.toLowerCase()}">${q.on ? 'Remove' : 'Add'}</button></div>`; }).join('')}</div>
    <div class="sum"><span>Your bed · ${s.size}</span><span>${money(bedTotal())}</span></div>
    <button class="btn wide" data-bedadd ${bedTotal() ? '' : 'disabled'}>Add bedding to bag · ${money(bedTotal())}</button>`;
}
function beddingView() {
  const s = bedState;
  return `<section class="page-head"><h1>Make your bed</h1><p>Dress the bed your way. Drag a design onto any piece, move the pillows and the duvet where you like them, and watch the price follow. Whatever you move last sits on top.</p></section>
    <section class="bedding" id="bedding">
      <div class="bed-stage"><svg id="bed-svg" viewBox="0 0 600 790" role="img" aria-label="A bed seen from above that you can dress">${bedDefs()}<g id="bed-pieces">${bedPiecesSVG()}</g></svg>
        <div class="bed-tools"><button data-bedruffle>Ruffle it</button><button data-bedmake>Make the bed</button><button data-bedreset>Start again</button></div></div>
      <div class="bed-panel">
        <div class="label">Bed size</div>
        <div class="chips" id="bed-sizes">${BED_SIZES.map(z => `<button class="${z === s.size ? 'on' : ''}" data-bedsize="${z}" aria-pressed="${z === s.size}">${z}</button>`).join('')}</div>
        <div class="label">Design <span>Drag one onto the bed, or tap a piece first</span></div>
        <div class="bed-designs">${BED_DESIGNS.map((d, i) => `<button data-design="${i}" title="${d.name}" aria-label="${d.name}">${bedSwatch(d)}<small>${d.name}</small></button>`).join('')}</div>
        <div class="label">Your pieces</div>
        <div id="bed-panel">${bedPanelHTML()}</div>
        <p class="trust">Bedding is a preview: designs and prices are placeholders.</p>
      </div>
    </section>`;
}
function bedDraw() {
  const g = document.getElementById('bed-pieces'); if (!g) return;
  g.innerHTML = bedPiecesSVG();
  document.getElementById('bed-panel').innerHTML = bedPanelHTML();
  document.querySelectorAll('#bed-sizes button').forEach(b => { const on = b.dataset.bedsize === bedState.size; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  bedSave();
}
function setupBedding() {
  const root = document.getElementById('bedding'); if (!root) return;
  const svg = document.getElementById('bed-svg');
  const at = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  let drag = null;
  root.addEventListener('pointerdown', e => {
    const sw = e.target.closest('[data-design]'), piece = e.target.closest('[data-piece]');
    if (sw) drag = { kind: 'design', d: +sw.dataset.design, x0: e.clientX, y0: e.clientY, moved: false, el: sw };
    else if (piece) {
      const k = piece.dataset.piece, q = bedState.pieces[k], p = at(e);
      drag = { kind: 'piece', k, fixed: 'fixed' in piece.dataset, sx: p.x - q.x, sy: p.y - q.y, x0: e.clientX, y0: e.clientY, moved: false };
    } else return;
    root.setPointerCapture(e.pointerId); e.preventDefault();
  });
  root.addEventListener('pointermove', e => {
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 5) return;
    drag.moved = true;
    if (drag.kind === 'piece') {
      if (drag.fixed) return;
      const q = bedState.pieces[drag.k], p = at(e), lim = drag.k === 'duvet' ? [-160, 160, -240, 120] : [90, 510, 90, 700];
      q.x = Math.round(Math.max(lim[0], Math.min(lim[1], p.x - drag.sx)));
      q.y = Math.round(Math.max(lim[2], Math.min(lim[3], p.y - drag.sy)));
      const el = svg.querySelector(`[data-piece="${drag.k}"]`);
      el.setAttribute('transform', drag.k === 'duvet' ? `translate(${q.x} ${q.y}) rotate(${q.r} 300 500)` : `translate(${q.x} ${q.y}) rotate(${q.r})`);
      el.classList.add('held');
    } else {
      if (!drag.ghost) { drag.ghost = drag.el.querySelector('svg').cloneNode(true); drag.ghost.classList.add('bed-ghost'); document.body.append(drag.ghost); }
      drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px';
      const over = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-piece]');
      svg.querySelectorAll('.over').forEach(n => n.classList.remove('over')); over?.classList.add('over');
    }
  });
  const end = e => {
    if (!drag) return;
    const d = drag; drag = null; d.ghost?.remove();
    if (d.kind === 'piece') { bedState.sel = d.k; if (d.moved && !d.fixed) bedState.order = [...(bedState.order || ['p1', 'p2', 'duvet']).filter(x => x !== d.k), d.k]; }
    else {
      const over = d.moved ? document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-piece]')?.dataset.piece : bedState.sel;
      if (over) { bedState.pieces[over].d = d.d; bedState.pieces[over].on = true; bedState.sel = over; }
    }
    bedDraw();
  };
  root.addEventListener('pointerup', end);
  root.addEventListener('pointercancel', end);
  root.addEventListener('click', e => {
    const t = e.target.closest('[data-bedsel],[data-bedtoggle],[data-bedsize],[data-bedruffle],[data-bedmake],[data-bedreset],[data-bedadd]');
    if (!t) return;
    const s = bedState, rnd = n => Math.round((Math.random() * 2 - 1) * n);
    if (t.dataset.bedsel) s.sel = t.dataset.bedsel;
    else if (t.dataset.bedtoggle) { const q = s.pieces[t.dataset.bedtoggle]; q.on = !q.on; }
    else if (t.dataset.bedsize) s.size = t.dataset.bedsize;
    else if ('bedruffle' in t.dataset) { for (const k of ['p1', 'p2']) Object.assign(s.pieces[k], { x: BED_HOME[k].x + rnd(70), y: BED_HOME[k].y + rnd(60) + 30, r: rnd(28) }); Object.assign(s.pieces.duvet, { x: rnd(50), y: rnd(60), r: rnd(7) }); }
    else if ('bedmake' in t.dataset) { s.order = ['p1', 'p2', 'duvet']; for (const k of ['p1', 'p2']) Object.assign(s.pieces[k], BED_HOME[k], { r: 0, y: 128 }); Object.assign(s.pieces.duvet, BED_HOME.duvet); }
    else if ('bedreset' in t.dataset) bedState = bedFresh();
    else if ('bedadd' in t.dataset) {
      BED_PIECES.filter(p => s.pieces[p.key].on).forEach(p => { const l = bag.find(b => b.id === p.product && b.size === s.size && (b.colour || 0) === s.pieces[p.key].d); l ? l.qty++ : bag.push({ id: p.product, size: s.size, qty: 1, colour: s.pieces[p.key].d }); });
      saveBag(); openDrawer('bag'); return;
    }
    bedDraw();
  });
}
