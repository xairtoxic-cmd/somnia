/* Sends the Somnia bag to Shopify checkout. SOMNIA_VARIANTS is written by the theme: "handle|option1|option2" -> variant id. */
function somniaCheckout() {
  const V = window.SOMNIA_VARIANTS || {}, items = [], notes = []; let emb = 0;
  for (const l of bag) {
    const p = byId(l.id);
    const o1 = p.bed ? BED_FABRICS[l.colour || 0].name : (p.colours ? p.colours[l.colour || 0].name : p.colour);
    const key = h => [h, o1, p.oneSize ? '' : l.size].join('|');
    const id = V[key(l.id)] || V[key(l.id + '-' + String(o1).toLowerCase())];   // extra colours are their own Shopify listings
    if (!id) { toast('Sorry, ' + p.name + ' is not available to order right now'); return; }
    items.push(id + ':' + l.qty);
    if (l.ini) { emb += l.qty; notes.push([p.name, o1, l.size].filter(Boolean).join(', ') + ': ' + l.ini + (l.qty > 1 ? ' x' + l.qty : '')); }
  }
  if (!items.length) return;
  const q = [];
  if (emb) {   // the embroidery charge is its own product; the letters ride on the order as attributes
    const eid = V[EMB + '|Default Title|'];
    if (!eid) { toast('Sorry, embroidery is not available to order right now'); return; }
    items.push(eid + ':' + emb);
    notes.forEach((n, i) => q.push('attributes[' + encodeURIComponent('Embroidery ' + (i + 1)) + ']=' + encodeURIComponent(n)));
  }
  if (bagMath().bedOff) q.push('discount=WHOLEBED15');
  location.href = '/cart/' + items.join(',') + (q.length ? '?' + q.join('&') : '');
}

/* Outside the US, swap the site's dollar prices for the ones Shopify will charge. SOMNIA_LOCAL.prices: "handle|option1|option2" -> [price, compare-at]. */
function somniaLocalize(setThresholds) {
  const L = window.SOMNIA_LOCAL;
  if (!L || !L.prices || L.currency === 'USD') return;
  const at = k => L.prices[k], rates = [];
  for (const p of P) {
    const o1 = p.colours ? p.colours[0].name : p.colour, v = at([p.id, o1, p.oneSize ? '' : p.pair ? 'Hers ' + SIZES[0] + ' + His ' + SIZES[0] : (p.colours && p.colours[0].sizes || SIZES)[0]].join('|'));
    if (!v || !v[0]) continue;
    rates.push(v[0] / p.price);
    p.price = v[0];
    if (p.was) p.was = v[1] > v[0] ? v[1] : undefined;
  }
  for (const b of BED) {
    for (const z of BED_SIZES) { const v = at([b.id, BED_FABRICS[0].name, z].join('|')); if (v && v[0]) { rates.push(v[0] / b.prices[z]); b.prices[z] = v[0]; } }
    b.price = b.prices.Queen;
  }
  if (!rates.length) return;
  rates.sort((a, b) => a - b);
  const r = rates[Math.floor(rates.length / 2)], nice = n => n >= 1000 ? Math.ceil(n / 100) * 100 : n >= 100 ? Math.ceil(n / 5) * 5 : Math.ceil(n);
  setThresholds({ ship: nice(55 * r), gift: nice(450 * r), setOff: Math.floor(20 * r) });
}
