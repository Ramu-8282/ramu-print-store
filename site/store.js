const prints = [
  {id:'passage', name:'Sun Passage', theme:'Abstract', price:690},
  {id:'tide', name:'Tidal Study', theme:'Abstract', price:590},
  {id:'grove', name:'Olive Grove', theme:'Nature', price:690},
  {id:'orbit', name:'Orbital Rust', theme:'Abstract', price:590},
  {id:'ridge', name:'Western Ghats', theme:'Nature', price:790},
  {id:'steps', name:'Blue Stair', theme:'Architecture', price:690}
];
const money = amount => '₹' + amount.toLocaleString('en-IN');
const element = id => document.getElementById(id);
const storageKey = 'paper-yard-bag-v1';
let bag = {};
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  for (const {id} of prints) {
    if (Number.isSafeInteger(stored?.[id]) && stored[id] > 0) bag[id] = stored[id];
  }
} catch { /* A fresh bag also works when storage is unavailable. */ }

function button(label, action) {
  const node = document.createElement('button');
  node.textContent = label;
  node.onclick = action;
  return node;
}

function change(item, delta) {
  bag[item.id] = (bag[item.id] || 0) + delta;
  if (!bag[item.id]) delete bag[item.id];
  try { localStorage.setItem(storageKey, JSON.stringify(bag)); } catch { /* Keep this session usable. */ }
  renderBag();
  element('status').textContent = item.name + (delta > 0 ? ' added to bag.' : ' removed from bag.');
}

function renderBag() {
  const lines = element('lines');
  lines.replaceChildren();
  let count = 0;
  let total = 0;
  for (const item of prints) {
    const quantity = bag[item.id] || 0;
    if (!quantity) continue;
    const line = document.createElement('div');
    line.className = 'line';
    line.textContent = item.name + ' × ' + quantity + ' · ' + money(item.price * quantity);
    line.append(button('Remove one', () => change(item, -1)));
    lines.append(line);
    count += quantity;
    total += quantity * item.price;
  }
  if (!count) lines.textContent = 'Your bag is empty.';
  element('count').textContent = count;
  element('total').textContent = count ? 'Subtotal · ' + money(total) : '';
}

function showPrints(theme) {
  for (const filter of element('filters').children) {
    filter.setAttribute('aria-pressed', String(filter.textContent === theme));
  }
  const grid = element('products');
  grid.replaceChildren();
  for (const item of prints) {
    if (theme !== 'All' && item.theme !== theme) continue;
    const card = document.createElement('article');
    card.innerHTML = `<figure><img src="art/${item.id}.webp" alt="${item.name} art print"></figure>
      <div class="details"><div><h3>${item.name}</h3><small>A3 print · ${money(item.price)}</small></div></div>`;
    const add = button('Add +', () => change(item, 1));
    add.setAttribute('aria-label', 'Add ' + item.name + ' to bag');
    card.querySelector('.details').append(add);
    grid.append(card);
  }
}

for (const theme of ['All', 'Abstract', 'Nature', 'Architecture']) {
  element('filters').append(button(theme, () => showPrints(theme)));
}
element('bag').onclick = () => element('drawer').showModal();
showPrints('All');
renderBag();
