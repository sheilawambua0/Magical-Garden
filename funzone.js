// =====================================================================
// ===== FUN ZONE: shop, services and grown-up-approved basket =========
// Loads AFTER script.js. It uses the shared showScreen() and does not
// create a second navigation system or touch the shared state object.
// =====================================================================
(function () {
  'use strict';

  // Register the new screens with the shared navigation.
  ['shop', 'services', 'basket', 'help'].forEach(function (id) {
    if (SCREENS.indexOf(id) === -1) SCREENS.push(id);
  });

  // ---- Catalogue (short names and short descriptions: easy to read at 8-12) ----
  var ITEMS = [
    { id: 'seed-kit', kind: 'product', icon: '🌱', name: 'Rainbow Seed Kit', desc: 'Grow your own flowers!', price: 450 },
    { id: 'bug-stickers', kind: 'product', icon: '🐞', name: 'Bug Sticker Pack', desc: '30 shiny bug stickers.', price: 200 },
    { id: 'craft-box', kind: 'product', icon: '🦋', name: 'Butterfly Craft Box', desc: 'Make 3 paper butterflies.', price: 650 },
    { id: 'bee-plush', kind: 'product', icon: '🐝', name: 'Buzzy Bee Plush', desc: 'A soft, fuzzy friend.', price: 800 },
    { id: 'journal', kind: 'product', icon: '📒', name: 'Explorer Journal', desc: 'Draw what you find.', price: 350 },
    { id: 'can', kind: 'product', icon: '🚿', name: 'Mini Watering Can', desc: 'Just the right size.', price: 500 },
    { id: 'workshop', kind: 'service', icon: '🌻', name: 'Garden Workshop', desc: '1 hour. Plant and paint a pot.', price: 1200 },
    { id: 'craft-club', kind: 'service', icon: '🎨', name: 'Craft Club', desc: 'Make things with friends.', price: 800 },
    { id: 'camp', kind: 'service', icon: '🏕️', name: 'Holiday Fun Day', desc: 'Games, crafts and a picnic.', price: 2000 },
    { id: 'party', kind: 'service', icon: '🎂', name: 'Birthday Party', desc: 'Up to 10 friends.', price: 15000 }
  ];

  // Basket: id -> quantity. Own object; not part of the shared game state.
  var basket = {};
  var lastRemoved = null; // for Undo (user control and freedom)

  function find(id) { return ITEMS.filter(function (i) { return i.id === id; })[0]; }
  function money(n) { return 'KES ' + n.toLocaleString('en-KE'); }
  function count() { return Object.keys(basket).reduce(function (s, k) { return s + basket[k]; }, 0); }
  function total() { return Object.keys(basket).reduce(function (s, k) { return s + basket[k] * find(k).price; }, 0); }

  function say(screenId, text) {
    var el = document.querySelector('#screen-' + screenId + ' .feedback');
    if (el) el.textContent = text;
  }

  function updateBasketCount() {
    document.getElementById('basket-count').textContent = count();
  }

  // ---- Card grid (Shop and Fun Days share one layout: consistency) ----
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function buildCards(areaId, kind, screenId, buttonText) {
    var area = document.getElementById(areaId);
    area.textContent = '';
    ITEMS.filter(function (i) { return i.kind === kind; }).forEach(function (item) {
      var card = el('article', 'item-card');
      var icon = el('div', 'item-icon', item.icon);
      icon.setAttribute('aria-hidden', 'true');
      card.append(icon, el('h3', 'item-name', item.name), el('p', 'item-desc', item.desc), el('p', 'item-price', money(item.price)));
      var btn = el('button', 'btn add-btn', buttonText);
      btn.addEventListener('click', function () {
        basket[item.id] = (basket[item.id] || 0) + 1;
        updateBasketCount();
        // Immediate, friendly, visible feedback (visibility of system status)
        say(screenId, 'Added ' + item.name + '! You have ' + count() + ' in your basket.');
        btn.textContent = '✓ Added';
        setTimeout(function () { btn.textContent = buttonText; }, 1200);
      });
      card.append(btn);
      area.append(card);
    });
  }

  // ---- Basket screen ----
  function renderBasket() {
    var area = document.getElementById('basket-area');
    area.textContent = '';
    var ids = Object.keys(basket);

    if (ids.length === 0) {
      area.append(el('p', 'instruction', 'Your basket is empty. Let us find something fun!'));
      var row = el('div', 'btn-row');
      [['🛍️ Go to Shop', 'shop'], ['🎉 See Fun Days', 'services']].forEach(function (p) {
        var b = el('button', 'btn', p[0]);
        b.addEventListener('click', function () { go(p[1]); });
        row.append(b);
      });
      area.append(row);
      if (lastRemoved) area.append(undoButton());
      return;
    }

    area.append(el('p', 'instruction', 'Check your basket. Then ask a grown-up to approve it.'));
    var list = el('ul', 'basket-list');
    ids.forEach(function (id) {
      var item = find(id);
      var li = el('li', 'basket-row');
      var label = el('span', 'basket-label', item.icon + ' ' + item.name);
      var minus = el('button', 'btn small-btn', '−');
      minus.setAttribute('aria-label', 'One less ' + item.name);
      var qty = el('span', 'qty', String(basket[id]));
      var plus = el('button', 'btn small-btn', '+');
      plus.setAttribute('aria-label', 'One more ' + item.name);
      var sub = el('span', 'basket-sub', money(basket[id] * item.price));
      var del = el('button', 'btn danger-btn', 'Remove');
      del.setAttribute('aria-label', 'Remove ' + item.name);

      minus.addEventListener('click', function () {
        if (basket[id] > 1) { basket[id] -= 1; } else { removeItem(id); return; }
        refresh();
      });
      plus.addEventListener('click', function () { basket[id] += 1; refresh(); });
      del.addEventListener('click', function () { removeItem(id); });

      li.append(label, minus, qty, plus, sub, del);
      list.append(li);
    });
    area.append(list);
    area.append(el('p', 'basket-total', 'Total: ' + money(total())));
    if (lastRemoved) area.append(undoButton());

    var ask = el('button', 'btn go-btn', '👨‍👩‍👧 Ask a grown-up to approve');
    ask.addEventListener('click', showParentGate);
    area.append(ask);
  }

  function removeItem(id) {
    lastRemoved = { id: id, qty: basket[id] };
    delete basket[id];
    refresh();
    say('basket', 'Removed. You can tap Undo if you changed your mind.');
  }

  function undoButton() {
    var u = el('button', 'btn undo-btn', '↩ Undo remove');
    u.addEventListener('click', function () {
      if (!lastRemoved) return;
      basket[lastRemoved.id] = (basket[lastRemoved.id] || 0) + lastRemoved.qty;
      lastRemoved = null;
      refresh();
      say('basket', 'Put back in your basket!');
    });
    return u;
  }

  function refresh() { updateBasketCount(); renderBasket(); }

  // ---- Grown-up check (error prevention: a child cannot place an order alone) ----
  function showParentGate() {
    var area = document.getElementById('basket-area');
    area.textContent = '';
    var a = 6 + Math.floor(Math.random() * 5);  // 6-10
    var b = 6 + Math.floor(Math.random() * 5);
    var answer = a * b;

    area.append(el('h3', '', '👨‍👩‍👧 Grown-up check'));
    area.append(el('p', 'instruction', 'Grown-ups, please solve this to continue:'));
    area.append(el('p', 'gate-q', a + ' × ' + b + ' = ?'));

    var label = el('label', 'gate-label', 'Your answer');
    label.setAttribute('for', 'gate-input');
    var input = document.createElement('input');
    input.id = 'gate-input';
    input.type = 'number';
    input.inputMode = 'numeric';
    input.className = 'gate-input';
    area.append(label, input);

    var row = el('div', 'btn-row');
    var ok = el('button', 'btn go-btn', 'Check');
    var back = el('button', 'btn', 'Go back');
    row.append(ok, back);
    area.append(row);

    ok.addEventListener('click', function () {
      if (Number(input.value) === answer) {
        showOrderReady();
      } else {
        // Recoverable, kind error message that says what to do next
        say('basket', 'Not quite. Try again, or tap Go back.');
        input.focus();
      }
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') ok.click(); });
    back.addEventListener('click', function () { say('basket', ''); renderBasket(); });
    input.focus();
  }

  function showOrderReady() {
    var area = document.getElementById('basket-area');
    var code = 'MG-' + (1000 + Math.floor(Math.random() * 9000));
    var lines = Object.keys(basket).map(function (id) {
      return basket[id] + ' × ' + find(id).name;
    });
    var sum = total();

    area.textContent = '';
    area.append(el('h3', '', '🎉 Basket approved!'));
    area.append(el('p', 'instruction', 'Show this code to the Fun Zone team:'));
    area.append(el('p', 'order-code', code));
    var ul = el('ul', 'order-lines');
    lines.forEach(function (l) { ul.append(el('li', '', l)); });
    area.append(ul);
    area.append(el('p', 'basket-total', 'Total: ' + money(sum)));
    area.append(el('p', 'note', 'No money is taken on this website. A grown-up pays at the till or books with the team.'));

    var done = el('button', 'btn go-btn', 'Done! Back to the garden');
    done.addEventListener('click', function () {
      basket = {};
      lastRemoved = null;
      updateBasketCount();
      say('basket', '');
      go('garden');
    });
    area.append(done);
    say('basket', 'Great job! Your basket is ready.');
  }

  // ---- Navigation ----
  function go(name) {
    showScreen(name);
    if (name === 'basket') { say('basket', ''); renderBasket(); }
    window.scrollTo(0, 0);
    var h = document.querySelector('#screen-' + name + ' h2');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    markActiveNav(name);
  }

  function markActiveNav(name) {
    document.querySelectorAll('.nav-btn').forEach(function (b) {
      if (b.dataset.go === name) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
  }

  document.querySelectorAll('.nav-btn').forEach(function (b) {
    b.addEventListener('click', function () { go(b.dataset.go); });
  });

  // Keep nav highlight right when game screens change screens themselves.
  var originalShow = window.showScreen;
  window.showScreen = function (name) { originalShow(name); markActiveNav(name); };

  buildCards('shop-area', 'product', 'shop', 'Add to basket');
  buildCards('services-area', 'service', 'services', 'Add to basket');
  updateBasketCount();

  // Play Again also empties the basket.
  registerReset(function () { basket = {}; lastRemoved = null; updateBasketCount(); });
})();
