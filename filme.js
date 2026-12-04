/* O dia na Casa Mirante em vídeo: a rolagem anda pelo filme quadro a quadro.
   Filme de 32,5 s montado com 5 takes encadeados (Kling 3.0 a partir das fotos da casa), com a entrada acelerada:
   0–12,5 s a câmera chega do alto até a varanda (6h → 7h) · 12,5–22,5 s 7h → 16h · 22,5–32,5 s 16h → 21h.
   Na capa o bloco da marca cobre a tela e o sol abre com a rolagem (o desenho do bloco fica no index.html). */
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const suave = (a, b, v) => { const t = lim((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const rotDe = (h) => -30 + (lim(h, 7, 21) - 7) / 14 * 60;
  const fmt = (h) => { let hh = Math.floor(h), mm = Math.round((h - hh) * 60 / 15) * 15; if (mm === 60) { hh++; mm = 0; } return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0"); };
  const semMov = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const filme = $("#filme");
  if (!filme || !window.gsap || !window.ScrollTrigger) { if (window.__semFilme) window.__semFilme(); else document.documentElement.classList.add("sem3d", "estatico"); return; }

  /* rolagem → tempo do filme: a entrada ocupa 30% do progresso, o dia o resto */
  const DUR = 32.5;
  const TRECHOS = [[0, 0], [.30, 12.5], [.72, 22.5], [1, DUR]];
  const tempoDe = (p) => { for (let i = 1; i < TRECHOS.length; i++) { const [p0, t0] = TRECHOS[i - 1], [p1, t1] = TRECHOS[i]; if (p <= p1) return t0 + (t1 - t0) * lim((p - p0) / (p1 - p0)); } return DUR; };
  const horaDe = (t) => t < 12.5 ? 6 + t / 12.5 : t < 22.5 ? 7 + (t - 12.5) * .9 : 16 + (t - 22.5) * .5;

  /* textos, véus, relógio e o arco do sol */
  /* a capa: o sol do bloco abre até ABRE do progresso; o título some no primeiro quarto dessa abertura */
  const bloco = window.__bloco || (() => false), ABRE = .24;
  const palco = $("#palco"), topo = $(".topo"), relogio = $("#relogio"), raioTopo = $("#raio-topo"), arco = $("#arco"), solArco = $("#sol-arco"), dica = $("#dica");
  const momentos = $$(".momento").map((el) => ({ el, p: +el.dataset.p, tom: el.dataset.tom }));
  let tomAtual = "";
  const poeTextos = (p, h) => {
    let melhor = null, dMin = 9;
    momentos.forEach((m) => {
      const d = p - m.p, larg = .045;
      const v = m.p === 0 ? 1 - lim(p / (ABRE * .26)) : 1 - suave(larg * .55, larg, Math.abs(d));
      m.el.style.opacity = v.toFixed(3);
      m.el.style.visibility = v > .01 ? "visible" : "hidden";
      m.el.style.transform = `translateY(${(-d * 260).toFixed(1)}px)`;
      if (Math.abs(d) < dMin) { dMin = Math.abs(d); melhor = m; }
    });
    /* enquanto o bloco cobre o topo vale o tom da capa; depois, o do momento mais próximo */
    const coberto = bloco(suave(0, ABRE, p));
    const tom = coberto ? "capa" : melhor && melhor.p > 0 ? melhor.tom : "claro";
    palco.style.setProperty("--veu", suave(.2, .29, p).toFixed(3));
    if (tom !== tomAtual) { tomAtual = tom; palco.dataset.tom = tom; topo.dataset.tom = tom; const cor = tom === "escuro" ? "var(--carvao)" : "var(--cal)"; palco.style.setProperty("--tinta", cor); topo.style.setProperty("--tinta", cor); palco.style.color = cor; topo.style.color = cor; }
    relogio.textContent = fmt(h);
    /* a logo do topo fica parada, no desenho da marca; só o relógio acompanha a hora */
    arco.classList.toggle("on", p > .27);
    const a = Math.PI * (1 - lim((h - 6) / 12.6)); solArco.setAttribute("cx", (100 + 90 * Math.cos(a)).toFixed(1)); solArco.setAttribute("cy", (100 - 90 * Math.sin(a) + (h > 18.6 ? (h - 18.6) * 8 : 0)).toFixed(1)); solArco.setAttribute("opacity", h > 19.8 ? 0 : 1);
    dica.style.opacity = (1 - suave(.01, .05, p)).toFixed(2);
  };

  /* rolagem suave */
  gsap.registerPlugin(ScrollTrigger);
  /* a barra de endereço do celular aparecendo e sumindo não recalcula a página no meio da rolagem */
  ScrollTrigger.config({ ignoreMobileResize: true });
  let lenis = null;
  /* para comparar no link: #nativa (a rolagem do navegador, sem suavizar), #leve (suaviza pouco);
     sem nada, a suave de sempre */
  const modo = (location.hash || "").slice(1);
  /* a rolagem suave e o filme amortecido valem mesmo com "reduzir movimento" ligado no sistema:
     sem eles, cada giro da rodinha salta 300 px e o filme pula 5 s de uma vez, o que incomoda mais que o movimento */
  if (window.Lenis && modo !== "nativa") {
    lenis = new Lenis({ lerp: modo === "leve" ? .16 : .07 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => { const al = $(a.getAttribute("href")); if (!al) return; e.preventDefault(); lenis ? lenis.scrollTo(al, { duration: 2 }) : al.scrollIntoView(); }));
  let alvo = 0, prog = 0;
  /* a trilha (entrada de 150vh + dia de 940px) é traduzida para o progresso de sempre: a entrada vale de 0 a 0,30
     e o dia de 0,30 a 1. Assim textos, relógio e filme seguem as mesmas marcas de antes. */
  const trilhaEl = $("#trilha");
  /* a altura de 100vh do CSS não muda quando a barra do celular some; innerHeight muda. Mede o 100vh do CSS. */
  const sonda = document.createElement("div");
  sonda.style.cssText = "position:absolute;top:0;left:0;width:1px;height:100vh;visibility:hidden;pointer-events:none";
  document.body.appendChild(sonda);
  let vhFixo = sonda.offsetHeight || innerHeight, larg = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== larg) { larg = innerWidth; vhFixo = sonda.offsetHeight || innerHeight; } });
  const velho = (p) => {
    const vh = vhFixo, total = Math.max(1, trilhaEl.offsetHeight - vh), D = 1.5 * vh, dia = Math.max(1, total - D);
    const s = p * total;
    return s <= D ? .30 * s / D : .30 + .70 * lim((s - D) / dia);
  };
  ScrollTrigger.create({ trigger: "#trilha", start: "top top", end: "bottom bottom", onUpdate: (s) => { alvo = s.progress; } });

  /* o filme segue a rolagem; só pede um quadro novo quando o anterior chegou */
  let pronto = false, ultimoP = -1;
  const liga = () => { if (pronto) return; pronto = true; document.documentElement.classList.add("filme-pronto"); };
  ["loadeddata", "canplay", "canplaythrough"].forEach((ev) => filme.addEventListener(ev, liga));
  if (filme.readyState >= 2) liga();
  filme.pause();
  /* no celular o navegador não baixa o vídeo sozinho (o iPhone espera um toque; o Android economiza dados),
     então o filme vem inteiro como arquivo e é "acordado" com um play e pause mudos */
  const toque = !matchMedia("(pointer: fine)").matches;
  let baixou = "não tentou";
  const acorda = () => { const p = filme.play(); if (p && p.then) p.then(() => filme.pause()).catch(() => {}); };
  if (toque && window.fetch && window.URL) {
    const fonte = $$("#filme source").find((s) => !s.media || matchMedia(s.media).matches);
    if (fonte) { baixou = "baixando " + fonte.src.split("/").pop(); fetch(fonte.src).then((r) => { if (!r.ok) throw 0; return r.blob(); }).then((b) => {
      baixou = "ok " + (b.size / 1e6).toFixed(1) + " MB " + (b.type || "sem tipo");
      filme.src = URL.createObjectURL(b.type ? b : new Blob([b], { type: "video/mp4" }));
      filme.load(); acorda();
    }).catch((e) => { baixou = "falhou " + e; filme.load(); acorda(); }); }
    /* o iPhone só libera o play no fim de um toque (touchend/click), não no começo; tenta em todos até o filme responder */
    const evs = ["touchstart", "touchend", "pointerdown", "click"];
    const primeiro = () => { acorda(); if (filme.readyState >= 2) evs.forEach((ev) => removeEventListener(ev, primeiro)); };
    evs.forEach((ev) => addEventListener(ev, primeiro, { passive: true }));
  }
  /* #diag no fim do link: mostra na tela o estado do filme, para depurar no celular */
  if (modo === "diag") {
    const caixa = document.createElement("pre");
    caixa.style.cssText = "position:fixed;left:8px;right:8px;top:70px;z-index:99;margin:0;padding:10px;background:rgba(0,0,0,.82);color:#9f9;font:11px/1.35 monospace;white-space:pre-wrap;pointer-events:none";
    document.body.appendChild(caixa);
    const log = [];
    ["loadstart", "loadedmetadata", "loadeddata", "canplay", "playing", "pause", "seeked", "stalled", "suspend", "error", "waiting"].forEach((ev) => filme.addEventListener(ev, () => { log.push(ev); if (log.length > 12) log.shift(); }));
    setInterval(() => {
      const e = filme.error;
      caixa.textContent = [
        navigator.userAgent.replace(/^Mozilla\/5\.0 /, "").slice(0, 120),
        `src: ${(filme.currentSrc || filme.src || "-").slice(0, 60)}`,
        `ready ${filme.readyState} · rede ${filme.networkState} · pronto ${pronto} · toque ${toque}`,
        `t ${filme.currentTime.toFixed(2)} / ${(filme.duration || 0).toFixed(1)} · seeking ${filme.seeking} · paused ${filme.paused}`,
        `arquivo: ${baixou}`,
        `erro: ${e ? e.code + " " + (e.message || "") : "nenhum"}`,
        `rolagem ${Math.round(scrollY)} · alvo ${alvo.toFixed(3)} · prog ${prog.toFixed(3)} · tela ${innerWidth}x${innerHeight} · 100vh ${vhFixo}`,
        `eventos: ${log.join(" ")}`
      ].join("\n");
    }, 250);
  }
  /* tudo anda no mesmo relógio do GSAP, logo depois da rolagem suave: o filme, os textos e as fotos
     leem a mesma posição no mesmo quadro. O amortecimento usa o tempo real, então é igual em 60 e 144 Hz. */
  const quadro = (tempo, dtMs) => {
    const dt = Math.min(.1, (dtMs || 16.7) / 1000);
    prog += (alvo - prog) * (1 - Math.exp(-dt * 7.7));
    if (Math.abs(alvo - prog) < 1e-5) prog = alvo;
    const pv = velho(prog);
    const t = tempoDe(pv);
    if (pronto && !filme.seeking && Math.abs(filme.currentTime - t) > .02) filme.currentTime = Math.min(t, (filme.duration || DUR) - .05);
    if (Math.abs(prog - ultimoP) < 1e-5) return;
    poeTextos(pv, horaDe(t));
    ultimoP = prog;
  };
  poeTextos(0, 6);
  gsap.ticker.add(quadro);
  addEventListener("load", () => ScrollTrigger.refresh());
  window.__mormaco = { prog: () => prog, filme };
})();
