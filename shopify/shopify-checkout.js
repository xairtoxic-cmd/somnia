/* Sends the Somnia bag to Shopify checkout. SOMNIA_VARIANTS is written by the theme: "handle|option1|option2" -> variant id. */
function somniaCheckout() {
  const V = window.SOMNIA_VARIANTS || {}, items = [];
  for (const l of bag) {
    const p = byId(l.id);
    const o1 = p.bed ? BED_FABRICS[l.colour || 0].name : (p.colours ? p.colours[l.colour || 0].name : p.colour);
    const id = V[[l.id, o1, p.oneSize ? '' : l.size].join('|')];
    if (!id) { toast('Sorry, ' + p.name + ' is not available to order right now'); return; }
    items.push(id + ':' + l.qty);
  }
  if (!items.length) return;
  location.href = '/cart/' + items.join(',') + (bagMath().bedOff ? '?discount=WHOLEBED15' : '');
}
