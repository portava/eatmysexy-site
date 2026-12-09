/* Eat My Sexy 360° viewer.
   - With 2 frames (front + back photos): a 3D turn you can drag, swipe or auto-spin.
   - With more frames (e.g. 24 or 36 turntable shots, in order): a true 360° spin that scrubs through the frames.
   Usage: EMSSpin.open(["front.jpg", "back.jpg"], "Product name", "img/") */
(function () {
  const el = document.createElement("div");
  el.className = "spin";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.setAttribute("aria-label", "360 degree view");
  el.innerHTML = `
    <div class="spin__top">
      <div><div class="eyebrow eyebrow--gold">360&deg; view</div><div class="spin__title"></div></div>
      <button class="icon-btn spin__close" aria-label="Close 360 view"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="spin__stage" tabindex="0" aria-label="Drag or use the arrow keys to rotate">
      <div class="spin__card">
        <div class="spin__face spin__face--front"><i class="spin__sheen"></i></div>
        <div class="spin__face spin__face--back"><i class="spin__sheen"></i></div>
      </div>
      <div class="spin__shadow"></div>
      <div class="spin__hint"><svg viewBox="0 0 48 24"><path d="M6 12h36M6 12l6-6M6 12l6 6M42 12l-6-6M42 12l-6 6"/></svg>Drag to rotate</div>
    </div>
    <div class="spin__bottom">
      <div class="spin__controls">
        <button class="icon-btn" data-step="-45" aria-label="Rotate left"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>
        <div class="spin__dial" aria-hidden="true"><i></i></div>
        <button class="icon-btn" data-step="45" aria-label="Rotate right"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
      </div>
      <div class="spin__views">
        <button data-view="0">Front</button><span class="spin__deg">0&deg;</span><button data-view="180">Back</button>
        <button data-auto aria-pressed="true">Auto-spin</button>
      </div>
    </div>`;
  document.body.appendChild(el);

  const $ = s => el.querySelector(s);
  const stage = $(".spin__stage"), card = $(".spin__card"), front = $(".spin__face--front"), back = $(".spin__face--back");
  const shadow = $(".spin__shadow"), dial = $(".spin__dial i"), deg = $(".spin__deg"), hint = $(".spin__hint"), autoBtn = $("[data-auto]");
  const sheens = el.querySelectorAll(".spin__sheen");
  let frames = [], angle = 0, vel = 0, target = null, auto = true, dragging = false, lastX = 0, lastMoveT = 0, raf = 0, lastT = 0, lastFocus = null;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setAuto(on) { auto = on; autoBtn.setAttribute("aria-pressed", on); }

  function render() {
    const a = ((angle % 360) + 360) % 360;
    if (frames.length === 2) {
      // turntable feel: each side turns up to ~55deg, then cross-fades into the other side
      const wrap = x => ((x + 180) % 360 + 360) % 360 - 180;
      const fa = wrap(angle), ba = wrap(angle - 180);
      const vis = x => { const t = Math.min(1, Math.max(0, (Math.abs(x) - 58) / 64)); return 1 - t * t * (3 - 2 * t); };
      const tf = x => `rotateY(${x * 0.62}deg) scale(${1 - Math.abs(Math.sin(x * Math.PI / 180)) * 0.04})`;
      front.style.transform = tf(fa); front.style.opacity = vis(fa);
      back.style.transform = tf(ba); back.style.opacity = vis(ba);
      const c = Math.abs(Math.cos(angle * Math.PI / 180));
      shadow.style.transform = `translateX(-50%) scaleX(${0.7 + 0.3 * c})`;
      const shift = Math.sin(angle * Math.PI / 180) * 70;
      sheens.forEach(s => { s.style.transform = `translateX(${shift}%)`; s.style.opacity = 0.2 + 0.5 * (1 - c); });
    } else if (frames.length > 2) {
      const i = Math.round(a / 360 * frames.length) % frames.length;
      if (front.dataset.i !== String(i)) { front.style.backgroundImage = `url("${frames[i]}")`; front.dataset.i = i; }
    }
    dial.style.left = (a / 360 * 100) + "%";
    deg.textContent = Math.round(a) + "°";
    const showingFront = a < 90 || a > 270;
    el.querySelector('[data-view="0"]').setAttribute("aria-pressed", showingFront);
    el.querySelector('[data-view="180"]').setAttribute("aria-pressed", !showingFront);
  }

  function loop(t) {
    const dt = Math.min(0.05, (t - (lastT || t)) / 1000); lastT = t;
    if (!dragging) {
      if (target !== null) { angle += (target - angle) * Math.min(1, dt * 7); if (Math.abs(target - angle) < 0.2) { angle = target; target = null; } }
      else if (Math.abs(vel) > 2) { angle += vel * dt; vel *= Math.pow(0.05, dt); }
      else if (auto && !reduce) { angle += 28 * dt; }
    }
    render();
    raf = requestAnimationFrame(loop);
  }

  function goTo(view) {
    const a = ((angle % 360) + 360) % 360;
    let d = view - a; if (d > 180) d -= 360; if (d < -180) d += 360;
    target = angle + d; vel = 0; setAuto(false);
  }

  stage.addEventListener("pointerdown", e => {
    dragging = true; setAuto(false); target = null; vel = 0; lastX = e.clientX; lastMoveT = performance.now();
    stage.setPointerCapture(e.pointerId); hint.classList.add("gone");
  });
  stage.addEventListener("pointermove", e => {
    if (!dragging) return;
    const now = performance.now(), dx = e.clientX - lastX, dt = Math.max(1, now - lastMoveT) / 1000;
    const k = 360 / Math.max(320, stage.clientWidth * 0.9);
    angle += dx * k; vel = vel * 0.6 + (dx * k / dt) * 0.4; lastX = e.clientX; lastMoveT = now;
  });
  const end = () => { if (!dragging) return; dragging = false; if (performance.now() - lastMoveT > 80) vel = 0; };
  stage.addEventListener("pointerup", end); stage.addEventListener("pointercancel", end);

  el.addEventListener("click", e => {
    const s = e.target.closest("[data-step]"); if (s) { setAuto(false); target = (target ?? angle) + Number(s.dataset.step); vel = 0; hint.classList.add("gone"); }
    const v = e.target.closest("[data-view]"); if (v) goTo(Number(v.dataset.view));
    if (e.target.closest("[data-auto]")) { target = null; vel = 0; setAuto(!auto); }
    if (e.target.closest(".spin__close")) close();
  });
  addEventListener("keydown", e => {
    if (!el.classList.contains("on")) return;
    if (e.key === "Escape") { e.stopPropagation(); close(); }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); setAuto(false); vel = 0; target = (target ?? angle) + (e.key === "ArrowLeft" ? -30 : 30); }
  }, true);

  function open(list, title, base = "") {
    frames = list.map(f => base + f);
    frames.forEach(src => { const i = new Image(); i.src = src; });
    el.classList.toggle("is-frames", frames.length > 2);
    front.style.backgroundImage = `url("${frames[0]}")`; front.dataset.i = 0;
    back.style.backgroundImage = frames.length === 2 ? `url("${frames[1]}")` : "none";
    $(".spin__title").textContent = title || "";
    angle = -18; vel = 0; target = null; setAuto(true); hint.classList.remove("gone");
    lastFocus = document.activeElement;
    el.classList.add("on"); document.body.style.overflow = "hidden";
    lastT = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    setTimeout(() => stage.focus(), 60);
  }
  function close() {
    el.classList.remove("on"); document.body.style.overflow = "";
    cancelAnimationFrame(raf); lastFocus?.focus?.();
  }
  window.EMSSpin = { open, close };
})();
