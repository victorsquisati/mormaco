/* Mormaço: o resto da página depois do dia em 3D.
   Fotos com profundidade (mapa de profundidade gerado por IA, desenhado em WebGL), textos que se acendem
   com a rolagem, o sol atravessando o processo, o formulário que desenha a planta e o ponteiro do fecho. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  /* texto dos desenhos em tamanho de leitura: --u diz quantas unidades do desenho valem 1 px na tela */
  const medeU = (d) => { const vb = d.viewBox.baseVal, r = d.getBoundingClientRect(); if (r.width && r.height && vb.width) d.style.setProperty("--u", Math.max(vb.width / r.width, vb.height / r.height).toFixed(4)); };
  const desenhos = $$(".ceu-p svg, .planta svg");
  desenhos.forEach(medeU);
  if (window.ResizeObserver) { const olho = new ResizeObserver((es) => es.forEach((e) => medeU(e.target))); desenhos.forEach((d) => olho.observe(d)); }
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const suave = (a, b, v) => { const t = lim((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const rotDe = (h) => -30 + (lim(h, 7, 21) - 7) / 14 * 60;
  const semMov = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ponteiroFino = matchMedia("(pointer: fine)").matches;

  /* ---------- o manifesto palavra por palavra ---------- */
  const manifesto = $(".manifesto");
  if (manifesto) manifesto.innerHTML = manifesto.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
  const palavras = $$(".manifesto .w");

  /* ---------- formulário: a planta do lote se desenha com as respostas ---------- */
  const f = $("#briefing");
  if (f) {
    const lote = $("#lote"), plTexto = $("#pl-texto"), plLeg = $("#planta-leg"), guia = $("#pl-guia");
    const etapa = (id, on) => $("#" + id).classList.toggle("on", on);
    const atualiza = () => {
      const d = new FormData(f);
      const terreno = d.get("terreno"), prazo = d.get("prazo"), valor = d.get("valor");
      const cidade = (d.get("cidade") || "").trim(), nome = (d.get("nome") || "").trim();
      etapa("pl-lote", !!terreno); lote.classList.toggle("tracejado", !!terreno && terreno.startsWith("Ainda")); if (guia) guia.classList.toggle("off", !!terreno);
      etapa("pl-casa", !!prazo); etapa("pl-jardim", !!valor);
      plTexto.textContent = [nome, cidade].filter(Boolean).join(", ").slice(0, 48); etapa("pl-nome", !!(nome || cidade));
      const n = [terreno, prazo, valor, cidade || nome].filter(Boolean).length;
      plLeg.textContent = n === 0 ? "A planta do seu lote vai se desenhando com as respostas." : n < 4 ? `${n} de 4 respostas. A planta já começou.` : "Pronto. Já dá para chegar sabendo de onde vem o vento.";
    };
    f.addEventListener("input", atualiza); f.addEventListener("change", atualiza);
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(f);
      const nome = (d.get("nome") || "").trim(), cidade = (d.get("cidade") || "").trim();
      const t = [
        `Olá, Mormaço!${nome ? " Aqui é " + nome + "." : ""}`,
        `${d.get("terreno") || "Ainda não sei do terreno"}${cidade ? " em " + cidade : ""}.`,
        d.get("prazo") ? `Quero começar a obra ${d.get("prazo")}.` : "Ainda não sei quando começar a obra.",
        `Investimento previsto: ${d.get("valor") || "a definir"}.`,
        "Podemos conversar?"
      ].join("\n");
      $("#msg").textContent = t;
      $("#wa").href = "https://wa.me/?text=" + encodeURIComponent(t);
      const res = $("#resultado"); res.hidden = false; res.focus();
    });
  }

  /* ---------- rodapé: que horas são em Itajaí e o que a casa está fazendo ---------- */
  const agora = $("#agora");
  if (agora && window.Intl) {
    try {
      const fmtH = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "America/Sao_Paulo" });
      const poeAgora = () => {
        const hm = fmtH.format(new Date()), h = parseInt(hm, 10);
        const casa = h >= 5 && h < 9 ? "o sol entra pelo cobogó" : h >= 9 && h < 15 ? "a laje faz sombra na varanda" : h >= 15 && h < 18 ? "as brises peneiram o sol" : h >= 18 && h < 20 ? "o sol se põe no mar" : "a casa está acesa";
        agora.innerHTML = `Agora são <b>${hm}</b> em Itajaí:<br>${casa}.`;
      };
      poeAgora(); setInterval(poeAgora, 30000);
    } catch (e) {}
  }

  /* ---------- fotos com profundidade ---------- */
  const fotos = $$(".prof[data-prof]").map((el) => ({ el, img: $("img", el), modo: el.dataset.modo, prof: el.dataset.prof, tImg: null, tProf: null, iw: 1, ih: 1, pedido: false }));
  let gl = null, prog = null, quad = null, U = {};
  const canvas = document.createElement("canvas");
  canvas.id = "fotos"; canvas.setAttribute("aria-hidden", "true");
  /* no celular a rolagem anda fora do JavaScript e a camada WebGL ficaria um passo atrás do dedo
     (as fotos escorregariam das molduras); lá a foto de verdade abre pelo canto com um recorte de CSS */
  if (ponteiroFino) { try { gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }); } catch (e) { gl = null; } }
  if (gl) {
    const sh = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, "attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }"));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, `precision mediump float;
        uniform sampler2D uImg, uProf; uniform vec4 uCov; uniform vec2 uOff; uniform float uZoom, uRaio, uAsp, uLuz; varying vec2 v;
        void main(){
          vec2 base = (v * uCov.xy + uCov.zw - .5) / uZoom + .5;
          float d = texture2D(uProf, base).r;
          vec2 uv = base + uOff * (d - .5);
          d = texture2D(uProf, uv).r;
          uv = base + uOff * (d - .5);
          vec3 c = texture2D(uImg, clamp(uv, .002, .998)).rgb * uLuz;
          /* o quarto de círculo do símbolo: a foto abre a partir do canto de baixo, à esquerda */
          float r = length(vec2(v.x * uAsp, v.y)) / length(vec2(uAsp, 1.));
          float m = 1. - smoothstep(uRaio - .012, uRaio, r);
          gl_FragColor = vec4(c * m, m);
        }`));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link");
      gl.useProgram(prog);
      quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      ["uImg", "uProf", "uCov", "uOff", "uZoom", "uRaio", "uAsp", "uLuz"].forEach((n) => { U[n] = gl.getUniformLocation(prog, n); });
      gl.uniform1i(U.uImg, 0); gl.uniform1i(U.uProf, 1);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.enable(gl.SCISSOR_TEST);
      document.body.appendChild(canvas);
      document.documentElement.classList.add("gl");
    } catch (e) { gl = null; document.documentElement.classList.remove("gl"); }
  }
  const textura = (img) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return t;
  };
  const carrega = (src) => new Promise((ok, erro) => { const i = new Image(); i.decoding = "async"; i.onload = () => ok(i); i.onerror = erro; i.src = src; });
  /* só baixa as fotos quando chegam perto da tela */
  const pede = (ft) => {
    if (ft.pedido || !gl) return; ft.pedido = true;
    const srcFoto = innerWidth * Math.min(devicePixelRatio || 1, 2) > 1300 ? (ft.img.srcset.split(",").pop().trim().split(" ")[0]) : ft.img.getAttribute("src");
    Promise.all([carrega(srcFoto), carrega(ft.prof)]).then(([a, b]) => { ft.tImg = textura(a); ft.tProf = textura(b); ft.iw = a.naturalWidth; ft.ih = a.naturalHeight; ft.el.classList.add("pronta"); mudou = true; })
      .catch(() => { ft.el.querySelector("img").style.opacity = 1; });
  };

  /* ---------- laço ---------- */
  const trilha = $("#trilha"), palco = $("#palco"), topo = $(".topo"), relogio = $("#relogio"), raioTopo = $("#raio-topo");
  const secoes = $$("[data-tom].pg");
  const arco = $("#arco-p"), solP = $("#sol-p"), passoN = $("#passo-n"), processo = $("#processo");
  const passos = $$(".passo");
  const raioFim = $("#raio-fim"), fecho = $(".fecho");
  const retratos = $$(".retrato[data-vel]");
  const legendas = $$(".casa").map((c) => ({ casa: c, leg: $(".legenda", c) }));
  const ideia = $("#ideia");
  const cobogos = $$(".cobogo");
  const filmeEl = $("#filme"); let filmeEscondido = false;
  let px = 0, py = 0, pxS = 0, pyS = 0;
  if (ponteiroFino) addEventListener("pointermove", (e) => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; }, { passive: true });
  let tomAtual = "", mudou = true, ultimoEstado = "", ultimaVolta = 0;
  addEventListener("resize", () => { mudou = true; });
  if (document.fonts) document.fonts.ready.then(() => { mudou = true; });
  const poeTom = (tom) => {
    if (tom === tomAtual) return; tomAtual = tom;
    const cor = tom === "escuro" ? "var(--carvao)" : "var(--cal)";
    topo.dataset.tom = tom; topo.style.setProperty("--tinta", cor); topo.style.color = cor;
  };

  const quadro = () => {
    const vh = innerHeight, vw = innerWidth;
    pxS += (px - pxS) * .06; pyS += (py - pyS) * .06;
    /* parado (sem rolagem, sem mexer o mouse, nada carregando) não mede nem redesenha nada;
       uma volta a cada meio segundo cobre o que muda sozinho (fontes, imagens chegando) */
    const agora = performance.now();
    const estado = scrollY + "|" + vw + "|" + vh;
    const mouse = Math.abs(px - pxS) + Math.abs(py - pyS) > .0004;
    if (!mudou && !mouse && estado === ultimoEstado && agora - ultimaVolta < 500) return;
    mudou = false; ultimoEstado = estado; ultimaVolta = agora;

    /* o tom do topo segue a seção que está embaixo dele */
    const fimTrilha = trilha ? trilha.getBoundingClientRect().bottom : 0;
    let fundo = "";
    /* quando a página já cobriu o filme, ele some: no iPhone ele aparecia atrás da barra do Safari no fim da página */
    if (filmeEl) { const esc = fimTrilha < -vh; if (esc !== filmeEscondido) { filmeEscondido = esc; filmeEl.style.visibility = esc ? "hidden" : ""; } }
    /* no celular, quando o dia termina, o relógio do topo dá lugar ao botão Conversar */
    const diaTopo = fimTrilha > 60 ? "andando" : "fim"; if (topo.dataset.dia !== diaTopo) topo.dataset.dia = diaTopo;
    if (fimTrilha > 60) { if (palco && palco.dataset.tom) poeTom(palco.dataset.tom); }
    else {
      /* depois do dia, o relógio do topo fica parado nas 21h */
      if (relogio.textContent !== "21:00") relogio.textContent = "21:00";
      const s = secoes.find((x) => { const r = x.getBoundingClientRect(); return r.top <= 60 && r.bottom > 60; });
      if (s) poeTom(s.dataset.tom);
      /* sobre as fotos das casas, só o degradê; nas outras seções, uma faixa da cor da seção */
      const el = document.elementFromPoint(4, 40);
      if (el && !el.closest(".casa") && !el.closest(".topo")) {
        if (el.closest(".ideia") && ideia.getBoundingClientRect().top < -vh * .4) fundo = "rgb(18, 19, 15)";
        let b = el; while (!fundo && b && b !== document.body) { const c = getComputedStyle(b).backgroundColor; if (c && c !== "transparent" && !c.endsWith(", 0)")) { fundo = c; break; } b = b.parentElement; }
      }
    }
    if (fundo) { topo.dataset.fundo = "solido"; topo.style.setProperty("--fundo-topo", fundo); } else if (topo.dataset.fundo) delete topo.dataset.fundo;

    /* manifesto: as palavras acendem conforme a leitura avança */
    if (ideia && palavras.length) {
      const r = manifesto.getBoundingClientRect();
      const t = semMov ? 1 : lim((vh * .85 - r.top) / (r.height + vh * .45));
      const n = t * palavras.length;
      palavras.forEach((w, i) => { const o = (.16 + .84 * lim(n - i)).toFixed(2); if (w.style.opacity !== o) w.style.opacity = o; });
    }

    /* legendas das casas: sobem quando a foto já abriu */
    const rLeg = legendas.map(({ casa }) => casa.getBoundingClientRect());
    legendas.forEach(({ leg }, i) => {
      const r = rLeg[i];
      if (r.bottom < 0 || r.top > vh) return;
      /* a casa passa rolando, sem prender a tela: p vai de 0 (entrando por baixo) a 1 (saindo por cima) */
      const t = lim((vh - r.top) / (r.height + vh));
      const entra = semMov ? 1 : suave(.22, .42, t), sai = semMov ? 0 : suave(.8, .95, t);
      leg.style.opacity = (entra * (1 - sai)).toFixed(3);
      leg.style.transform = `translateY(${((1 - entra) * 50 - sai * 30).toFixed(1)}px)`;
    });

    /* retratos em velocidades diferentes */
    if (!semMov && vw > 860) { const rRet = retratos.map((el) => el.getBoundingClientRect()); retratos.forEach((el, i) => { const r = rRet[i]; const c = (r.top + r.height / 2 - vh / 2); el.style.transform = `translateY(${(c * +el.dataset.vel).toFixed(1)}px)`; }); }

    /* o sol atravessa o processo */
    if (processo && arco) {
      const r = processo.getBoundingClientRect();
      const t = lim((vh * .5 - r.top) / Math.max(1, r.height - vh * .6));
      const L = arco.getTotalLength(), pt = arco.getPointAtLength(L * t);
      solP.setAttribute("cx", pt.x.toFixed(1)); solP.setAttribute("cy", pt.y.toFixed(1));
      let ativo = 0; passos.forEach((p, i) => { if (p.getBoundingClientRect().top < vh * .6) ativo = i; });
      const txt = `Passo ${ativo + 1} de ${passos.length}`; if (passoN.textContent !== txt) passoN.textContent = txt;
    }

    /* fecho: o logo fica parado, no desenho da marca; quem anda é a hora */

    /* cobogó: a mancha de sol atravessa cada seção escura, da esquerda alta à direita baixa, e puxa um pouco para o ponteiro */
    if (!semMov) cobogos.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const t = lim((vh - r.top) / (r.height + vh));
      const x = 8 + t * 84 + pxS * 10, y = (vh * (.25 + t * .35) - r.top) / r.height * 100 + pyS * 8;
      el.style.setProperty("--lx", x.toFixed(1) + "%"); el.style.setProperty("--ly", y.toFixed(1) + "%");
    });

    if (!gl) {
      /* sem WebGL: o mesmo quarto de círculo e a mesma aproximação, direto na foto */
      fotos.forEach((ft) => {
        const r = ft.el.getBoundingClientRect();
        if (r.bottom < -vh * .5 || r.top > vh * 1.5 || r.width < 2) return;
        let raio, zoom;
        if (ft.modo === "casa") {
          const c = ft.el.closest(".casa").getBoundingClientRect();
          const entrada = lim(1 - c.top / vh), t = lim((vh - c.top) / (c.height + vh));
          raio = semMov ? 2 : suave(0, .95, entrada) * 1.5; zoom = semMov ? 1 : 1 + t * .08;
        } else {
          const e = lim((vh - r.top) / (vh + r.height));
          raio = semMov ? 2 : suave(.04, .42, e) * 1.5; zoom = 1.04;
        }
        const s = (raio >= 1 ? "none" : `circle(${(raio * Math.hypot(r.width, r.height)).toFixed(1)}px at 0% 100%)`) + "|" + zoom.toFixed(3);
        if (ft.ultimo === s) return; ft.ultimo = s;
        const [clip] = s.split("|");
        ft.img.style.clipPath = clip; ft.img.style.webkitClipPath = clip;
        ft.img.style.transform = `scale(${zoom.toFixed(3)})`; ft.img.style.transformOrigin = "50% 50%";
      });
      return;
    }
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const W = Math.round(vw * dpr), H = Math.round(vh * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST);
    const rFotos = fotos.map((ft) => ft.el.getBoundingClientRect());
    const rCasas = fotos.map((ft) => ft.modo === "casa" ? ft.el.closest(".casa").getBoundingClientRect() : null);
    fotos.forEach((ft, i) => {
      const r = rFotos[i];
      if (r.bottom < -vh || r.top > vh * 3) return;
      pede(ft);
      if (!ft.tImg || r.bottom < 0 || r.top > vh || r.width < 2) return;
      /* progresso: a casa conta pelo trilho dela; as outras fotos, pela passagem na tela */
      let raio, zoom, oy, luz = 1;
      if (ft.modo === "casa") {
        const c = rCasas[i];
        const entrada = lim(1 - c.top / vh), t = lim((vh - c.top) / (c.height + vh));
        raio = semMov ? 2 : suave(0, .95, entrada) * 1.5;
        zoom = semMov ? 1.04 : 1.04 + t * .12;
        oy = semMov ? 0 : (t - .5) * .07;
        luz = 1 - suave(.85, 1, t) * .5;
      } else {
        const e = lim((vh - r.top) / (vh + r.height));
        raio = semMov ? 2 : suave(.04, .42, e) * 1.5;
        zoom = 1.06;
        oy = semMov ? 0 : (e - .5) * .06;
      }
      const ae = r.width / r.height, ai = ft.iw / ft.ih;
      const sx = ae > ai ? 1 : ae / ai, sy = ae > ai ? ai / ae : 1;
      const x = Math.round(r.left * dpr), y = Math.round((vh - r.bottom) * dpr), w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      gl.viewport(x, y, w, h); gl.scissor(x, y, w, h);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ft.tImg);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, ft.tProf);
      gl.uniform4f(U.uCov, sx, sy, (1 - sx) / 2, (1 - sy) / 2);
      gl.uniform2f(U.uOff, semMov ? 0 : pxS * .03, oy - (semMov ? 0 : pyS * .02));
      gl.uniform1f(U.uZoom, zoom); gl.uniform1f(U.uRaio, raio); gl.uniform1f(U.uAsp, ae); gl.uniform1f(U.uLuz, luz);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
  };
  /* o mesmo relógio do filme e da rolagem suave (GSAP), para as fotos não ficarem um quadro atrás */
  if (window.gsap) gsap.ticker.add(quadro);
  else { const volta = () => { requestAnimationFrame(volta); quadro(); }; requestAnimationFrame(volta); }
})();
