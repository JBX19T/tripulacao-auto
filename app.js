(function () {
  const CFG = window.TRIP_CONFIG, CARS = window.TRIP_CARS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dots = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const fmt = (n) => dots(n) + " Kz";
  const showroom = (c) => `assets/showroom/${c.showroom}.jpg`;
  const ilus = (c) => !c.capaReal; // capa real = foto verdadeira, sem etiqueta «ilustrativa»
  const capaAlt = (c) => (ilus(c) ? `${name(c)}, imagem ilustrativa` : `${name(c)}, foto de capa`);
  const photo = (c, i) => `assets/carros/${c.pasta}/${i}.jpg`;
  const name = (c) => `${c.marca} ${c.modelo}`;
  const wa = (msg, num) => `https://wa.me/${(num || CFG.whatsapp || "").replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;

  function bindLinks(root = document) {
    $$("[data-wa]", root).forEach((a) => { a.href = wa(a.dataset.wa || "Olá! Vim pelo site da Tripulação Auto.", a.dataset.num); a.target = "_blank"; a.rel = "noopener"; });
    ["tiktok", "instagram", "facebook"].forEach((k) => {
      $$(`[data-${k}]`, root).forEach((a) => { if (CFG[k]) { a.href = CFG[k]; a.target = "_blank"; a.rel = "noopener"; } });
    });
  }

  /* ---------- entrada ---------- */
  const curtain = $("#curtain");
  function start() { document.body.classList.add("ready"); }
  if (reduce || sessionStorage.getItem("ta-intro")) {
    curtain.classList.add("gone"); start();
  } else {
    sessionStorage.setItem("ta-intro", "1");
    setTimeout(() => { curtain.classList.add("go"); setTimeout(start, 350); setTimeout(() => curtain.classList.add("gone"), 1200); }, 900);
  }

  /* ---------- aparecer ao rolar + números ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$("[data-count]", e.target).forEach(countUp);
      if (e.target.matches("[data-count]")) countUp(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: .12, rootMargin: "0px 0px -6% 0px" }) : null;
  function watch(el) { if (io) io.observe(el); else el.classList.add("in"); }
  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const to = +el.dataset.count;
    if (reduce) { el.firstChild.nodeValue = dots(to); return; }
    const t0 = performance.now(), dur = 1100;
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.firstChild.nodeValue = dots(Math.round(to * e));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  $$(".rv").forEach(watch);

  /* ---------- herói: showroom a rodar ---------- */
  const frame = $("#heroFrame"), cap = $("#heroCap"), dotsEl = $("#heroDots");
  frame.innerHTML = CARS.map((c, i) => `<img src="${showroom(c)}" alt="${capaAlt(c)}" ${i ? 'loading="lazy"' : ""}>`).join("");
  dotsEl.innerHTML = CARS.map(() => "<i></i>").join("");
  let hi = -1, timer;
  function hero(i) {
    hi = (i + CARS.length) % CARS.length;
    $$("img", frame).forEach((im, k) => im.classList.toggle("on", k === hi));
    $$("i", dotsEl).forEach((d, k) => { d.classList.remove("on"); if (k === hi) { void d.offsetWidth; d.classList.add("on"); } });
    cap.textContent = `${name(CARS[hi])} · ${fmt(CARS[hi].preco)}`;
    clearTimeout(timer);
    if (!reduce) timer = setTimeout(() => hero(hi + 1), 4500);
  }
  hero(0);
  $$("i", dotsEl).forEach((d, k) => { d.style.cursor = "pointer"; d.addEventListener("click", () => hero(k)); });
  // pequeno efeito de profundidade ao rolar
  if (!reduce) {
    let tick = false;
    addEventListener("scroll", () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => { frame.style.transform = `translateY(${Math.min(scrollY, 700) * -.06}px)`; tick = false; });
    }, { passive: true });
  }

  /* ---------- cabeçalho ---------- */
  const top = $("#top"); let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    top.classList.toggle("scrolled", y > 8);
    top.classList.toggle("hide", y > lastY && y > 320 && !$("#nav").classList.contains("open"));
    lastY = y;
  }, { passive: true });
  const nav = $("#nav"), mb = $("#menuBtn");
  mb.addEventListener("click", () => { const o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
  $$("a", nav).forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); mb.setAttribute("aria-expanded", false); }));

  /* ---------- catálogo ---------- */
  const grid = $("#grid");
  const pin = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  function render() {
    grid.innerHTML = CARS.map((c, i) => `
      <article class="card rv" style="--d:${(i % 3) * .08}s" data-open="${c.id}">
        <div class="ph" role="button" tabindex="0" aria-label="Ver fotos de ${name(c)}">
          <img class="show" src="${showroom(c)}" alt="${capaAlt(c)}" loading="lazy">
          <img class="real" src="${photo(c, 1)}" alt="${name(c)} em ${c.local}" loading="lazy">
          <span class="tag i">${ilus(c) ? "Imagem ilustrativa" : "Foto real"}</span><span class="tag r">Foto real</span>
          <span class="view">Ver ${c.fotos + 1} imagens</span>
        </div>
        <div class="bd">
          <div class="t">
            <h3><small>${c.marca}</small>${c.modelo}</h3>
            <div class="price"><span data-count="${c.preco}">0</span><small>Kz</small></div>
          </div>
          <p class="meta">${c.resumo}</p>
          <div class="row"><span class="loc">${pin} ${c.local}, Luanda</span>
            <a class="wa" data-wa="Olá! Tenho interesse no ${name(c)} (${fmt(c.preco)}) que vi no site da Tripulação Auto." href="#">Falar no WhatsApp</a></div>
        </div>
      </article>`).join("");
    bindLinks(grid);
    $$(".rv", grid).forEach(watch);
  }
  /* ---------- galeria ---------- */
  const modal = $("#modal"), mainimg = $("#mainimg"); let cur = null, idx = 0, last = null;
  const slides = (c) => [showroom(c)].concat(Array.from({ length: c.fotos }, (_, k) => photo(c, k + 1)));
  function setImg(first) {
    const list = slides(cur);
    const go = () => {
      mainimg.src = list[idx];
      mainimg.alt = idx === 0 ? capaAlt(cur) : `${name(cur)}, foto ${idx} de ${cur.fotos}`;
      mainimg.classList.remove("swap");
    };
    if (first || reduce) go(); else { mainimg.classList.add("swap"); setTimeout(go, 180); }
    $("#m-tag").hidden = idx !== 0 || !ilus(cur);
    $("#m-count").textContent = `${idx + 1} / ${list.length}`;
    $$("#thumbs button").forEach((b) => b.classList.toggle("on", +b.dataset.i === idx));
    const tb = $("#thumbs"), on = $("#thumbs button.on");
    if (on) { // só rola a tira de miniaturas, nunca a janela inteira
      const r = on.getBoundingClientRect(), t = tb.getBoundingClientRect();
      tb.scrollTo({ left: tb.scrollLeft + (r.left - t.left) - (t.width - r.width) / 2, behavior: reduce ? "auto" : "smooth" });
    }
  }
  function open(id) {
    cur = CARS.find((c) => c.id === id); idx = 0; last = document.activeElement;
    $("#m-brand").textContent = cur.marca; $("#m-model").textContent = cur.modelo;
    $("#m-price").innerHTML = `${fmt(cur.preco)}<small>valor negociável</small>`;
    $("#m-loc").textContent = `${cur.local}, Luanda`;
    $("#m-destaque").textContent = cur.destaque;
    $("#m-specs").innerHTML = cur.detalhes.map((d) => `<li>${d}</li>`).join("");
    const w = $("#m-wa"); w.href = wa(`Olá! Tenho interesse no ${name(cur)} (${fmt(cur.preco)}) que vi no site da Tripulação Auto. Podemos marcar uma visita?`);
    w.target = "_blank"; w.rel = "noopener";
    const w2 = $("#m-wa2"), n2 = (CFG.telefones || [])[1];
    if (n2) { w2.hidden = false; w2.textContent = `ou no WhatsApp ${n2.replace("+244 ", "")}`; w2.href = wa(`Olá! Tenho interesse no ${name(cur)} (${fmt(cur.preco)}) que vi no site da Tripulação Auto.`, n2); w2.target = "_blank"; w2.rel = "noopener"; } else w2.hidden = true;
    $("#thumbs").innerHTML = slides(cur).map((s, k) => `<button data-i="${k}" aria-label="Imagem ${k + 1}"><img src="${s}" alt="" loading="lazy"></button>`).join("");
    $$("#thumbs button").forEach((b) => b.addEventListener("click", () => { idx = +b.dataset.i; setImg(); }));
    setImg(true);
    modal.hidden = false; requestAnimationFrame(() => modal.classList.add("open"));
    document.body.style.overflow = "hidden"; $("#m-close").focus();
  }
  function close() {
    modal.classList.remove("open"); document.body.style.overflow = "";
    setTimeout(() => { modal.hidden = true; }, reduce ? 0 : 350);
    if (last) last.focus();
  }
  const step = (d) => { const n = slides(cur).length; idx = (idx + d + n) % n; setImg(); };
  grid.addEventListener("click", (e) => { if (e.target.closest("a")) return; const t = e.target.closest("[data-open]"); if (t) open(t.dataset.open); });
  grid.addEventListener("keydown", (e) => { if (e.key !== "Enter" && e.key !== " ") return; const p = e.target.closest(".ph"); if (p) { e.preventDefault(); open(p.closest("[data-open]").dataset.open); } });
  $("#m-close").addEventListener("click", close);
  $("#m-prev").addEventListener("click", () => step(-1));
  $("#m-next").addEventListener("click", () => step(1));
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") close(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1);
  });
  // deslizar no telemóvel
  let sx = null;
  $("#m-img").addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  $("#m-img").addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); sx = null; });

  /* ---------- vender ---------- */
  $("#sellForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    window.open(wa(`Olá! Quero vender com a Tripulação Auto.\nNome: ${f.get("nome")}\nO que vendo: ${f.get("tipo")}\nDetalhes: ${f.get("det")}`), "_blank", "noopener");
  });

  $("#year").textContent = new Date().getFullYear();
  bindLinks();
  render();
})();
