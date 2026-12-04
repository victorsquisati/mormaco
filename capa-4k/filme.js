/* O dia na Casa Mirante em vídeo: a rolagem anda pelo filme quadro a quadro.
   Filme de 50 s em 5 takes encadeados (Kling 3.0 a partir das fotos da casa):
   0–30 s descida do céu até a varanda (6h → 7h) · 30–40 s 7h → 16h · 40–50 s 16h → 21h */
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const suave = (a, b, v) => { const t = lim((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const rotDe = (h) => -30 + (lim(h, 7, 21) - 7) / 14 * 60;
  const fmt = (h) => { let hh = Math.floor(h), mm = Math.round((h - hh) * 60 / 15) * 15; if (mm === 60) { hh++; mm = 0; } return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0"); };
  const semMov = matchMedia("(prefers-reduced-motion: reduce)").matches && !/[?&]movimento/.test(location.search);

  const filme = $("#filme");
  if (!filme || !window.gsap || !window.ScrollTrigger) { document.documentElement.classList.add("sem3d", "estatico"); return; }

  /* rolagem → tempo do filme: a descida ocupa 30% da trilha, o dia o resto */
  const DUR = 50;
  const TRECHOS = [[0, 0], [.30, 30], [.72, 40], [1, DUR]];
  const tempoDe = (p) => { for (let i = 1; i < TRECHOS.length; i++) { const [p0, t0] = TRECHOS[i - 1], [p1, t1] = TRECHOS[i]; if (p <= p1) return t0 + (t1 - t0) * lim((p - p0) / (p1 - p0)); } return DUR; };
  const horaDe = (t) => t < 30 ? 6 + t / 30 : t < 40 ? 7 + (t - 30) * .9 : 16 + (t - 40) * .5;

  /* textos, véus, relógio e o arco do sol */
  const palco = $("#palco"), topo = $(".topo"), nevoa = $("#nevoa"), relogio = $("#relogio"), raioTopo = $("#raio-topo"), arco = $("#arco"), solArco = $("#sol-arco"), dica = $("#dica");
  const momentos = $$(".momento").map((el) => ({ el, p: +el.dataset.p, tom: el.dataset.tom }));
  let tomAtual = "";
  const poeTextos = (p, h) => {
    let melhor = null, dMin = 9;
    momentos.forEach((m) => {
      const d = p - m.p, larg = m.p === 0 ? .1 : .045;
      const v = m.p === 0 ? 1 - suave(.06, .11, p) : 1 - suave(larg * .55, larg, Math.abs(d));
      m.el.style.opacity = v.toFixed(3);
      m.el.style.visibility = v > .01 ? "visible" : "hidden";
      m.el.style.transform = `translateY(${(-d * 260).toFixed(1)}px)`;
      if (Math.abs(d) < dMin) { dMin = Math.abs(d); melhor = m; }
    });
    const tom = melhor ? melhor.tom : "escuro";
    nevoa.style.opacity = (1 - suave(.01, .12, p)).toFixed(3);
    if (tom !== tomAtual) { tomAtual = tom; palco.dataset.tom = tom; topo.dataset.tom = tom; const cor = tom === "escuro" ? "var(--carvao)" : "var(--cal)"; palco.style.setProperty("--tinta", cor); topo.style.setProperty("--tinta", cor); palco.style.color = cor; topo.style.color = cor; }
    relogio.textContent = fmt(h);
    raioTopo.setAttribute("transform", `rotate(${rotDe(h).toFixed(2)} 0 100)`);
    arco.classList.toggle("on", p > .27);
    const a = Math.PI * (1 - lim((h - 6) / 12.6)); solArco.setAttribute("cx", (100 + 90 * Math.cos(a)).toFixed(1)); solArco.setAttribute("cy", (100 - 90 * Math.sin(a) + (h > 18.6 ? (h - 18.6) * 8 : 0)).toFixed(1)); solArco.setAttribute("opacity", h > 19.8 ? 0 : 1);
    dica.style.opacity = (1 - suave(.01, .05, p)).toFixed(2);
  };

  /* rolagem suave */
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (!semMov && window.Lenis) {
    lenis = new Lenis({ lerp: .07, wheelMultiplier: .85 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => { const al = $(a.getAttribute("href")); if (!al) return; e.preventDefault(); lenis ? lenis.scrollTo(al, { duration: 2 }) : al.scrollIntoView(); }));
  let alvo = 0, prog = 0;
  ScrollTrigger.create({ trigger: "#trilha", start: "top top", end: "bottom bottom", onUpdate: (s) => { alvo = s.progress; } });

  /* cinco trechos de 10 s em alta qualidade; só o trecho da vez e os vizinhos carregam */
  const SEG = 10, N = 5;
  const celular = matchMedia("(max-width: 760px)").matches;
  const vids = Array.from({ length: N }, (_, i) => {
    const v = document.createElement("video");
    v.muted = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto";
    v.dataset.src = `filme/t${i + 1}${celular ? "-celular" : ""}.mp4`;
    filme.appendChild(v);
    return v;
  });
  const carrega = (i) => { const v = vids[i]; if (v && !v.getAttribute("src")) { v.src = v.dataset.src; v.load(); } };
  let visivel = -1, ativo = 0;
  const mostra = (i) => { if (i === visivel) return; vids.forEach((v, k) => { v.classList.toggle("on", k === i); if (k !== i && !v.paused) v.pause(); }); visivel = i; };
  /* o primeiro quadro é a foto aérea em 4K; ela some nos primeiros passos da rolagem, quando o voo começa */
  const capa = $("#capa");
  vids.forEach((v, i) => {
    v.addEventListener("loadeddata", () => { if (i === 0) document.documentElement.classList.add("filme-pronto"); });
    v.addEventListener("seeked", () => { if (i === ativo) mostra(i); });
  });
  carrega(0); carrega(1);

  /* a rolagem vira tempo com amortecimento por tempo real (igual em 60 e 120 Hz).
     Para a frente o vídeo TOCA, com a velocidade proporcional à distância até o alvo: o decodificador
     anda em sequência e o movimento sai liso. Pular quadro a quadro (seek) fica só para voltar ou para saltos grandes. */
  const teste = /[?&]teste(&|=|$)/.test(location.search);
  const raf = teste ? (f) => setTimeout(() => f(performance.now()), 16) : (f) => requestAnimationFrame(f);
  let ultimoP = -1, antes = performance.now();
  const quadro = (agora) => {
    raf(quadro);
    const dt = Math.min(.1, Math.max(0, (agora - antes) / 1000)); antes = agora;
    prog += (alvo - prog) * (semMov ? 1 : 1 - Math.exp(-dt * 6));
    if (Math.abs(alvo - prog) < 1e-5) prog = alvo;
    const t = tempoDe(prog);
    const i = Math.min(N - 1, Math.floor(t / SEG));
    ativo = i;
    carrega(i); carrega(i + 1); if (i > 0) carrega(i - 1);
    const v = vids[i];
    if (v.readyState >= 1) {
      const dur = v.duration || SEG;
      const local = Math.max(0, Math.min(t - i * SEG, dur - .04));
      const d = local - v.currentTime;
      /* deixa o próximo trecho parado no começo, pronto para a troca */
      const prox = vids[i + 1];
      if (prox && prox.readyState >= 1 && local > dur - 2 && prox.paused && !prox.seeking && prox.currentTime > .01 && i + 1 !== visivel) prox.currentTime = 0;
      if (visivel !== i) {
        /* troca de trecho: entra assim que o quadro certo (ou um pouco antes dele) estiver na tela */
        if (v.readyState >= 2 && !v.seeking && d >= -.02 && d < .35) mostra(i);
        else if (!v.seeking && Math.abs(d) > .015) v.currentTime = local;
      } else {
        const tocando = !v.paused;
        if (!semMov && v.readyState >= 3 && d > (tocando ? .012 : .045) && d < 4) {
          const r = Math.min(8, Math.max(.35, d * 4));
          if (Math.abs(v.playbackRate - r) > r * .06) v.playbackRate = r;
          if (!tocando && !v.seeking) v.play().catch(() => {});
        } else {
          if (tocando) v.pause();
          if (!v.seeking && (d < -.03 || d >= 4 || (semMov && Math.abs(d) > .015))) v.currentTime = local;
        }
      }
    }
    if (capa) { const o = 1 - suave(.001, .014, prog); capa.style.opacity = o.toFixed(3); capa.style.visibility = o > .002 ? "visible" : "hidden"; }
    if (Math.abs(prog - ultimoP) < 1e-5) return;
    poeTextos(prog, horaDe(t));
    ultimoP = prog;
  };
  poeTextos(0, 6);
  raf((a) => { antes = a; quadro(a); });
  addEventListener("load", () => ScrollTrigger.refresh());
  window.__mormaco = { prog: () => prog, vids, ativo: () => ativo, visivel: () => visivel, ...(teste ? { ir: (p) => { alvo = p; } } : {}) };
})();
