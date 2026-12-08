/* Somnia help pages: returns, shipping, FAQ, terms, privacy.
   The rules follow the same structure and terms as Dore & Rose's published policies (30-day returns, 100 days on silk
   eye masks, 14-day exchange and claim windows, 12-hour change window), written in Somnia's own words for a California company.
   SUPPORT is the address customers write to. Leave it empty until there is a real one. */

const SUPPORT = 'hello@somniawear.com';
/* WhatsApp support number, digits only with the country code (e.g. '14155550123'). Empty = the chat hands over by email. */
const WHATSAPP = '';
const reach = () => SUPPORT ? `<a class="link" href="mailto:${SUPPORT}">${SUPPORT}</a>` : 'our support team (address coming soon)';

const POLICIES = {
  track: {
    title: 'Track your order',
    intro: 'Enter your tracking number to see where your parcel is right now.',
    extra: `<section class="sec tight trackbox"><div class="narrow">
      <form id="track-form" class="track-form"><label for="track-no">Tracking number</label>
        <div class="track-row"><input id="track-no" autocomplete="off" spellcheck="false" placeholder="From your shipping email" required><button class="btn">Track</button></div>
        <p class="fine" id="track-hint">Your tracking number is in the shipping email we send when your order leaves us.</p></form>
      <p class="fine">No tracking number yet? <a class="link" href="https://somniawear.com/account">Sign in with your email</a> to see every order and its status, or <a class="link" href="#" data-openchat>ask in the chat</a>.</p></div></section>`,
    sections: [
      ['Where to find your tracking number', ['When your order ships we email you the tracking number and a link to the carrier.', 'Paste the number in the box above and live tracking opens in a new tab.', 'Your order confirmation email also has a View your order button that shows the status.']],
      ['Without a tracking number', ['Sign in with the email address you ordered with. We email you a six-digit code, so there is no password to remember.', 'You will see every order you have placed, its status and its tracking link.']],
      ['When to expect it', ['Orders ship within 10 business days, then take another 7 to 14 business days to arrive.', 'Tracking can take a day or two to show movement after you get the shipping email.', 'International parcels can pause at customs. That time is outside our control.']],
      ['Something looks wrong?', [`If tracking has not moved for 7 days, or shows delivered and you cannot find the parcel, write to ${reach()} with your order number.`]],
    ],
  },
  returns: {
    title: 'Returns & refunds',
    intro: 'If something is not right, you have 30 days from delivery to send it back. Silk eye masks get 100 days.',
    sections: [
      ['How long you have', ['<b>30 days</b> from the day your order is delivered, for pajamas.', '<b>100 days</b> from delivery for silk eye masks.', 'Pieces with embroidered initials are made for one person and are <b>final sale</b>. They cannot be returned or exchanged, unless they arrive damaged, faulty or wrong.']],
      ['What we can take back', ['Items must be unused, unwashed and complete, in their original condition and packaging.', 'We may decline items that show wear, damage or missing parts.', 'Gift sets are returned as a whole. We cannot take back one piece of a set bought at a set price.', 'A free gift goes back with the order it came with.']],
      ['How to start a return', [`Write to ${reach()} with your order number and the reason, before you send anything.`, 'We reply with a return label and instructions. Parcels sent back without a request cannot be accepted.', 'Once your parcel arrives we inspect it within 5 to 7 days and email you the outcome.']],
      ['Refunds', ['Approved refunds go back to your original payment method.', 'Your bank or card provider may take a few more days to show it.', 'Original shipping fees are not refunded.']],
      ['Return shipping', ['Return shipping is paid by the customer.', 'If we sent the wrong item, or it arrived damaged or faulty, we cover the return.', 'A return we have to decline is sent back to you at your cost.']],
      ['Exchanges', ['Ask for an exchange within 14 days of delivery.', 'We do not swap item for item. After we inspect the return, we email you store credit to place a new order in the size or colour you want.']],
      ['Damaged, faulty or wrong items', [`Tell us within 14 days of delivery at ${reach()}, with your order number and photos.`, 'We will replace the item or refund it, and the return is on us.']],
      ['Changing or cancelling an order', ['Ask within 12 hours of placing the order.', 'Once an order is being packed or has shipped, it can no longer be changed or cancelled. You can return it when it arrives.', 'An address can be changed only before the order ships.']],
    ],
  },
  shipping: {
    title: 'Shipping',
    intro: 'We ship worldwide. Your order ships within 10 business days, then takes another 7 to 14 business days to arrive. Orders over $55 USD (about CA$80) ship free, worldwide. Outside the United States, your country may charge duties and taxes, which are yours to pay.',
    sections: [
      ['When your order ships', ['We ship your order within 10 business days of the day you place it. Weekends and holidays are not business days.', 'You get an email with tracking as soon as it ships.']],
      ['Delivery times', ['Once shipped, delivery takes another 7 to 14 business days.', 'In total, allow 17 to 24 business days from order to delivery.', 'These are estimates, not guarantees.']],
      ['Cost', ['Standard shipping is complimentary on orders over $55 USD (about CA$80), in the United States and internationally.', 'Under that, the rate for your address is shown at checkout in your currency before you pay.']],
      ['Duties and taxes', ['We ship to every country our carriers deliver to.', 'Your country may charge import duties, taxes or customs fees on your order. Where they apply, they are collected by your country\'s customs office or by the carrier, either at checkout or on delivery.', 'These charges are set by your country, not by Somnia. They are not included in our prices or shipping rates unless checkout shows them, they are paid by the customer, and they are not our responsibility.', 'We cannot mark an order as a gift or declare a lower value. If a parcel is refused because of duties, the shipping cost and any return charges are taken off the refund.', 'Customs checks can add time that we do not control.']],
      ['Missing, late or damaged parcels', [`If your order has not arrived, or arrived damaged or incomplete, write to ${reach()} within 14 days of the delivery date with your order number and photos.`, 'Damage to the outer packaging alone is not a claim if the item inside is fine.', 'If tracking shows "delivered" and you cannot find the parcel, check with the carrier first, then with us.']],
      ['Addresses', ['Please check your address before you order. We can change it only before the order ships.']],
    ],
  },
  terms: {
    title: 'Terms of service',
    intro: 'The short version of what you agree to when you use this site and order from Somnia.',
    sections: [
      ['Who we are', ['Somnia is a sleepwear company based in California. These terms are governed by the laws of the State of California.']],
      ['Ordering', ['You must be of legal age where you live to place an order.', 'We may refuse, limit or cancel an order, including where a price or product detail was shown in error. If we cancel after you have paid, you are refunded in full.']],
      ['Prices and products', ['Prices can change without notice. The price you pay is the one shown at checkout.', 'We try to show colours and details accurately, but screens differ and small variations are normal.', 'Sale prices and offers apply while they are shown on the site and cannot be applied to past orders.']],
      ['Returns', ['Returns and refunds follow our <a class="link" href="#/returns">Returns & refunds</a> policy.']],
      ['Liability', ['Products and this site are provided as they are. To the extent the law allows, Somnia is not liable for indirect or incidental losses arising from use of the site or products.', 'Links to other sites are provided for convenience. We are not responsible for their content.']],
      ['Changes', ['We may update these terms. The version on this page is the current one.']],
    ],
  },
  privacy: {
    title: 'Privacy',
    intro: 'What we collect, why, and the choices you have.',
    sections: [
      ['What we collect', ['Browsing the site as a guest does not require any personal details.', 'When you order, we collect what is needed to fulfil it: your name, contact details, delivery address and payment details.', 'If you sign up for emails, we keep your email address until you unsubscribe.']],
      ['How we use it', ['To process and deliver your order, answer your questions, and, if you opted in, to send you offers and news.', 'We do not sell your personal information.']],
      ['On this device', ['Your bag, wishlist, night mode and bed design are saved in your own browser so they are there when you come back. They are not sent to us.']],
      ['International orders, duties and taxes', ['We sell and ship worldwide.', 'To deliver an order to another country, we share your name, delivery address, contact details and what is in the parcel with the carrier and with the customs authorities of that country.', 'Duties, taxes and customs fees are collected in every country where they apply. They are charged by that country or by the carrier, not by Somnia, they are paid by the customer, and they are not our responsibility. See <a class="link" href="#/shipping">Shipping</a> for the details.']],
      ['Your choices', ['You can unsubscribe from marketing at any time using the link in any email.', `You can ask to see, correct or delete the personal information we hold about you, including under the California Consumer Privacy Act, by writing to ${reach()}.`]],
    ],
  },
};

const FAQS = [
  ['Products', [
    ['What are your clothes made from?', 'Our sleepwear is 100% silk: the Feather, Leopard Shirt and Leopard Cami sets. The fabric is listed under Fabric on every product page.'],
    ['How are your pieces made?', 'Every Somnia piece is made by hand. We do not use machines. We use only premium silk and cotton, and we do not use cheap materials.'],
    ['Can I add my initials?', 'Yes. You can add up to three hand-embroidered initials to any set for $40 USD. Tick "Add hand-embroidered initials" on the product page and type your letters before you add the set to your bag. Silk is delicate to embroider, so every letter is stitched by hand with a fine needle and even tension. Embroidered pieces are final sale and cannot be returned or exchanged.'],
    ['How are the people who make your clothes paid?', 'They are paid well. We do not undercut the people who make our clothes to bring a price down.'],
    ['What is the eye mask made from?', 'Silk, with a ruffled silk edge and a silk-covered elastic strap.'],
    ['How do I pick a size?', 'Our sets are cut relaxed, so take your usual size, or one down for a closer fit. There is a size guide and a size finder next to the size buttons on every pajama page.'],
  ]],
  ['Orders and shipping', [
    ['Where is my order?', 'You get a confirmation email when you order and a tracking email when it ships, which is within 10 business days.'],
    ['Do you ship outside the United States?', 'Yes, we ship worldwide. Your country may charge import duties and taxes on your order. Where they apply they are collected by your country or the carrier, they are yours to pay, and they are not our responsibility.'],
    ['How long does delivery take?', 'Your order ships within 10 business days, then takes another 7 to 14 business days to arrive, so allow 17 to 24 business days in total. Orders over $55 USD (about CA$80) ship free, worldwide.'],
    ['My delivery is missing or late', `Write to ${reach()} with your order number. Claims for missing or damaged parcels need to reach us within 14 days of the delivery date.`],
    ['Can I change my address or cancel?', 'Within 12 hours of ordering, and only before the order ships. After that it cannot be changed or cancelled, but you can return it.'],
  ]],
  ['Returns', [
    ['What is your return policy?', 'You have 30 days from delivery to return an unused item in its original packaging, and 100 days for silk eye masks. Pieces with embroidered initials are final sale and cannot be returned.'],
    ['How do I return something?', `Write to ${reach()} first. We send you a return label and instructions. Items sent back without a request are not accepted.`],
    ['When will I be refunded?', 'We inspect returns within 5 to 7 days of receiving them. Approved refunds go to your original payment method, and your bank may take a few more days.'],
    ['Can I exchange for another size?', 'Yes, within 14 days of delivery. We issue store credit once the return is inspected, and you place a new order in the size you want.'],
    ['Can I return part of a gift set?', 'No. Sets bought at a set price are returned as a whole.'],
  ]],
  ['Offers', [
    ['How does the sale work?', 'Silk sleepwear is on sale at 30% off. Clothing is at full price. The old price is shown crossed out and the saving is on the badge. You can see them all on the Sale page.'],
    ['How do I get the free eye mask?', 'When the rest of your bag reaches $450, the Five More Minutes Eye Mask is free. The bar at the top of your bag shows how close you are.'],
    ['What is a gift set?', 'Add the eye mask with any sleepwear set and the mask is $20 less.'],
  ]],
  ['Help', [
    ['How do I reach you?', `Use the chat in the corner of any page, or write to ${reach()}. If you ask the chat for a person, it puts you through to our team.`],
    ['When is your team available?', 'Monday to Friday, 10am to 6pm Eastern. In busy holiday weeks we are often on at weekends too. The chat can track orders and answer questions at any time.'],
  ]],
  ['Care', [
    ['How do I wash my set?', 'Each sleepwear set has its own care note under Care on its product page, and they are all listed on the Care page. As a rule: cold wash, like colours, no bleach or softener, and dry out of direct sun. For clothing, follow the care label sewn inside the garment.'],
    ['How do I wash the silk eye mask?', 'By hand in cold water with a mild detergent. Press the water out in a towel and dry it flat. Do not wring or tumble dry.'],
  ]],
];

function policyView(key) {
  const p = POLICIES[key];
  return `<section class="page-head"><h1>${p.title}</h1><p>${p.intro}</p></section>${p.extra || ''}
    <section class="sec tight"><div class="narrow policy">${p.sections.map(([h, items]) => `<h2>${h}</h2><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`).join('')}
      <p class="fine">Questions? Write to ${reach()}. See also <a class="link" href="#/faq">FAQ</a>.</p></div></section>`;
}
function faqView() {
  return `<section class="page-head"><h1>FAQ</h1><p>Is your question not here? Write to ${reach()}.</p></section>
    <section class="sec tight"><div class="narrow policy">${FAQS.map(([h, qs]) => `<h2>${h}</h2>${qs.map(([q, a]) => `<details class="acc"><summary>${q}</summary><div><p>${a}</p></div></details>`).join('')}`).join('')}</div></section>`;
}
