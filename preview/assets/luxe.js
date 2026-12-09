/* Eat My Sexy preview: flagship-store features.
   Predictive search, mega menu, wishlist, fit finder, sticky buy bar, shop-the-look hotspots,
   recently viewed and a rotating announcement. In the Shopify theme these map to the Predictive
   Search API, menus, customer metafields (or a wishlist app) and theme sections. */
(function () {
  const E = window.EMS; if (!E) return;
  const { P, byHandle, $, $$, money, img, esc, ICON, open, closeAll, toast, card, SIZE, reveal, page } = E;
  const store = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const shadeOf = c => c === "Pink" ? "Blush" : c === "Brown" ? "Mocha" : c;

  /* ---------- rotating announcement ---------- */
  const ann = $(".announce");
  if (ann) {
    const msgs = [ann.innerHTML,
      `Find your size in seconds &nbsp;&middot;&nbsp; <a href="size-guide.html">Fit finder</a>`,
      `The Signature Robe, in blush, black &amp; white &nbsp;&middot;&nbsp; <a href="product.html?p=signature-satin-robe">Discover</a>`];
    let i = 0;
    setInterval(() => { ann.classList.add("fade"); setTimeout(() => { i = (i + 1) % msgs.length; ann.innerHTML = msgs[i]; ann.classList.remove("fade"); }, 450); }, 5200);
  }

  /* ---------- mega menu (desktop) ---------- */
  const hdr = $("#hdr"), mainNav = $('#hdr .nav[aria-label="Main"]');
  if (hdr && mainNav) {
    hdr.insertAdjacentHTML("beforeend", `<div class="mega" id="mega"><div class="wrap mega__grid">
      <div><div class="eyebrow eyebrow--gold">Shop</div><ul>
        <li><a href="shop.html">Shop all <small>${P.length}</small></a></li>
        <li><a href="shop.html?c=tops">Tops <small>${P.filter(p => p.category === "tops").length}</small></a></li>
        <li><a href="shop.html?c=robes">Robes <small>${P.filter(p => p.category === "robes").length}</small></a></li>
        <li><a href="shop.html?c=intimates">Intimates <small>${P.filter(p => p.category === "intimates").length}</small></a></li></ul></div>
      <div><div class="eyebrow eyebrow--gold">The house</div><ul class="mega__small">
        <li><a href="lookbook.html">Lookbook</a></li><li><a href="about.html">Our story</a></li>
        <li><a href="size-guide.html">Size guide &amp; fit finder</a></li><li><a href="contact.html">Client care</a></li></ul></div>
      <a class="mega__tile" href="product.html?p=signature-satin-robe"><img src="img/robe-3.jpg" alt=""><span><small>The icon</small>Signature Satin Robe</span></a>
      <a class="mega__tile" href="shop.html?c=tops"><img src="img/model-tee-pink.jpg" alt=""><span><small>Everyday</small>The Baby Tees</span></a>
    </div></div>`);
    const mega = $("#mega"); let t;
    const show = () => { clearTimeout(t); if (innerWidth < 900) return; hdr.classList.add("solid", "mega-on"); };
    const hide = () => { t = setTimeout(() => { hdr.classList.remove("mega-on"); dispatchEvent(new Event("scroll")); }, 160); };
    $$("a", mainNav).forEach(a => { a.addEventListener("mouseenter", show); a.addEventListener("focus", show); });
    mega.addEventListener("mouseenter", show);
    hdr.addEventListener("mouseleave", hide);
    $$(".tools > *", hdr).forEach(x => x.addEventListener("mouseenter", hide));
    addEventListener("keydown", e => { if (e.key === "Escape") hide(); });
  }

  /* ---------- predictive search ---------- */
  document.body.insertAdjacentHTML("beforeend", `<div class="search" id="search" role="dialog" aria-modal="true" aria-label="Search">
    <div class="wrap search__bar">${ICON.search}<input id="q" type="search" placeholder="Search robes, tees, intimates…" autocomplete="off" aria-label="Search the collection"><button class="search__close" data-close-search>Close</button></div>
    <div class="wrap search__body">
      <aside class="search__side"><div class="eyebrow">Popular searches</div><div class="search__pop">${["Satin robe", "Baby tee", "Blush", "Thong", "Black", "Trio"].map(w => `<button data-term="${w}">${w}</button>`).join("")}</div>
        <div class="eyebrow" style="margin-top:34px">Collections</div><div class="search__cols"><a href="shop.html?c=tops">Tops</a><a href="shop.html?c=robes">Robes</a><a href="shop.html?c=intimates">Intimates</a><a href="lookbook.html">Lookbook</a></div></aside>
      <div><div class="search__head"><span class="eyebrow" id="s-label">Trending now</span><a class="link" id="s-all" href="shop.html">View all</a></div><div class="search__results" id="sresults"></div></div>
    </div></div>`);
  const S = $("#search"), q = $("#q"), R = $("#sresults");
  const hay = p => [p.title, p.shade, p.category, ...(p.options.Color || []), ...(p.swatches || []).filter(s => !s.link || s.link === p.handle).map(s => s.name), p.category === "intimates" ? "panty panties underwear seamless" : "", p.category === "robes" ? "satin silk loungewear" : "", p.category === "tops" ? "tee t-shirt shirt top" : ""].join(" ").toLowerCase().replace(/pink/g, "pink blush").replace(/brown/g, "brown mocha");
  const mark = (txt, terms) => terms.reduce((h, w) => h.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>"), esc(txt));
  function runSearch() {
    const v = q.value.trim().toLowerCase(), terms = v.split(/\s+/).filter(Boolean);
    let list = terms.length ? P.filter(p => terms.every(w => hay(p).includes(w.replace(/s$/, "")))) : ["signature-satin-robe", "soft-spoiled-sexy-fitted-baby-tee-pink", "eat-my-sexy-fitted-baby-tee-black", "the-brief-trio"].map(h => byHandle[h]);
    $("#s-label").textContent = terms.length ? `${list.length} ${list.length === 1 ? "piece" : "pieces"} for “${q.value.trim()}”` : "Trending now";
    R.innerHTML = list.length ? list.map(p => `<a class="sres" href="product.html?p=${p.handle}"><img src="${img(p.images[0])}" alt=""><b>${mark(p.title, terms)}</b><small>${mark(p.shade, terms)}</small><span>${money(p.price)}</span></a>`).join("")
      : `<p class="search__none">Nothing matches “${esc(q.value.trim())}”. Try <button data-term="robe">robe</button> or <button data-term="blush">blush</button>.</p>`;
  }
  const openSearch = () => { closeAll(); S.classList.add("on"); document.body.style.overflow = "hidden"; runSearch(); setTimeout(() => q.focus(), 80); };
  const closeSearch = () => { S.classList.remove("on"); document.body.style.overflow = ""; };
  q.addEventListener("input", runSearch);
  q.addEventListener("keydown", e => { if (e.key === "Enter") { const a = $(".sres", R); if (a) location.href = a.href; } });
  document.addEventListener("click", e => {
    if (e.target.closest("[data-search]")) { e.preventDefault(); openSearch(); }
    if (e.target.closest("[data-close-search]") || e.target === S) closeSearch();
    const t = e.target.closest("[data-term]"); if (t) { q.value = t.dataset.term; runSearch(); q.focus(); }
  });
  addEventListener("keydown", e => {
    if (e.key === "Escape" && S.classList.contains("on")) closeSearch();
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if ((e.key === "/" && !typing) || (e.key === "k" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); openSearch(); }
  });

  /* ---------- wishlist ---------- */
  const WK = "ems-saved";
  document.body.insertAdjacentHTML("beforeend", `<aside class="drawer drawer--right" id="saved" aria-label="Wishlist">
    <div class="drawer__head"><span class="eyebrow">Wishlist</span><button class="icon-btn" data-close aria-label="Close wishlist">${ICON.close}</button></div>
    <div class="drawer__body" id="saved-body"></div></aside>`);
  function syncHearts() {
    const s = store(WK, []);
    $$("[data-heart]").forEach(b => { const v = String(s.includes(b.dataset.heart)); if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v); });
    $$(".saved-count").forEach(c => { if (c.dataset.n !== String(s.length)) { c.textContent = s.length; c.dataset.n = s.length; } });
  }
  function renderSaved() {
    const s = store(WK, []).filter(h => byHandle[h]), body = $("#saved-body");
    body.innerHTML = s.length ? s.map(h => { const p = byHandle[h]; return `<div class="line-item"><a href="product.html?p=${h}"><img src="${img(p.images[0])}" alt=""></a><div><h4>${esc(p.title)}</h4><div class="meta">${esc(p.shade)}</div><button class="link" style="margin-top:14px" data-quick="${h}">Add to bag</button></div><div style="display:grid;justify-items:end;gap:10px"><span>${money(p.price)}</span><button class="remove" data-heart="${h}">Remove</button></div></div>`; }).join("")
      + `<p class="fineprint" style="margin:22px 0">Your wishlist is saved on this device. In the live store it follows your account.</p>`
      : `<div class="bag-empty"><p>Nothing saved yet.</p><span class="muted" style="display:block;margin:-12px 0 28px">Tap the heart on any piece to keep it here.</span><a class="btn" href="shop.html">Discover the collection</a></div>`;
  }
  document.addEventListener("click", e => {
    const h = e.target.closest("[data-heart]");
    if (h) {
      e.preventDefault(); const s = store(WK, []), id = h.dataset.heart, on = !s.includes(id);
      save(WK, on ? [...s, id] : s.filter(x => x !== id)); syncHearts();
      if ($("#saved").classList.contains("on")) renderSaved();
      else toast(on ? "Saved to your wishlist" : "Removed from your wishlist");
      if (on) h.classList.add("pop"), setTimeout(() => h.classList.remove("pop"), 500);
    }
    if (e.target.closest('[data-open="saved"]')) renderSaved();
  }, true);
  new MutationObserver(syncHearts).observe(document.body, { childList: true, subtree: true });
  syncHearts();

  /* ---------- shop-the-look hotspots (home campaign) ---------- */
  const SPOTS = { "model-tee-black.jpg": ["eat-my-sexy-fitted-baby-tee-black", 76, 50], "model-tee-pink.jpg": ["soft-spoiled-sexy-fitted-baby-tee-pink", 70, 58] };
  $$(".campaign figure").forEach(f => {
    const im = $("img", f); const spot = im && SPOTS[im.getAttribute("src").split("/").pop()]; if (!spot) return;
    const p = byHandle[spot[0]]; f.classList.add("has-spot");
    f.insertAdjacentHTML("beforeend", `<button class="hotspot" style="left:${spot[1]}%;top:${spot[2]}%" aria-label="Shop ${esc(p.title)}"><i></i></button>
      <div class="hotspot__pop"><img src="${img(p.images[0])}" alt=""><div><small>In this look</small><b>${esc(p.title)}</b><span>${esc(p.shade)} &middot; ${money(p.price)}</span></div><a class="btn" href="product.html?p=${p.handle}">Shop</a></div>`);
    $(".hotspot", f).addEventListener("click", e => { e.preventDefault(); f.classList.toggle("spot-on"); });
  });

  /* ---------- product page: save, fit finder, sticky bar, recently viewed ---------- */
  if (page === "product") {
    const p = byHandle[new URLSearchParams(location.search).get("p")] || P[0];
    const recent = store("ems-recent", []).filter(h => h !== p.handle);
    save("ems-recent", [p.handle, ...recent].slice(0, 8));

    const actions = $(".buy__actions");
    $("#add").insertAdjacentHTML("afterend", `<button class="btn btn--ghost save-btn" data-heart="${p.handle}" aria-pressed="false">${ICON.heart}<span>Save to wishlist</span></button>`);
    syncHearts();

    const sg = SIZE[p.sizeGuide];
    if (sg && sg.rows.length) {
      $("#sg-open").insertAdjacentHTML("beforebegin", `<button type="button" id="ff-open" class="ff-link">Find my size</button>`);
      $("#ff-open").addEventListener("click", () => fitFinder(p, sg));
    }

    document.body.insertAdjacentHTML("beforeend", `<div class="sticky-buy" id="sticky"><div class="wrap sticky-buy__row">
      <img src="${img(p.images[0])}" alt=""><div class="sticky-buy__t"><b>${esc(p.title)}</b><span id="st-meta">${money(p.price)}</span></div>
      <button class="btn" id="st-add">Select a size</button></div></div>`);
    const st = $("#sticky");
    const syncSticky = () => {
      const size = $("#sizes [aria-pressed='true']"), col = $("#buy [data-color][aria-pressed='true']");
      $("#st-meta").textContent = [col ? shadeOf(col.dataset.color) : p.shade, size && size.textContent, money(p.price)].filter(Boolean).join(" · ");
      $("#st-add").textContent = size ? "Add to bag" : "Select a size";
    };
    $("#buy").addEventListener("click", () => setTimeout(syncSticky, 0)); syncSticky();
    $("#st-add").addEventListener("click", () => {
      if ($("#sizes [aria-pressed='true']")) $("#add").click();
      else { $("#sizes").scrollIntoView({ behavior: "smooth", block: "center" }); $("#sizes").classList.add("nudge"); setTimeout(() => $("#sizes").classList.remove("nudge"), 900); }
    });
    const onSc = () => { const past = actions.getBoundingClientRect().bottom < 0; st.classList.toggle("on", past); document.body.classList.toggle("has-sticky", past); };
    addEventListener("scroll", onSc, { passive: true }); addEventListener("resize", onSc); onSc();

    recentRow(recent, "Recently viewed", $(".section--paper"));
  }
  if (page === "shop") recentRow(store("ems-recent", []), "Recently viewed", null);

  function recentRow(list, title, before) {
    list = list.filter(h => byHandle[h]).slice(0, 4); if (!list.length) return;
    const html = `<section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">For you</div><h2 class="h2">${title.replace("viewed", "<em>viewed</em>")}</h2></div></div><div class="grid">${list.map(h => card(byHandle[h])).join("")}</div></div></section>`;
    before ? before.insertAdjacentHTML("afterend", html) : $("main").insertAdjacentHTML("beforeend", html);
    reveal(); syncHearts();
  }

  /* ---------- fit finder ---------- */
  function fitFinder(p, sg) {
    let unit = "in";
    $("#modal-body").innerHTML = `<div class="eyebrow eyebrow--gold">Fit finder</div><h3 class="h3" style="margin:12px 0 6px">Your size in ${p.category === "robes" ? "the robe" : "this piece"}</h3>
      <p class="muted" style="margin:0 0 26px;font-size:14px">Two quick answers. We compare them with the garment measurements in our size chart.</p>
      <div class="ff"><label class="ff__q"><span>1. Your bust, at the fullest point</span>
        <div class="ff__in"><input id="ff-bust" type="number" inputmode="decimal" min="20" max="160" step="0.5" placeholder="${p.category === "robes" ? "38" : "34"}"><div class="unit-toggle"><button aria-pressed="true" data-ffu="in">in</button><button aria-pressed="false" data-ffu="cm">cm</button></div></div></label>
        <div class="ff__q"><span>2. How do you like it to fit?</span><div class="sizes ff__fit">${["Close", "True to size", "Relaxed"].map((f, i) => `<button aria-pressed="${i === 1}" data-fit="${i}">${f}</button>`).join("")}</div></div>
        <div class="ff__out" id="ff-out" aria-live="polite"></div></div>`;
    open("modal");
    const box = $("#modal-body"), out = $("#ff-out");
    const calc = () => {
      let bust = parseFloat($("#ff-bust").value); const fit = +$("[data-fit][aria-pressed='true']", box).dataset.fit;
      if (!bust) { out.innerHTML = ""; return; }
      if (unit === "cm") bust /= 2.54;
      if (bust < 24 || bust > 60) { out.innerHTML = `<p class="muted">That looks outside our range. Check the number and the unit.</p>`; return; }
      const need = p.category === "robes" ? bust + [3, 6, 9][fit] : bust * [0.86, 0.92, 0.99][fit];
      const avail = p.options.Size, rows = sg.rows.filter(r => avail.includes(r[0]));
      let pick = rows.find(r => r[1] >= need), note = "";
      if (!pick) { pick = rows[rows.length - 1]; note = "This is our largest size and may feel snug. Message us and we'll help."; }
      else if (rows.indexOf(pick) === 0 && rows[0][1] - need > 3) note = "Our smallest size may feel roomy on you.";
      const gap = pick[1] - bust, gtxt = (Math.abs(gap) * (unit === "cm" ? 2.54 : 1)).toFixed(1) + (unit === "cm" ? " cm" : "″");
      out.innerHTML = `<div class="ff__result"><div><small>We recommend</small><b>${pick[0]}</b></div>
        <p>Garment chest ${unit === "cm" ? (pick[1] * 2.54).toFixed(1) + " cm" : pick[1] + "″"}, ${gap >= 0 ? gtxt + " more than" : gtxt + " less than"} your bust${p.category === "robes" ? ", leaving room to wrap" : ", which the stretch fabric is made for"}. ${note}</p>
        ${$("#sizes") ? `<button class="btn btn--block" id="ff-use">Select size ${pick[0]}</button>` : `<a class="btn btn--block" href="product.html?p=${p.handle}">Shop the ${esc(sg.name)}</a>`}</div>
        <p class="muted" style="font-size:12px;margin:14px 0 0">A guide based on the size chart, not a guarantee.${p.finalSale ? " This item is final sale." : ""}</p>`;
      $("#ff-use") && $("#ff-use").addEventListener("click", () => { const b = $$("#sizes button").find(x => x.textContent === pick[0]); closeAll(); b && b.click(); toast("Size " + pick[0] + " selected"); });
    };
    box.addEventListener("input", calc);
    box.addEventListener("click", e => {
      const f = e.target.closest("[data-fit]"); if (f) { $$("[data-fit]", box).forEach(x => x.setAttribute("aria-pressed", x === f)); calc(); }
      const u = e.target.closest("[data-ffu]");
      if (u && u.dataset.ffu !== unit) { const i = $("#ff-bust"); if (i.value) i.value = (unit === "in" ? i.value * 2.54 : i.value / 2.54).toFixed(1); unit = u.dataset.ffu; $$("[data-ffu]", box).forEach(x => x.setAttribute("aria-pressed", x === u)); calc(); }
    });
    setTimeout(() => $("#ff-bust").focus(), 120);
  }

  /* size guide page: a fit-finder entry point per garment */
  if (page === "size") {
    const card0 = $("#size-card");
    const add = () => {
      if ($("#ff-page")) return;
      const k = ($(".tabs .chip[aria-pressed='true']") || {}).dataset?.k; const sg = SIZE[k]; if (!sg || !sg.rows.length) return;
      const prod = { tee: "eat-my-sexy-fitted-baby-tee-black", tank: "soft-spoiled-sexy-fitted-tank-pink", robe: "signature-satin-robe" }[k];
      card0.insertAdjacentHTML("afterbegin", `<button class="btn ff-page" id="ff-page">Find my size</button>`);
      $("#ff-page").addEventListener("click", () => fitFinder(byHandle[prod], sg));
    };
    new MutationObserver(add).observe(card0, { childList: true }); add();
  }
})();
