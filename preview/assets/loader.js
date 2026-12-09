/* Eat My Sexy loading screen: "the Kiss", a satin-blush chomper with glossy lips, a satin bow and
   a scalloped lace trim, eats the logo from left to right.
   Plays on every homepage load and on the first page of a visit elsewhere. Tap to skip.
   Add ?intro to any page to replay it. Respects "reduce motion". */
(function () {
  const forced = /[?&]intro/.test(location.search);
  const home = document.body.dataset.page === "home";
  let seen = false; try { seen = sessionStorage.getItem("ems-intro") === "1"; sessionStorage.setItem("ems-intro", "1"); } catch (e) {}
  if (!forced && !home && seen) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const KISS = `<svg viewBox="-56 -62 112 112" aria-hidden="true">
    <defs>
      <radialGradient id="ksat" gradientUnits="userSpaceOnUse" cx="-12" cy="-16" r="62"><stop offset="0" stop-color="#fbe3e6"/><stop offset=".55" stop-color="#eab4bc"/><stop offset="1" stop-color="#c98791"/></radialGradient>
      <linearGradient id="klip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d43a62"/><stop offset="1" stop-color="#8e0f33"/></linearGradient>
      <clipPath id="kbot"><path d="M-40 0A40 40 0 0 0 40 0Z"/></clipPath>
    </defs>
    <g class="k-top">
      <path d="M-40 0A40 40 0 0 1 40 0Z" fill="url(#ksat)"/>
      <path d="M-40 0A40 40 0 0 1 40 0" fill="none" stroke="rgba(20,16,17,.12)" stroke-width="1"/>
      <ellipse cx="-12" cy="-24" rx="13" ry="7" fill="#fff" opacity=".35" transform="rotate(-25 -12 -24)"/>
      <path d="M6 -2 Q24 -12 41 -1 Q24 -5 6 -2Z" fill="url(#klip)"/>
      <path d="M14 -6 Q22 -9 30 -6" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".75"/>
      <path d="M6 -20 Q13 -25 20 -20" stroke="#141011" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <path d="M8 -21 l-2 -5 M12 -23 l-1 -6 M16 -23 l1 -6 M19 -21 l3 -5" stroke="#141011" stroke-width="1.5" stroke-linecap="round"/>
      <g transform="translate(-4 -41) rotate(-12)">
        <path d="M0 0 L-13 -8 Q-16 0 -13 8Z M0 0 L13 -8 Q16 0 13 8Z" fill="#141011"/>
        <path d="M-1 2 L-6 13 M1 2 L6 13" stroke="#141011" stroke-width="2.2" stroke-linecap="round"/>
        <circle r="3.4" fill="#b39064"/>
      </g>
    </g>
    <g class="k-bot">
      <path d="M-40 0A40 40 0 0 0 40 0Z" fill="url(#ksat)"/>
      <g clip-path="url(#kbot)">
        <path d="M-44 30 Q-38 23 -32 30 Q-26 23 -20 30 Q-14 23 -8 30 Q-2 23 4 30 Q10 23 16 30 Q22 23 28 30 Q34 23 40 30 L44 48 L-44 48Z" fill="#fbf8f4"/>
        <path d="M-44 30 Q-38 23 -32 30 Q-26 23 -20 30 Q-14 23 -8 30 Q-2 23 4 30 Q10 23 16 30 Q22 23 28 30 Q34 23 40 30" fill="none" stroke="#e3b8be" stroke-width="1.3"/>
        <circle cx="-26" cy="36" r="1.3" fill="#e3b8be"/><circle cx="-2" cy="36" r="1.3" fill="#e3b8be"/><circle cx="22" cy="36" r="1.3" fill="#e3b8be"/>
      </g>
      <path d="M-40 0A40 40 0 0 0 40 0" fill="none" stroke="rgba(20,16,17,.12)" stroke-width="1"/>
      <path d="M6 2 Q24 14 41 1 Q24 5 6 2Z" fill="url(#klip)"/>
      <path d="M16 8 Q24 10 31 7" stroke="#fff" stroke-width="1.4" stroke-linecap="round" fill="none" opacity=".55"/>
    </g>
  </svg>`;

  const el = document.createElement("div");
  el.className = "intro";
  el.setAttribute("role", "status");
  el.setAttribute("aria-label", "Loading Eat My Sexy");
  el.innerHTML = `<div class="intro__stage">
      <div class="intro__ghost"></div>
      <div class="intro__logo"></div>
      <div class="intro__kiss">${KISS}</div>
      <div class="intro__crumbs"></div>
    </div>
    <div class="intro__tag">Soft &middot; Spoiled &middot; Sexy</div>
    <button class="intro__skip" type="button">Skip</button>`;
  document.body.prepend(el);
  document.documentElement.classList.add("intro-on");

  const stage = el.querySelector(".intro__stage"), logo = el.querySelector(".intro__logo"), kiss = el.querySelector(".intro__kiss");
  const top = el.querySelector(".k-top"), bot = el.querySelector(".k-bot"), crumbs = el.querySelector(".intro__crumbs");
  let done = false, loaded = document.readyState === "complete";
  addEventListener("load", () => { loaded = true; });

  function finish() {
    if (done) return; done = true;
    el.classList.add("out");
    setTimeout(() => { el.remove(); document.documentElement.classList.remove("intro-on"); }, 750);
  }
  el.querySelector(".intro__skip").addEventListener("click", finish);
  el.addEventListener("click", e => { if (e.target === el) finish(); });

  if (reduce) { el.classList.add("still"); setTimeout(finish, 900); return; }

  const EAT = 2000, ENTER = 350, EXIT = 450;
  let t0 = null, lastCrumb = 0;
  function frame(t) {
    if (done) return;
    if (t0 === null) t0 = t;
    const e = t - t0, W = stage.clientWidth, K = kiss.clientWidth;
    // x of the kiss's mouth, from just left of the logo to just past its right edge
    const p = Math.min(1, Math.max(0, (e - ENTER) / EAT));
    const ease = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const startX = -K * .9, endX = W + K * .15;
    let x = startX + (endX - startX) * (e < ENTER ? 0 : ease);
    if (e < ENTER) x = startX - (1 - e / ENTER) * K * .6;
    if (e > ENTER + EAT) x = endX + ((e - ENTER - EAT) / EXIT) * K * 1.6;
    kiss.style.transform = `translate(${x}px, -50%)`;
    const mouth = x + K * .82;
    logo.style.clipPath = `inset(-20% 0 -20% ${Math.max(0, Math.min(100, mouth / W * 100))}%)`;
    const a = 30 * Math.abs(Math.sin(e / 1000 * Math.PI * 7));
    top.setAttribute("transform", `rotate(${-a})`); bot.setAttribute("transform", `rotate(${a})`);
    if (mouth > 0 && mouth < W && e - lastCrumb > 70) {
      lastCrumb = e;
      const c = document.createElement("i");
      c.style.left = mouth + "px"; c.style.top = (40 + Math.random() * 20) + "%";
      c.style.setProperty("--dx", (-20 - Math.random() * 50) + "px"); c.style.setProperty("--dy", (Math.random() * 60 - 30) + "px");
      crumbs.appendChild(c); setTimeout(() => c.remove(), 700);
    }
    if (e > ENTER + EAT + EXIT) {
      el.classList.add("eaten");
      if (loaded) { setTimeout(finish, 380); return; }
      if (e > 9000) { finish(); return; }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
