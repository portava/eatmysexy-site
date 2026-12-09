/* Eat My Sexy preview: shared layout, bag, product cards and page logic.
   Static preview only: the bag lives in this browser's localStorage and checkout is not connected.
   In the Shopify theme these parts become Liquid sections + Shopify's cart. */
(function () {
  const P = window.EMS_PRODUCTS || [];
  const byHandle = Object.fromEntries(P.map(p => [p.handle, p]));
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => "$" + Number(n).toFixed(2);
  const img = f => "img/" + f;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const page = document.body.dataset.page;

  const ICON = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.6 4.1-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/></svg>'
  };

  /* ---------- layout ---------- */
  const NAV = [["shop.html", "Shop all", "shop"], ["shop.html?c=tops", "Tops", "tops"], ["shop.html?c=robes", "Robes", "robes"], ["shop.html?c=intimates", "Intimates", "intimates"], ["lookbook.html", "Lookbook", "lookbook"]];
  const current = page === "shop" ? (new URLSearchParams(location.search).get("c") || "shop") : page;

  document.body.insertAdjacentHTML("afterbegin", `
    <a class="sr" href="#main">Skip to content</a>
    <div class="announce">10% off your first order &nbsp;&middot;&nbsp; <a href="index.html#join">Join the inner circle</a></div>
    <header class="header" id="hdr">
      <div class="wrap header__row">
        <nav class="nav" aria-label="Main">${NAV.slice(0, 4).map(([h, t, k]) => `<a href="${h}"${k === current ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
        <button class="icon-btn menu-btn" data-open="menu" aria-label="Open menu">${ICON.menu}</button>
        <a href="index.html" class="logo-link" aria-label="Eat My Sexy home"><span class="logo"></span></a>
        <div class="tools">
          <nav class="nav" aria-label="Secondary" style="margin-right:18px;align-items:center"><a href="lookbook.html"${current === "lookbook" ? ' aria-current="page"' : ""}>Lookbook</a></nav>
          <button class="icon-btn" aria-label="Search" data-search>${ICON.search}</button>
          <button class="icon-btn hide-sm" aria-label="Account" data-toast="Account links to Shopify customer accounts in the live theme">${ICON.user}</button>
          <button class="icon-btn" data-open="saved" aria-label="Open wishlist">${ICON.heart}<span class="bag-count saved-count" data-n="0">0</span></button>
          <button class="icon-btn" data-open="bag" aria-label="Open bag">${ICON.bag}<span class="bag-count" data-n="0">0</span></button>
        </div>
      </div>
    </header>
    <div class="scrim" id="scrim"></div>
    <aside class="drawer drawer--left" id="menu" aria-label="Menu">
      <div class="drawer__head"><span class="eyebrow">Menu</span><button class="icon-btn" data-close aria-label="Close menu">${ICON.close}</button></div>
      <div class="drawer__body">
        <div class="menu-links">
          ${NAV.map(([h, t], i) => `<a href="${h}">${t}<small>0${i + 1}</small></a>`).join("")}
          <a href="about.html"><em>Our story</em><small>06</small></a>
        </div>
        <div class="menu-sub"><a href="size-guide.html">Size guide</a><a href="contact.html">Contact &amp; FAQ</a><a href="#" data-toast="Account links to Shopify customer accounts in the live theme">Account</a></div>
      </div>
    </aside>
    <aside class="drawer drawer--right" id="bag" aria-label="Your bag">
      <div class="drawer__head"><span class="eyebrow">Your bag</span><button class="icon-btn" data-close aria-label="Close bag">${ICON.close}</button></div>
      <div class="drawer__body" id="bag-body"></div>
      <div class="drawer__foot" id="bag-foot"></div>
    </aside>
    <div class="modal" id="modal" role="dialog" aria-modal="true"><div class="modal__box"><button class="icon-btn modal__close" data-close aria-label="Close">${ICON.close}</button><div id="modal-body"></div></div></div>
    <div class="toast" id="toast" role="status"></div>
    <div class="preview-flag">Design preview</div>
  `);
  const main = $("main");
  if (main && !main.id) main.id = "main";

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="footer">
      <div class="wrap">
        <div class="footer__grid">
          <div><h5>The house</h5><p>Soft life essentials. Bold confidence. From satin robes and intimates to baby tees and tanks, Eat My Sexy brings a little indulgence to your everyday.</p></div>
          <div><h5>Shop</h5><ul><li><a href="shop.html">Shop all</a></li><li><a href="shop.html?c=tops">Tops</a></li><li><a href="shop.html?c=robes">Robes</a></li><li><a href="shop.html?c=intimates">Intimates</a></li><li><a href="lookbook.html">Lookbook</a></li></ul></div>
          <div><h5>Help</h5><ul><li><a href="size-guide.html">Size guide</a></li><li><a href="contact.html#faq">FAQ</a></li><li><a href="contact.html">Contact us</a></li><li><a href="contact.html#faq">Shipping &amp; returns</a></li></ul></div>
          <div><h5>Eat My Sexy</h5><ul><li><a href="about.html">Our story</a></li><li><a href="index.html#join">Inner circle</a></li><li><a href="#" data-toast="Add your Instagram link in the theme settings">Instagram</a></li><li><a href="#" data-toast="Add your TikTok link in the theme settings">TikTok</a></li></ul></div>
        </div>
        <div class="footer__mark" role="img" aria-label="Eat My Sexy"></div>
        <div class="footer__base"><span>© 2026 Eat My Sexy</span><div class="pay"><span>Shop Pay</span><span>Visa</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span></div></div>
      </div>
    </footer>`);

  // sticky header shadow
  const hdr = $("#hdr");
  if (page === "home") document.body.classList.add("is-home");
  const onScroll = () => hdr.classList.toggle("solid", page !== "home" || scrollY > innerHeight * 0.72);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- drawers + modal ---------- */
  const scrim = $("#scrim");
  let lastFocus = null;
  function open(id) {
    closeAll(); lastFocus = document.activeElement;
    const el = $("#" + id); el.classList.add("on");
    if (id !== "modal") scrim.classList.add("on");
    document.body.style.overflow = "hidden";
    setTimeout(() => (el.querySelector("[data-close]") || el).focus(), 50);
  }
  function closeAll() {
    $$(".drawer.on, .modal.on").forEach(e => e.classList.remove("on"));
    scrim.classList.remove("on"); document.body.style.overflow = "";
    if (lastFocus) { lastFocus.focus?.(); lastFocus = null; }
  }
  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open]"); if (o) { e.preventDefault(); if (o.dataset.open === "bag") renderBag(); open(o.dataset.open); return; }
    if (e.target.closest("[data-close]") || e.target === scrim || e.target.id === "modal") { closeAll(); return; }
    const t = e.target.closest("[data-toast]"); if (t) { e.preventDefault(); toast(t.dataset.toast); }
  });
  addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });

  let toastT;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2600); }

  /* ---------- bag (preview only) ---------- */
  const KEY = "ems-bag";
  const getBag = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const setBag = b => { localStorage.setItem(KEY, JSON.stringify(b)); updateCount(); };
  function updateCount() { const n = getBag().reduce((a, l) => a + l.q, 0); $$(".bag-count:not(.saved-count)").forEach(c => { c.textContent = n; c.dataset.n = n; }); }
  function addToBag(handle, variant) {
    const b = getBag(); const key = handle + "|" + variant;
    const line = b.find(l => l.k === key);
    line ? line.q++ : b.push({ k: key, h: handle, v: variant, q: 1 });
    setBag(b); renderBag(); open("bag");
  }
  function renderBag() {
    const b = getBag(), body = $("#bag-body"), foot = $("#bag-foot");
    if (!b.length) {
      body.innerHTML = `<div class="bag-empty"><p>Your bag is empty.</p><a class="btn" href="shop.html">Discover the collection</a></div>`;
      foot.innerHTML = ""; return;
    }
    let sub = 0;
    const lines = b.map((l, i) => {
      const p = byHandle[l.h]; if (!p) return ""; sub += p.price * l.q;
      const col = { Blush: "Pink", Mocha: "Brown" }[l.v.split(" / ")[0]] || l.v.split(" / ")[0];
      const thumb = p.images[(p.colorImages && p.colorImages[col]) || 0];
      return `<div class="line-item"><img src="${img(thumb)}" alt=""><div><h4>${esc(p.title)}</h4><div class="meta">${esc(l.v)}</div>
        <div class="qty"><button data-q="${i}" data-d="-1" aria-label="Decrease">−</button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="Increase">+</button></div></div>
        <div style="display:grid;justify-items:end;gap:10px"><span>${money(p.price * l.q)}</span><button class="remove" data-rm="${i}">Remove</button></div></div>`;
    }).join("");
    const FREE = (window.EMS_SETTINGS || {}).freeShipping || 75, pct = Math.min(100, sub / FREE * 100);
    const ship = `<div class="ship-meter"><p>${sub >= FREE ? "You've unlocked <b>complimentary shipping</b>" : `You're <b>${money(FREE - sub)}</b> away from complimentary shipping`}</p><div class="ship-meter__bar"><i style="width:${pct}%"></i></div></div>`;
    const inBag = new Set(b.map(l => l.h));
    const recs = P.filter(x => !inBag.has(x.handle)).sort((x, y) => x.price - y.price).slice(0, 3);
    const upsell = recs.length ? `<div class="upsell"><div class="eyebrow">Pairs beautifully with</div><div class="upsell__row">${recs.map(x => `<button class="upsell__item" data-quick="${x.handle}"><img src="${img(x.images[0])}" alt=""><span>${esc(x.title)}</span><small>${money(x.price)} &nbsp;+</small></button>`).join("")}</div></div>` : "";
    const note = localStorage.getItem("ems-note") || "";
    body.innerHTML = ship + lines + upsell + `<details class="gift"${note ? " open" : ""}><summary>Add a gift note</summary><textarea id="gift-note" rows="3" maxlength="240" placeholder="A few words for them. We'll print it on a card.">${esc(note)}</textarea></details>`;
    $("#gift-note").addEventListener("input", e => localStorage.setItem("ems-note", e.target.value));
    foot.innerHTML = `<div class="subtotal"><span>Subtotal</span><span>${money(sub)}</span></div>
      <p class="fineprint" style="margin:0">Taxes, shipping and your 10% first-order code are applied at checkout.</p>
      <button class="btn btn--block" data-toast="Checkout goes to Shopify's secure checkout in the live theme">Checkout</button>
      <div class="shoppay" data-toast="Shop Pay express checkout appears here in the live theme">Buy with <b>shop</b></div>`;
  }
  $("#bag").addEventListener("click", e => {
    const q = e.target.closest("[data-q]"), rm = e.target.closest("[data-rm]"); const b = getBag();
    if (q) { const l = b[+q.dataset.q]; l.q += +q.dataset.d; if (l.q < 1) b.splice(+q.dataset.q, 1); setBag(b); renderBag(); }
    if (rm) { b.splice(+rm.dataset.rm, 1); setBag(b); renderBag(); }
  });
  updateCount();

  /* ---------- product card ---------- */
  const shadeName = c => c === "Pink" ? "Blush" : c === "Brown" ? "Mocha" : c;
  // every colour of a multi-colour piece becomes its own card
  const colorways = list => list.flatMap(p => p.options.Color ? p.options.Color.map(c => [p, c]) : [[p, null]]);
  // colour dots on every card: the colour in the photo is ringed
  function dots(p, c) {
    const sw = p.swatches || [];
    // each dot carries what the card needs to show that colour, so tapping it swaps the card in place
    const btn = (s, d, on) => `<button type="button" class="sw" style="background:${s.hex}" title="${shadeName(s.name)}" aria-label="Show ${esc(d.title)} in ${shadeName(s.name)}" aria-pressed="${on}"
      data-sw-img="${img(d.first)}" data-sw-alt="${d.back ? img(d.back) : ""}" data-sw-shade="${esc(d.shade || shadeName(s.name))}" data-sw-href="${d.href}" data-sw-handle="${d.handle}" data-sw-color="${d.color || ""}"></button>`;
    if (p.options.Color) {
      const on = c || p.options.Color[0];
      return `<div class="dots">${sw.map(s => btn(s, { title: p.title, handle: p.handle, color: s.name, href: `product.html?p=${p.handle}&c=${s.name}`,
        first: p.colorImages && p.colorImages[s.name] != null ? p.images[p.colorImages[s.name]] : p.images[0],
        back: p.spin && p.spin[s.name] ? p.spin[s.name][1] : null }, s.name === on)).join("")}</div>`;
    }
    if (sw.some(s => s.link)) // same style sold as separate products (the baby tees)
      return `<div class="dots">${sw.map(s => { const q = byHandle[s.link]; return q ? btn(s, { title: q.title, handle: q.handle, href: `product.html?p=${q.handle}`, first: q.images[0], back: q.images[1] }, q.handle === p.handle) : ""; }).join("")}</div>`;
    if (p.set && p.setImages) // a set: each dot shows that piece; tap it again to see the whole set
      return `<div class="dots" data-set-img="${img(p.images[0])}" data-set-alt="${p.images[1] ? img(p.images[1]) : ""}" data-set-shade="${esc(p.shade)}">${sw.map(s => btn(s, { title: p.title, handle: p.handle, href: `product.html?p=${p.handle}`, first: p.images[p.setImages[s.name]], shade: shadeName(s.name) + " · one of three" }, false)).join("")}</div>`;
    if (sw.length) // a single colour
      return `<div class="dots" title="${esc(p.shade)}">${sw.map(s => `<span style="background:${s.hex}" aria-label="${shadeName(s.name)}"${p.set ? "" : ' aria-current="true"'}></span>`).join("")}</div>`;
    return "";
  }
  // tapping a colour dot changes the garment shown on the card; the photo and name still open the product page
  document.addEventListener("click", e => {
    const b = e.target.closest(".dots .sw"); if (!b) return;
    e.preventDefault();
    const cardEl = b.closest(".card"), media = $(".card__media", cardEl), wrap = b.parentElement;
    const back = wrap.dataset.setImg && b.getAttribute("aria-pressed") === "true";
    const d = back ? { swImg: wrap.dataset.setImg, swAlt: wrap.dataset.setAlt, swShade: wrap.dataset.setShade, swHref: b.dataset.swHref, swHandle: b.dataset.swHandle, swColor: "" } : b.dataset;
    if (back) { b.setAttribute("aria-pressed", "false"); }
    if (!back) $$(".dots .sw", cardEl).forEach(x => x.setAttribute("aria-pressed", x === b));
    const main = $("img:not(.alt)", media);
    main.style.opacity = 0;
    const pre = new Image(); pre.onload = pre.onerror = () => { main.src = d.swImg; main.alt = (byHandle[d.swHandle] || {}).title + " — " + d.swShade; main.style.opacity = 1; }; pre.src = d.swImg;
    let alt = $("img.alt", media);
    if (d.swAlt) { if (!alt) { media.insertAdjacentHTML("beforeend", '<img class="alt" alt="" loading="lazy">'); alt = $("img.alt", media); } alt.src = d.swAlt; }
    else if (alt) alt.remove();
    $$("a[href]", cardEl).forEach(a => { if (a.matches(".card__media") || a.closest(".card__info")) a.href = d.swHref; });
    $(".card__shade", cardEl).textContent = d.swShade;
    const q = $("[data-quick]", cardEl); if (q) { q.dataset.quick = d.swHandle; if (d.swColor) q.dataset.color = d.swColor; }
    $$("[data-qadd]", cardEl).forEach(x => x.dataset.qadd = d.swHandle);
    const h = $("[data-heart]", cardEl); if (h) { h.dataset.heart = d.swHandle; const sv = JSON.parse(localStorage.getItem("ems-saved") || "[]"); h.setAttribute("aria-pressed", sv.includes(d.swHandle)); }
  });
  function card(p, opts = {}) {
    const c = opts.color || null;
    const href = "product.html?p=" + p.handle + (c ? "&c=" + c : "");
    const first = c && p.colorImages && p.colorImages[c] != null ? p.images[p.colorImages[c]] : p.images[0];
    const back = c ? (p.spin && p.spin[c] ? p.spin[c][1] : null) : p.images[1];
    const alt = back ? `<img class="alt" src="${img(back)}" alt="" loading="lazy">` : "";
    const shade = c ? shadeName(c) : p.shade;
    const tag = p.handle === "the-brief-trio" ? "Set of 3" : p.handle === "signature-satin-robe" ? "Signature" : opts.tag || "";
    return `<article class="card reveal">
      <div class="card__media-wrap"><a class="card__media" href="${href}">
        ${tag ? `<span class="card__tag">${tag}</span>` : ""}
        ${p.spin ? `<span class="card__spin">360°</span>` : ""}
        <img src="${img(first)}" alt="${esc(p.title + " — " + shade)}" loading="lazy">${alt}
      </a>
      <button class="card__heart" data-heart="${p.handle}" aria-label="Save ${esc(p.title)}" aria-pressed="false">${ICON.heart}</button>
      ${p.options.Color ? `<button class="card__quick" data-quick="${p.handle}"${c ? ` data-color="${c}"` : ""}>Quick add</button>` : `<div class="card__quick card__sizes"><span>Add</span>${p.options.Size.map(z => `<button data-qadd="${p.handle}" data-size="${z}">${z}</button>`).join("")}</div>`}</div>
      <div class="card__info"><a href="${href}"><h3 class="card__title">${esc(p.title)}</h3></a><div class="card__shade">${esc(shade)}</div>
      <div class="card__price">${money(p.price)}</div>
      ${dots(p, c)}</div>
    </article>`;
  }
  // one-tap size add on cards
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-qadd]"); if (!a) return;
    const p = byHandle[a.dataset.qadd]; addToBag(p.handle, p.shade + " / " + a.dataset.size);
  });
  // quick add opens a tiny size picker in the modal
  document.addEventListener("click", e => {
    const q = e.target.closest("[data-quick]"); if (!q) return;
    const p = byHandle[q.dataset.quick];
    $("#modal-body").innerHTML = `<div style="display:grid;grid-template-columns:120px 1fr;gap:22px;align-items:center">
      <img src="${img(p.images[0])}" style="width:120px;aspect-ratio:4/5;object-fit:cover" alt="">
      <div><div class="eyebrow">Quick add</div><h3 class="h3" style="margin:10px 0 4px">${esc(p.title)}</h3><div class="muted">${money(p.price)}</div></div></div>
      ${p.options.Color ? `<fieldset class="opt" style="margin-top:24px"><legend>Colour</legend><div class="sizes" data-group="Color">${p.options.Color.map((c, i) => `<button aria-pressed="${q.dataset.color ? c === q.dataset.color : i === 0}">${c}</button>`).join("")}</div></fieldset>` : ""}
      <fieldset class="opt" style="margin-top:20px"><legend>Size</legend><div class="sizes" data-group="Size">${p.options.Size.map(s => `<button>${s}</button>`).join("")}</div></fieldset>
      <button class="btn btn--block" id="qa-go">Choose a size</button>`;
    open("modal");
    const box = $("#modal-body");
    box.addEventListener("click", ev => {
      const b = ev.target.closest(".sizes button"); if (b) { $$("button", b.parentElement).forEach(x => x.setAttribute("aria-pressed", x === b)); const s = $('[data-group="Size"] [aria-pressed="true"]', box); $("#qa-go").textContent = s ? "Add to bag — " + money(p.price) : "Choose a size"; }
      if (ev.target.id === "qa-go") {
        const s = $('[data-group="Size"] [aria-pressed="true"]', box); if (!s) { toast("Please select a size"); return; }
        const c = $('[data-group="Color"] [aria-pressed="true"]', box);
        closeAll(); addToBag(p.handle, (c ? c.textContent + " / " : (p.options.Color ? "" : p.shade + " / ")) + s.textContent);
      }
    });
  });

  /* ---------- size data (from the store's size-guide images) ---------- */
  const SIZE = {
    tee: { name: "Fitted Baby Tee", note: "Fitted • cropped length. Measurements are of the unstretched garment, not your body. Chest is the full circumference. Compare with a similar stretchy tee that fits you well.", cols: ["Size", "Chest", "Shoulder", "Sleeve", "Length"], rows: [["XS", 29.9, 13.4, 5.9, 16.5], ["S", 31.5, 13.8, 6.1, 16.9], ["M", 33.1, 14.2, 6.3, 17.3], ["L", 34.6, 14.6, 6.5, 17.7], ["XL", 36.2, 15.0, 6.7, 18.1], ["2XL", 37.8, 15.4, 6.9, 18.5], ["3XL", 39.4, 15.7, 7.1, 18.9]] },
    tank: { name: "Cotton Crop Tank", note: "Cropped length • generous stretch. Measurements are of the unstretched garment. Consider sizing down for a closer fit.", cols: ["Size", "Chest", "Length"], rows: [["XS", 29.9, 16.5], ["S", 31.5, 16.9], ["M", 33.1, 17.3], ["L", 34.6, 17.7], ["XL", 36.2, 18.1], ["2XL", 37.8, 18.5], ["3XL", 39.4, 18.9]] },
    robe: { name: "Signature Satin Robe", note: "Runs small. These are robe measurements, not body measurements. Allow extra room for a comfortable wrap — if you're between sizes, choose the larger size. All sizes are the same length.", cols: ["Size", "Chest", "Shoulder", "Length"], rows: [["M", 42.1, 15.6, 43.3], ["L", 43.7, 15.9, 43.3], ["XL", 45.3, 16.3, 43.3]] },
    intimates: { name: "Seamless Intimates", note: "Thong and cheeky come in S, M and L with medium stretch. Intimates are final sale, so message us if you're unsure about your size.", cols: [], rows: [] }
  };
  function sizeTable(key, unit = "in") {
    const d = SIZE[key];
    if (!d.rows.length) return `<p class="muted" style="margin:20px 0 0">Measurement chart coming soon. <span class="draft">Needs your numbers</span></p>`;
    const f = v => typeof v === "number" ? (unit === "in" ? v.toFixed(1) + "″" : (v * 2.54).toFixed(1) + " cm") : v;
    return `<table class="sizes-table"><thead><tr>${d.cols.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${d.rows.map(r => `<tr>${r.map(v => `<td>${f(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }
  function sizeBlock(key) {
    const d = SIZE[key];
    return `<div class="eyebrow">Size guide</div><div style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:12px">
      <h3 class="h3">${d.name}</h3>${d.rows.length ? `<div class="unit-toggle" data-unit-for="${key}"><button aria-pressed="true" data-u="in">in</button><button aria-pressed="false" data-u="cm">cm</button></div>` : ""}</div>
      <div data-table="${key}">${sizeTable(key)}</div><p class="muted" style="font-size:14px;margin:0">${d.note}</p>
      ${d.rows.length ? `<p class="muted" style="font-size:12px;margin-top:10px">Allow 1–3 cm (0.4–1.2″) variation from manual measurement.</p>` : ""}`;
  }
  document.addEventListener("click", e => {
    const u = e.target.closest("[data-unit-for] button"); if (!u) return;
    const wrap = u.parentElement, key = wrap.dataset.unitFor;
    $$("button", wrap).forEach(b => b.setAttribute("aria-pressed", b === u));
    $(`[data-table="${key}"]`, wrap.closest(".size-card, .modal__box")).innerHTML = sizeTable(key, u.dataset.u);
  });

  /* ---------- pages ---------- */
  if (page === "home") {
    const best = ["soft-spoiled-sexy-fitted-baby-tee-pink", "signature-satin-robe", "eat-my-sexy-fitted-baby-tee-black", "the-brief-trio"];
    $("#bestsellers").innerHTML = best.map(h => card(byHandle[h])).join("");
    const robeImg = { Black: "robe-1.jpg", Pink: "robe-3.jpg", White: "robe-6.jpg" };
    $$("#robe-swatches button").forEach(b => b.addEventListener("click", () => {
      $$("#robe-swatches button").forEach(x => x.setAttribute("aria-pressed", x === b));
      const m = $("#robe-main"); m.style.opacity = 0; setTimeout(() => { m.src = img(robeImg[b.dataset.c]); m.style.opacity = 1; }, 300);
      $("#robe-shade").textContent = b.dataset.c === "Pink" ? "Blush" : b.dataset.c;
    }));
    $("#join-form").addEventListener("submit", e => { e.preventDefault(); e.target.outerHTML = `<p class="form-ok">Welcome to the inner circle. Your 10% code is on its way.</p>`; });
  }

  if (page === "shop") {
    const params = new URLSearchParams(location.search);
    let cat = params.get("c") || "all", sort = "featured";
    const titles = { all: ["The collection", "Everything soft, spoiled and a little sexy."], tops: ["Tops", "Fitted, embroidered baby tees and crop tanks in blush and black."], robes: ["Robes", "Satin for slow mornings, getting ready and winding down."], intimates: ["Intimates", "Seamless thongs and cheekies, soft on your skin."] };
    const draw = () => {
      let list = P.filter(p => cat === "all" || p.category === cat);
      if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
      if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
      $("#shop-title").innerHTML = titles[cat][0].replace(/^(The )?(\w+)$/, (m, a, w) => (a || "") + `<em>${w}</em>`);
      $("#shop-lede").textContent = titles[cat][1];
      const ways = colorways(list);
      $("#count").textContent = list.length + (list.length === 1 ? " style" : " styles") + " · " + ways.length + " colourways";
      $("#grid").innerHTML = ways.map(([p, c]) => card(p, { color: c })).join("");
      $$(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.c === cat));
      reveal();
    };
    $$(".chip").forEach(c => c.addEventListener("click", () => { cat = c.dataset.c; history.replaceState(null, "", cat === "all" ? "shop.html" : "shop.html?c=" + cat); draw(); }));
    $("#sort").addEventListener("change", e => { sort = e.target.value; draw(); });
    draw();
  }

  if (page === "product") {
    const p = byHandle[new URLSearchParams(location.search).get("p")] || P[0];
    document.title = p.title + " — Eat My Sexy";
    const cParam = new URLSearchParams(location.search).get("c");
    const sel = { Color: p.options.Color ? (p.options.Color.includes(cParam) ? cParam : p.options.Color[0]) : null, Size: null };
    const catName = { tops: "Tops", robes: "Robes", intimates: "Intimates" }[p.category];
    $("#crumbs").innerHTML = `<a href="index.html">Home</a> / <a href="shop.html?c=${p.category}">${catName}</a> / ${esc(p.title)}`;
    const startIdx = sel.Color && p.colorImages && p.colorImages[sel.Color] != null ? p.colorImages[sel.Color] : 0;
    const gImgs = [p.images[startIdx], ...p.images.filter((_, i) => i !== startIdx)];
    $("#gallery").innerHTML = gImgs.map((f, i) => `<img src="${img(f)}" alt="${esc(p.title)} image ${i + 1}" ${i ? 'loading="lazy"' : ""}>`).join("");
    $("#gdots").innerHTML = gImgs.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("");
    const spinIcon = '<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v4h-4"/></svg>';
    const gwrap = $("#gallery").parentElement; gwrap.classList.add("gallery-wrap");
    gwrap.insertAdjacentHTML("afterbegin", `<button class="spin-btn" id="spin-btn" hidden>${spinIcon}<span>360° view</span></button>`);
    const spinFrames = () => p.spin && (p.spin[sel.Color] || p.spin.default);
    const syncSpin = () => { $("#spin-btn").hidden = !spinFrames(); };
    $("#spin-btn").addEventListener("click", () => {
      const shade = sel.Color ? (sel.Color === "Pink" ? "Blush" : sel.Color === "Brown" ? "Mocha" : sel.Color) : p.shade;
      if (window.EMSSpin) EMSSpin.open(spinFrames(), p.title + " — " + shade, "img/");
    });
    const g = $("#gallery");
    g.addEventListener("scroll", () => { const i = Math.round(g.scrollLeft / (g.firstElementChild.offsetWidth + 8)); $$("#gdots i").forEach((d, j) => d.classList.toggle("on", i === j)); }, { passive: true });
    g.addEventListener("click", e => { if (e.target.tagName !== "IMG" || innerWidth < 900) return; $("#modal-body").innerHTML = `<img src="${e.target.src}" style="width:100%" alt="">`; open("modal"); });

    let colorHtml = "";
    if (p.options.Color) {
      colorHtml = `<fieldset class="opt"><legend>Colour <span id="color-name">${sel.Color === "Pink" ? "Blush" : sel.Color === "Brown" ? "Mocha" : sel.Color}</span></legend><div class="swatches">${p.swatches.map(s => `<button aria-pressed="${s.name === sel.Color}" data-color="${s.name}" style="background:${s.hex}" aria-label="${s.name}"></button>`).join("")}</div></fieldset>`;
    } else if (p.set && p.setImages) {
      colorHtml = `<fieldset class="opt"><legend>In the set <span id="set-name">${esc(p.shade)}</span></legend><div class="swatches">${p.swatches.map(s => `<button type="button" aria-pressed="false" data-setc="${s.name}" style="background:${s.hex}" aria-label="See the ${shadeName(s.name)} piece"></button>`).join("")}</div></fieldset>`;
    } else if (p.swatches && p.swatches.some(s => s.link)) {
      colorHtml = `<fieldset class="opt"><legend>Colour <span>${p.shade}</span></legend><div class="swatches">${p.swatches.map(s => `<a href="product.html?p=${s.link}" aria-current="${s.link === p.handle}" style="background:${s.hex}" aria-label="${s.name}"></a>`).join("")}</div></fieldset>`;
    }
    $("#buy").innerHTML = `
      <div class="eyebrow">${catName}</div>
      <h1 class="display">${esc(p.title)}</h1>
      <div class="buy__price">${money(p.price)}</div>
      <div class="installments">or 4 interest-free payments of ${money(p.price / 4)} with <b>Shop Pay</b></div>
      ${colorHtml}
      <fieldset class="opt"><legend>Size <button type="button" id="sg-open">Size guide</button></legend><div class="sizes" id="sizes">${p.options.Size.map(s => `<button type="button">${s}</button>`).join("")}</div></fieldset>
      ${p.handle === "signature-satin-robe" ? `<div class="fit-callout">This style runs small — we recommend sizing up.</div>` : ""}
      <div class="buy__actions"><button class="btn btn--block" id="add">Select a size</button><div class="shoppay" data-toast="Shop Pay express checkout appears here in the live theme">Buy with <b>shop</b></div><div class="buy__msg" id="msg"></div></div>
      <p class="lede" style="font-size:16px;margin:0 0 26px">${esc(p.lede)}</p>
      <div class="accordion">
        <details open><summary>Details</summary><div class="acc-body"><ul>${p.details.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div></details>
        <details><summary>Fit</summary><div class="acc-body">${esc(p.fit)}${p.note ? `<p style="margin:10px 0 0">${esc(p.note)}</p>` : ""}</div></details>
        <details><summary>Shipping &amp; returns</summary><div class="acc-body">${p.finalSale ? "<b>Final sale.</b> For hygiene reasons this item can’t be returned or exchanged. " : ""}See our <a href="contact.html#faq" style="text-decoration:underline">shipping &amp; returns FAQ</a>.</div></details>
      </div>`;
    const color = $("#color-name");
    $$("#buy [data-color]").forEach(b => b.addEventListener("click", () => {
      sel.Color = b.dataset.color; history.replaceState(null, "", "product.html?p=" + p.handle + "&c=" + sel.Color); $$("#buy [data-color]").forEach(x => x.setAttribute("aria-pressed", x === b)); syncSpin();
      color.textContent = sel.Color === "Pink" ? "Blush" : sel.Color === "Brown" ? "Mocha" : sel.Color;
      const idx = p.colorImages && p.colorImages[sel.Color];
      if (idx != null) { const t = [...g.children].find(im => im.getAttribute("src") === img(p.images[idx])); innerWidth < 900 ? g.scrollTo({ left: t.offsetLeft - g.offsetLeft - 20, behavior: "smooth" }) : g.prepend(t); }
    }));
    $$("#buy [data-setc]").forEach(b => b.addEventListener("click", () => {
      const on = b.getAttribute("aria-pressed") !== "true";
      $$("#buy [data-setc]").forEach(x => x.setAttribute("aria-pressed", on && x === b));
      $("#set-name").textContent = on ? shadeName(b.dataset.setc) + " · one of three" : p.shade;
      const want = img(p.images[on ? p.setImages[b.dataset.setc] : 0]);
      const t = [...g.children].find(im => im.getAttribute("src") === want);
      if (t) innerWidth < 900 ? g.scrollTo({ left: t.offsetLeft - g.offsetLeft - 20, behavior: "smooth" }) : g.prepend(t);
    }));
    $$("#sizes button").forEach(b => b.addEventListener("click", () => {
      sel.Size = b.textContent; $$("#sizes button").forEach(x => x.setAttribute("aria-pressed", x === b));
      $("#add").textContent = "Add to bag — " + money(p.price); $("#msg").textContent = "";
    }));
    $("#add").addEventListener("click", () => {
      if (!sel.Size) { $("#msg").textContent = "Please select a size"; return; }
      addToBag(p.handle, (sel.Color ? (sel.Color === "Pink" ? "Blush" : sel.Color === "Brown" ? "Mocha" : sel.Color) : p.shade) + " / " + sel.Size);
    });
    $("#sg-open").addEventListener("click", () => { $("#modal-body").innerHTML = sizeBlock(p.sizeGuide) + `<p style="margin-top:20px"><a class="link" href="size-guide.html">Full size guide</a></p>`; open("modal"); });
    syncSpin();
    const others = colorways(P.filter(x => x.handle !== p.handle).sort((a, b) => (b.category === p.category) - (a.category === p.category)));
    const sameOther = p.options.Color ? p.options.Color.filter(c => c !== sel.Color).map(c => [p, c]) : [];
    $("#related").innerHTML = [...sameOther, ...others].slice(0, 4).map(([x, c]) => card(x, { color: c })).join("");
  }

  if (page === "lookbook") {
    $("#lookbook").innerHTML = EMS_LOOKS.map((l, i) => `<figure class="reveal"><img src="${img(l.img)}" alt="${esc(l.caption)}" loading="lazy"><figcaption><small>Look 0${i + 1}</small><b>${esc(l.title)}</b><p>${esc(l.caption)}</p><div class="shop-links">${l.shop.map(h => `<a href="product.html?p=${h}">${esc(byHandle[h].title)} — ${money(byHandle[h].price)}</a>`).join("")}</div></figcaption></figure>`).join("");
  }

  if (page === "size") {
    const show = k => { $("#size-card").innerHTML = sizeBlock(k); $$(".tabs .chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.k === k)); };
    $$(".tabs .chip").forEach(c => c.addEventListener("click", () => { show(c.dataset.k); history.replaceState(null, "", "#" + c.dataset.k); }));
    show(SIZE[location.hash.slice(1)] ? location.hash.slice(1) : "tee");
  }

  if (page === "contact") {
    $("#contact-form").addEventListener("submit", e => { e.preventDefault(); e.target.innerHTML = `<p class="h3" style="font-style:italic">Thank you. We'll be in touch shortly.</p><p class="muted">Preview only: in the live theme this sends to your Shopify inbox.</p>`; });
  }

  /* ---------- reveal on scroll ---------- */
  function reveal() {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal:not(.in)").forEach(el => io.observe(el));
  }
  reveal();
  const fitWide = im => { if (im.naturalWidth > im.naturalHeight * 1.15) im.classList.add("wide"); };
  document.addEventListener("load", e => { if (e.target.tagName === "IMG") fitWide(e.target); }, true);
  $$("img").forEach(im => im.complete && fitWide(im));
  window.EMS = { P, byHandle, $, $$, money, img, esc, ICON, open, closeAll, toast, addToBag, renderBag, card, SIZE, reveal, page };
})();
