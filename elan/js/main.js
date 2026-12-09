(() => {
  const ZAP = '5519900000000'; // número de exemplo do demo
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const zapLink = (msg) => `https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`;

  /* ---------- NAV ---------- */
  const nav = $('#nav'), hero = $('.hero'), flut = $('.zap-flut');
  const onScroll = () => {
    const y = scrollY, h = hero.offsetHeight;
    nav.classList.toggle('solida', y > h - 80);
    flut.classList.toggle('on', y > h * .6);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const menu = $('#menu'), gaveta = $('#gaveta');
  const fechaMenu = () => { menu.setAttribute('aria-expanded', 'false'); gaveta.classList.remove('aberta'); gaveta.setAttribute('aria-hidden', 'true'); document.body.classList.remove('travada'); nav.style.color = ''; };
  menu.addEventListener('click', () => {
    const abre = menu.getAttribute('aria-expanded') !== 'true';
    if (!abre) return fechaMenu();
    menu.setAttribute('aria-expanded', 'true'); gaveta.classList.add('aberta'); gaveta.setAttribute('aria-hidden', 'false'); document.body.classList.add('travada'); nav.style.color = 'var(--tinta)';
  });
  $$('a', gaveta).forEach(a => a.addEventListener('click', fechaMenu));

  /* ---------- HERO ---------- */
  const LOOKS = [
    { nome: 'loiro', n: 48, t: 'Loiro <em>manteiga</em>', cta: 'Agendar este loiro', bg1: '#F1D3A3', pal: '#D8AE73', txt: '#2B1C10', meta: '#E9C898', seda: ['#8A6233', '#D8B47B', '#FFF4DC'] },
    { nome: 'caramelo', n: 48, t: 'Morena <em>iluminada</em>', cta: 'Agendar este iluminado', bg1: '#50352A', pal: '#7A5240', txt: '#F6E9DC', meta: '#3E271D', seda: ['#1C0E08', '#6B412C', '#E6B083'] },
    { nome: 'cobre', n: 48, t: 'Ruivo <em>acobreado</em>', cta: 'Agendar este ruivo', bg1: '#632231', pal: '#8A3A48', txt: '#F8E8E2', meta: '#4E1520', seda: ['#26050C', '#7C1E31', '#E8907C'] },
    { nome: 'brilho', n: 42, t: 'Brilho <em>espelhado</em>', cta: 'Agendar este brilho', bg1: '#DEBDB2', pal: '#BF8A82', txt: '#2A1515', meta: '#C9958E', seda: ['#9C5A5E', '#DDA7A1', '#FFEDE9'] }
  ];
  const palavras = $$('.palavra'), mods = $$('.mod'), lookBtns = $$('.look');
  palavras.forEach(p => { p.innerHTML = [...p.textContent].map((c, i) => `<span class="l" style="transition-delay:${i * 50}ms">${c}</span>`).join(''); });
  const tit = $('#hTit'), meta = $('meta[name=theme-color]');
  const root = document.documentElement;
  let atual = 0, t0 = 0, trocando = false;
  const DUR = 12000;
  const pad = n => String(n).padStart(2, '0');

  /* carregador de sequências de quadros (giro das modelos) */
  const seqs = {};
  // quadros em folhas de 12 (4x3): cada folha é recortada em imagens prontas para desenhar
  const fatia = (sheet, k, lado) => {
    const c = document.createElement('canvas'); c.width = lado; c.height = lado;
    c.getContext('2d').drawImage(sheet, (k % 4) * lado, Math.floor(k / 4) * lado, lado, lado, 0, 0, lado, lado);
    c.naturalWidth = lado; return c;
  };
  const carregaFolhas = (pasta, n, lado, aoQuadro) => {
    const nf = Math.ceil(n / 12); let feitas = 0;
    return new Promise(res => {
      for (let f = 0; f < nf; f++) {
        const im = new Image(); im.decoding = 'async'; im.src = `${pasta}/s${f + 1}.webp`;
        im.onload = () => { for (let k = 0; k < 12 && f * 12 + k < n; k++) aoQuadro(f * 12 + k, fatia(im, k, lado)); if (++feitas === nf) res(); };
        im.onerror = () => { if (++feitas === nf) res(); };
      }
    });
  };
  const carregaSeq = (chave, pasta, n) => {
    if (seqs[chave]) return seqs[chave].pronto;
    const s = { imgs: new Array(n), ok: 0 };
    s.pronto = carregaFolhas(pasta, n, 720, (k, c) => { s.imgs[k] = c; s.ok++; }).then(() => s);
    seqs[chave] = s; return s.pronto;
  };
  const viraSeq = i => carregaSeq('v' + i, `assets/vira/${LOOKS[i].nome}`, LOOKS[i].n);
  const comPrazo = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r(null), ms))]);
  const celular = () => innerWidth < 860;

  /* ---- tecido de cetim em WebGL: desenhado em tempo real, nítido em qualquer tela, cor por resultado ---- */
  const hex3 = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16) / 255);
  const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const COMUM = `precision highp float;uniform vec2 uRes;uniform float uT,uSurge,uMx,uVy;uniform vec3 uC0,uC1,uC2,uGlow;
    float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    float dobra(vec2 p,float t){
      vec2 q=p+.2*vec2(sin(p.y*2.1+t*.23),sin(p.x*1.7-t*.19));
      q+=.08*vec2(sin(q.y*4.3-t*.31),sin(q.x*3.7+t*.27));
      return sin(q.x*1.5+q.y*2.6+t*.36)*.55+sin(q.x*3.2-q.y*1.1-t*.29+1.3)*.3+sin(q.x*6.1+q.y*4.6+t*.44)*.08;}`;
  const FRAG_FUNDO = COMUM + `
    float drape(vec2 p,float t){
      vec2 q=p+.22*vec2(sin(p.y*2.4+t*.2),sin(p.x*2.-t*.16));
      q+=.06*vec2(sin(q.y*6.-t*.3),sin(q.x*5.+t*.26));
      return sin(q.x*3.1+q.y*4.2+t*.34)*.5+sin(q.x*5.4-q.y*2.2-t*.27+1.7)*.28+sin(q.x*9.+q.y*6.5+t*.41+.6)*.08;}
    void main(){
      vec2 uv=gl_FragCoord.xy/uRes;vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y;p.x+=uMx*.05;
      float t=uT+uSurge*1.6;float A=1.+uSurge*.8;float e=.003;
      float f=drape(p,t)*A;
      float fx=(drape(p+vec2(e,0.),t)*A-f)/e,fy=(drape(p+vec2(0.,e),t)*A-f)/e;
      vec3 n=normalize(vec3(-fx*.16,-fy*.16,1.));
      vec3 L=normalize(vec3(-.55,.6,.6));
      float dif=clamp(dot(n,L),0.,1.);
      float spec=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),28.);
      float sheen=pow(max(dot(n,normalize(vec3(.6,-.25,.75))),0.),10.);
      vec3 col=mix(uC0,uC1,smoothstep(.15,.95,dif));
      col=mix(col,uC2,clamp(spec*.85+sheen*.22,0.,1.));
      col*=.72+.28*smoothstep(-1.,1.,f);
      float faixa=exp(-pow(p.x*.9+p.y*.5-(uSurge*4.-2.),2.)*4.)*uSurge;
      col=mix(col,uC2,faixa*.3);
      float d=length((uv-vec2(.5,.5))*vec2(uRes.x/uRes.y*1.1,1.));
      col=mix(col,uGlow,smoothstep(.4,.05,d)*.18);
      col*=1.-.3*smoothstep(.5,1.2,length(uv-.5)*1.5);
      col+=(hs(gl_FragCoord.xy+fract(uT))-.5)/150.;
      gl_FragColor=vec4(col,1.);}`;
  const FRAG_VEU = COMUM + `
    void main(){
      vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y;p.x-=uMx*.06;
      float t=uT*1.1+uSurge*1.8;
      float a=0.;vec3 c=vec3(0.);
      for(int i=0;i<2;i++){
        float fi=float(i);
        float yc=mix(uVy,-uVy-.04,fi)+p.x*(fi>.5?.12:-.10)+.06*sin(p.x*2.2+t*.45+fi*2.)+.025*sin(p.x*5.-t*.35+fi);
        float w=(.07+.03*sin(p.x*1.8+t*.3+fi*1.4));
        float d=(p.y-yc)/w;
        float dentro=1.-smoothstep(.93,1.,abs(d));
        float k=sin(d*2.2+p.x*11.+t*1.1+fi*3.)*.5+.5;
        float borda=smoothstep(.72,.97,abs(d))*dentro;
        float al=dentro*(.06+.16*k)+borda*.5;
        vec3 cc=mix(uC1,uC2,.45+.55*k);cc=mix(cc,vec3(1.),borda*.55);
        c=c*(1.-al)+cc*al;a=a+al*(1.-a);}
      float fx=gl_FragCoord.x/uRes.x;
      float fade=smoothstep(0.,.22,fx)*smoothstep(1.,.78,fx);
      gl_FragColor=vec4(c*fade,a*fade);}`;
  const criaGL = (cv, frag, escala) => {
    const gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return null;
    const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, frag)); gl.linkProgram(pr); gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = {}; ['uRes', 'uT', 'uSurge', 'uMx', 'uVy', 'uC0', 'uC1', 'uC2', 'uGlow'].forEach(k => u[k] = gl.getUniformLocation(pr, k));
    const tam = () => { const d = Math.min(devicePixelRatio || 1, 1.5) * escala; cv.width = Math.max(2, Math.round(cv.clientWidth * d)); cv.height = Math.max(2, Math.round(cv.clientHeight * d)); gl.viewport(0, 0, cv.width, cv.height); };
    tam(); addEventListener('resize', tam);
    return (st) => {
      gl.uniform2f(u.uRes, cv.width, cv.height); gl.uniform1f(u.uT, st.t); gl.uniform1f(u.uSurge, st.surge); gl.uniform1f(u.uMx, st.mx); gl.uniform1f(u.uVy, st.vy);
      gl.uniform3fv(u.uC0, st.c[0]); gl.uniform3fv(u.uC1, st.c[1]); gl.uniform3fv(u.uC2, st.c[2]); gl.uniform3fv(u.uGlow, st.c[3]);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
  };
  const corDe = L => [hex3(L.seda[0]), hex3(L.seda[1]), hex3(L.seda[2]), hex3(L.bg1)];
  const tec = { t: 0, surge: 0, mx: 0, vy: -.2, c: corDe(LOOKS[0]), alvo: corDe(LOOKS[0]) };
  let pintaFundo = null, pintaVeu = null;
  try { pintaFundo = criaGL($('#tecido'), FRAG_FUNDO, celular() ? .55 : .7); pintaVeu = criaGL($('#veu'), FRAG_VEU, 1); } catch (err) { pintaFundo = pintaVeu = null; }
  if (!pintaFundo) $('#tecido').style.display = 'none';
  if (!pintaVeu) $('#veu').style.display = 'none';
  let surgeIni = -1e9;
  const desenhaTecido = (now) => {
    tec.t = now / 1000 * (reduz ? 0 : .55);
    const p = (now - surgeIni) / 1700; tec.surge = p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0;
    tec.c = tec.c.map((c, i) => c.map((v, k) => v + (tec.alvo[i][k] - v) * .045));
    tec.vy = celular() ? .33 : .3;
    if (pintaFundo) pintaFundo(tec);
    if (pintaVeu) pintaVeu(tec);
  };

  /* a modelo: começa de costas, vira e congela na foto em alta */
  const vira = (i) => {
    const m = mods[i], img = m.querySelector('img');
    let cv = m.querySelector('canvas');
    if (!cv) { cv = document.createElement('canvas'); cv.width = 720; cv.height = 720; cv.className = 'vira'; m.insertBefore(cv, img.nextSibling); }
    const c = cv.getContext('2d');
    return comPrazo(viraSeq(i), 900).then(s => new Promise(res => {
      if (reduz || !s || s.ok < LOOKS[i].n * .8) { m.classList.add('entra'); setTimeout(() => m.classList.remove('entra'), 2700); return res(); }
      m.classList.add('virando'); img.style.opacity = 0;
      const n = LOOKS[i].n, FPS = 24, ini = performance.now(), funde = 7;
      const quadro = (now) => {
        const k = Math.min(n - 1, Math.floor((now - ini) / 1000 * FPS));
        const im = s.imgs[k] || s.imgs[k - 1];
        if (im) { c.clearRect(0, 0, 720, 720); c.drawImage(im, 0, 0, 720, 720); }
        // nos últimos quadros a foto em alta definição aparece por cima e assume
        const f = (k - (n - 1 - funde)) / funde;
        if (f > 0) img.style.opacity = Math.min(1, f);
        if (now - ini < (n + 2) / FPS * 1000) requestAnimationFrame(quadro);
        else {
          img.style.opacity = ''; m.classList.remove('virando'); c.clearRect(0, 0, 720, 720);
          m.classList.remove('brilha'); void m.offsetWidth; m.classList.add('brilha');
          res();
        }
      };
      requestAnimationFrame(quadro);
    }));
  };

  const aplicaTema = (L) => {
    for (const k of ['pal', 'txt']) root.style.setProperty('--' + k, L[k]);
    root.style.setProperty('--bg1', L.bg1); root.style.setProperty('--bg2', L.meta);
    meta.setAttribute('content', L.meta);
  };
  const mostra = (i) => {
    if (i === atual || trocando) return;
    trocando = true;
    const L = LOOKS[i], antes = atual; atual = i; t0 = performance.now();
    lookBtns.forEach((b, k) => { b.classList.toggle('is-on', k === i); b.setAttribute('aria-selected', k === i); });
    tit.classList.add('fora');
    viraSeq(i);
    // o tecido ondula forte e muda de cor; a modelo atual sai com desfoque
    surgeIni = performance.now(); tec.alvo = corDe(L);
    mods[antes].classList.remove('is-on', 'entra', 'brilha'); mods[antes].classList.add('sai');
    palavras[antes].classList.add('sai'); palavras[antes].classList.remove('is-on');
    setTimeout(() => {
      hero.dataset.look = i; aplicaTema(L);
      requestAnimationFrame(() => palavras[i].classList.add('is-on'));
      mods[i].classList.remove('sai'); mods[i].classList.add('is-on');
      tit.innerHTML = L.t;
      setTimeout(() => { tit.classList.remove('fora'); }, 350);
      vira(i).then(() => { trocando = false; t0 = performance.now(); });
    }, 380);
    setTimeout(() => { palavras[antes].classList.remove('sai'); mods[antes].classList.remove('sai'); }, 1100);
  };
  tit.classList.add('troca');
  lookBtns.forEach(b => b.addEventListener('click', () => mostra(+b.dataset.i)));
  $$('.seta').forEach(b => b.addEventListener('click', () => mostra((atual + +b.dataset.d + LOOKS.length) % LOOKS.length)));
  addEventListener('keydown', e => { if (scrollY > hero.offsetHeight * .5) return; if (e.key === 'ArrowRight') mostra((atual + 1) % LOOKS.length); if (e.key === 'ArrowLeft') mostra((atual + 3) % LOOKS.length); });
  $('.hero').addEventListener('click', e => {
    if (e.target.closest('a,button') || trocando) return;
    const m = mods[atual]; m.classList.remove('brilha'); void m.offsetWidth; m.classList.add('brilha');
  });

  // laço principal da hero: tempo do slide, seda de fundo e parallax do mouse
  let alvoX = 0, curX = 0, pausa = false;
  hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') alvoX = (e.clientX / innerWidth - .5) * 2; });
  hero.addEventListener('pointerleave', () => { alvoX = 0; });
  $('.vidro').addEventListener('mouseenter', () => { pausa = true; });
  $('.vidro').addEventListener('mouseleave', () => { pausa = false; });
  const progs = lookBtns.map(b => b.querySelector('.look-prog b'));
  const laco = (now) => {
    const vis = scrollY < hero.offsetHeight && !document.hidden;
    if (vis) {
      if (pausa || trocando) t0 = now - Math.min(now - t0, DUR * .98);
      const p = Math.min((now - t0) / DUR, 1);
      progs.forEach((b, k) => { b.style.width = k === atual ? (p * 100) + '%' : '0'; });
      if (p >= 1 && !reduz) mostra((atual + 1) % LOOKS.length);
      desenhaTecido(now);
      curX += (alvoX - curX) * .06; tec.mx = curX;
      hero.style.setProperty('--mx', (curX * 10).toFixed(2) + 'px');
      hero.style.setProperty('--px', (-curX * 22).toFixed(2) + 'px');
    } else t0 = now - Math.min(now - t0, DUR * .9);
    requestAnimationFrame(laco);
  };
  // entrada: a primeira modelo já chega virando
  document.body.classList.add('entrada');
  const entra = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    document.body.classList.remove('entrada');
    vira(0).then(() => { t0 = performance.now(); });
    $$('.hero-txt>*').forEach((el, k) => { el.style.transitionDelay = (900 + k * 140) + 'ms'; setTimeout(() => el.style.transitionDelay = '', 2300); });
    $('.vidro').style.transitionDelay = '1100ms'; $('.setas').style.transitionDelay = '1500ms';
    t0 = performance.now(); requestAnimationFrame(laco);
    // depois, no tempo livre, baixa o resto
    setTimeout(() => { [1, 2, 3].forEach(viraSeq); $$('.mod img').forEach(m => { m.loading = 'eager'; }); }, 1200);
  }));
  const img0 = $('.mod img');
  Promise.all([
    img0.complete ? 1 : new Promise(r => { img0.onload = r; img0.onerror = r; }),
    document.fonts ? document.fonts.ready : 1,
    comPrazo(viraSeq(0), 2500)
  ]).then(entra);
  // deslizar no celular
  let sx = null;
  hero.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', e => {
    if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) mostra((atual + (dx < 0 ? 1 : LOOKS.length - 1)) % LOOKS.length);
  });

  /* ---------- RESULTADO QUE GIRA (com inércia) ---------- */
  const N = 86, cv = $('#giraCv'), ctx = cv.getContext('2d'), sec = $('#resultado'), gbar = $('#giraBar');
  const beats = $$('.gira-beats li');
  const frames = new Array(N); let iniciado = false;
  const src = i => `assets/gira/${String(i + 1).padStart(2, '0')}.webp`;
  const pronto = k => frames[k] && frames[k].naturalWidth;
  const perto = (k) => { let a = k; while (a > 0 && !pronto(a)) a--; return pronto(a) ? a : -1; };
  let fAlvo = 0, fAtual = 0, desenhado = -1, animando = false;
  const desenha = (f) => {
    const a = Math.floor(f), b = Math.min(N - 1, a + 1), fr = f - a;
    const ia = perto(a); if (ia < 0) return;
    const chave = ia + (pronto(b) ? fr : 0);
    if (Math.abs(chave - desenhado) < .004) return; desenhado = chave;
    ctx.globalAlpha = 1; ctx.drawImage(frames[ia], 0, 0, cv.width, cv.height);
    if (fr > .02 && pronto(b) && b !== ia) { ctx.globalAlpha = fr; ctx.drawImage(frames[b], 0, 0, cv.width, cv.height); ctx.globalAlpha = 1; }
  };
  const carrega = () => {
    if (iniciado) return; iniciado = true;
    carregaFolhas('assets/gira', N, 900, (i, c) => { frames[i] = c; desenhado = -1; desenha(fAtual); });
  };
  const passoGira = () => {
    // a animação "alcança" a rolagem suavemente e continua um pouco depois que você para
    fAtual += (fAlvo - fAtual) * .085;
    if (Math.abs(fAlvo - fAtual) < .01) fAtual = fAlvo;
    desenha(fAtual);
    if (fAtual !== fAlvo) requestAnimationFrame(passoGira); else animando = false;
  };
  const giraScroll = () => {
    const r = sec.getBoundingClientRect(), total = sec.offsetHeight - innerHeight;
    if (r.top < innerHeight * 2.5 && r.bottom > -innerHeight) carrega();
    const p = Math.min(Math.max(-r.top / total, 0), 1);
    fAlvo = Math.min(1, p / .82) * (N - 1);
    if (reduz) { fAtual = fAlvo; desenha(fAtual); }
    else if (!animando) { animando = true; requestAnimationFrame(passoGira); }
    gbar.style.width = (p * 100) + '%';
    const b = p < .3 ? 0 : p < .58 ? 1 : 2;
    beats.forEach((li, k) => li.classList.toggle('is-on', k === b));
  };
  addEventListener('scroll', giraScroll, { passive: true });
  addEventListener('resize', () => { desenhado = -1; desenha(fAtual); });
  giraScroll();

  /* ---------- REVELA ---------- */
  const alvos = $$('.titulo, .sub, .quiz, .cat-filtros, .at-foto, .at-bio, .at-pilares, .at-ass, .ag-botoes, .ad-mini, .nphone');
  alvos.forEach(el => el.classList.add('revela'));
  const io = new IntersectionObserver((es) => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, irmaos = el.classList.contains('rit') ? $$('.rit') : null;
    if (irmaos) el.style.transitionDelay = (irmaos.indexOf(el) % 5) * 70 + 'ms';
    el.classList.add('on'); io.unobserve(el);
  }), { rootMargin: '0px 0px -10% 0px' });
  alvos.forEach(el => io.observe(el));

  /* parallax suave na foto da Helena */
  const fotoH = $('.at-foto img');
  const para = () => {
    const r = fotoH.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = (innerHeight - r.top) / (innerHeight + r.height);
    fotoH.style.transform = `translateY(${-p * 13}%)`;
  };
  if (!reduz) { addEventListener('scroll', para, { passive: true }); para(); }

  /* ---------- CATÁLOGO ---------- */
  const CATS = { corte: ['Corte', '#5E4234', '#B48C70'], cor: ['Cor', '#7C4E2C', '#D9AE76'], trat: ['Tratamento', '#6E333C', '#C98B88'], final: ['Finalização', '#3F322C', '#9C8476'] };
  const SERV = [
    ['camadas', 'Camadas longas', 'corte', '1 h', 'a cada 3 meses', 'R$ 160', 'Camadas suaves que tiram o peso das pontas e dão movimento sem perder comprimento.', 'cabelos longos e pesados que ficam sem forma'],
    ['chanel', 'Chanel de bico', 'corte', '1 h', '6 a 8 semanas', 'R$ 160', 'Linha precisa na altura do queixo, um pouco mais longa na frente. Moderno e fácil de arrumar.', 'quem quer mudar o visual com pouca manutenção no dia a dia'],
    ['franja', 'Franja cortina', 'corte', '40 min', 'a cada 4 semanas', 'R$ 90', 'Franja aberta ao meio que emoldura o rosto e se mistura às camadas.', 'suavizar a testa e realçar o olhar'],
    ['reto', 'Corte reto', 'corte', '50 min', 'a cada 3 meses', 'R$ 150', 'Pontas retas e cheias, para o cabelo parecer mais grosso e saudável.', 'fios finos que precisam de densidade'],
    ['cachos-corte', 'Corte para cachos', 'corte', '1 h 30', 'a cada 3 meses', 'R$ 190', 'Feito com o cabelo seco, cacho a cacho, respeitando o desenho natural de cada mecha.', 'cacheados e crespos que querem volume equilibrado'],
    ['pixie', 'Pixie', 'corte', '50 min', 'a cada 5 semanas', 'R$ 150', 'Curto, texturizado e cheio de atitude: nuca leve e volume no topo.', 'quem quer praticidade total e um visual marcante'],
    ['loiro', 'Loiro manteiga', 'cor', '4 a 6 h', '3 a 4 meses', 'R$ 650', 'Mechas finas com tonalização dourada e raiz esfumada, para crescer sem marcar.', 'quem quer um loiro luminoso e natural', 1],
    ['caramelo', 'Morena iluminada', 'cor', '4 a 5 h', 'a cada 4 meses', 'R$ 590', 'Fios caramelo feitos à mão livre que acendem o rosto e mantêm a base escura.', 'morenas que querem luz sem virar loiras', 1],
    ['cobre', 'Ruivo acobreado', 'cor', '2 a 3 h', '6 a 8 semanas', 'R$ 320', 'Cor global com reflexo cobre intenso e fórmula pensada para durar.', 'quem quer uma cor marcante e brilhante', 1],
    ['babylights', 'Babylights', 'cor', '5 a 6 h', 'a cada 4 meses', 'R$ 720', 'Mechas ultrafinas que imitam o clareado natural do sol.', 'um loiro discreto, sem contraste de mecha'],
    ['contorno', 'Contorno iluminado', 'cor', '2 a 3 h', 'a cada 3 meses', 'R$ 380', 'Luz concentrada nas mechas da frente, que emolduram o rosto.', 'um toque de luz com manutenção leve'],
    ['platinado', 'Platinado', 'cor', '6 a 8 h', 'a cada 6 semanas', 'R$ 890', 'Loiro gelado e uniforme, com proteção dos fios em cada etapa. Pode exigir mais de uma sessão.', 'impacto máximo, com compromisso de cuidado em casa'],
    ['gloss', 'Gloss e tonalização', 'cor', '1 h', 'a cada 6 semanas', 'R$ 190', 'Banho de brilho que corrige o tom e devolve o reflexo da cor.', 'loiros amarelados e cores desbotadas'],
    ['brancos', 'Cobertura de brancos', 'cor', '1 h 30', '4 a 6 semanas', 'R$ 220', 'Cobertura completa da raiz com cor próxima ao seu tom natural.', 'cobrir os fios brancos com naturalidade'],
    ['brilho', 'Nutrição e brilho espelhado', 'trat', '1 h 30', 'a cada 15 dias no início', 'R$ 180', 'Repõe os óleos do fio e sela a cutícula: peso, controle de frizz e reflexo de vitrine.', 'fios com frizz, pontas secas e sem brilho', 1],
    ['hidratacao', 'Hidratação profunda', 'trat', '1 h', 'a cada 15 dias', 'R$ 160', 'Devolve água e maciez ao fio, com máscara escolhida para a sua curvatura.', 'cabelos ásperos e opacos'],
    ['reconstrucao', 'Reconstrução', 'trat', '1 h 30', 'conforme o diagnóstico', 'R$ 200', 'Repõe proteína e massa ao fio fragilizado pela química ou pelo calor.', 'fios elásticos, que quebram com facilidade'],
    ['headspa', 'Head spa', 'trat', '1 h', 'mensal', 'R$ 220', 'Limpeza profunda do couro cabeludo, massagem e vapor de ervas. Uma hora só sua.', 'oleosidade, caspa ou simplesmente desacelerar'],
    ['ondas', 'Ondas de babyliss', 'final', '1 h', 'para ocasiões', 'R$ 140', 'Ondas abertas e soltas, com fixação leve para durar o dia todo.', 'eventos, fotos e fins de semana'],
    ['escova', 'Escova modelada', 'final', '50 min', 'semanal', 'R$ 110', 'Volume na raiz, pontas para dentro e acabamento polido.', 'o dia a dia com cara de salão'],
    ['penteado', 'Penteados e noivas', 'final', '1 h 30', 'prova recomendada', 'R$ 280', 'Coques, semipresos e tranças pensados para o seu rosto e a ocasião. Noivas com prova antecipada.', 'casamentos, formaturas e festas'],
    ['cachos', 'Finalização de cachos', 'final', '1 h', 'semanal', 'R$ 130', 'Definição cacho a cacho, com fitagem e difusor.', 'cacheados que querem definição e brilho']
  ].map(([id, nome, cat, tempo, manut, preco, desc, ideal, foto]) => ({ id, nome, cat, tempo, manut, preco, desc, ideal, foto: !!foto }))
  ;['loiro','camadas','brilho','caramelo','franja','penteado','cobre','chanel','headspa','babylights','ondas','reto','hidratacao','contorno','cachos-corte','escova','platinado','reconstrucao','gloss','pixie','cachos','brancos'].forEach((id, k) => { const s = SERV.find(x => x.id === id); if (s) s.ordem = k; });
  SERV.sort((a, b) => a.ordem - b.ordem);
  const grade = $('#catGrade'), mais = $('#catMais');
  const seta = '<svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg>';
  grade.innerHTML = SERV.map((s, k) => {
    const [rot, c1, c2] = CATS[s.cat];
    return `<button class="card${s.foto ? '' : ' sem-foto'}" data-k="${k}" data-cat="${s.cat}" data-ini="${s.nome[0]}" style="--c1:${c1};--c2:${c2}">
      ${s.foto ? `<img src="assets/cat/${s.id}.webp" alt="" loading="lazy" width="640" height="800">` : ''}
      <span class="card-tag">${rot}</span><span class="card-abre">${seta}</span>
      <span class="card-base"><h3>${s.nome}</h3><span class="card-meta"><span>${s.tempo}</span><b>a partir de ${s.preco}</b></span></span></button>`;
  }).join('');
  const cards = $$('.card', grade);
  let filtro = 'todos', tudo = false;
  const LIM = () => celular() ? 6 : 8;
  const aplicaFiltro = (anima) => {
    let n = 0;
    cards.forEach(c => {
      const ok = filtro === 'todos' || c.dataset.cat === filtro;
      const mostra = ok && (tudo || filtro !== 'todos' || n < LIM());
      if (ok) n++;
      c.classList.toggle('some', !mostra);
      if (mostra && anima) { c.classList.remove('entra'); void c.offsetWidth; c.style.animationDelay = (Math.min(n, 8) * 50) + 'ms'; c.classList.add('entra'); }
    });
    mais.parentElement.hidden = tudo || filtro !== 'todos';
  };
  aplicaFiltro(false);
  $$('.cat-filtros button').forEach(b => b.addEventListener('click', () => {
    $$('.cat-filtros button').forEach(x => x.classList.toggle('is-on', x === b));
    filtro = b.dataset.f; aplicaFiltro(true);
  }));
  mais.addEventListener('click', () => { tudo = true; aplicaFiltro(true); });

  const modal = $('#modal'); let mAtual = 0, foco = null;
  const abre = (k) => {
    const s = SERV[k], [rot, c1, c2] = CATS[s.cat]; mAtual = k;
    const fig = $('.modal-foto', modal), im = $('#mImg');
    fig.style.setProperty('--c1', c1); fig.style.setProperty('--c2', c2);
    fig.classList.toggle('sem-foto', !s.foto);
    if (s.foto) { im.src = `assets/cat/${s.id}.webp`; im.alt = s.nome; im.hidden = false; } else { im.removeAttribute('src'); im.hidden = true; }
    $('#mTag').textContent = rot; $('#mTit').textContent = s.nome; $('#mDesc').textContent = s.desc;
    $('#mTempo').textContent = s.tempo; $('#mManut').textContent = s.manut; $('#mPreco').textContent = s.preco; $('#mIdeal').textContent = s.ideal;
    if (modal.hidden) { foco = document.activeElement; modal.hidden = false; document.body.classList.add('travada'); $('.modal-x', modal).focus(); }
    else { const cx = $('.modal-caixa', modal); cx.style.animation = 'none'; void cx.offsetWidth; cx.style.animation = ''; }
  };
  const fecha = () => { modal.hidden = true; document.body.classList.remove('travada'); if (foco) foco.focus(); };
  grade.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) abre(+c.dataset.k); });
  $$('[data-fecha]', modal).forEach(el => el.addEventListener('click', fecha));
  addEventListener('keydown', e => { if (!modal.hidden && e.key === 'Escape') fecha(); });
  $('#mProx').addEventListener('click', () => {
    const vis = cards.filter(c => filtro === 'todos' || c.dataset.cat === filtro).map(c => +c.dataset.k);
    abre(vis[(vis.indexOf(mAtual) + 1) % vis.length]);
  });
  $('#mAgendar').addEventListener('click', () => {
    servEscolhido = SERV[mAtual].nome; atualizaZap();
    fecha(); $('#agendar').scrollIntoView({ behavior: reduz ? 'auto' : 'smooth' });
  });

  /* ---------- DIAGNÓSTICO ---------- */
  const RES = {
    h: ['Hidratação', 'Seu fio está com sede: perdeu água e, com ela, o brilho e a maciez. Um ritual de hidratação devolve o toque sedoso em uma sessão, e a gente te ensina a manter em casa.'],
    n: ['Nutrição', 'Faltam óleos e lipídios, por isso o frizz e as pontas secas. A nutrição sela a cutícula, controla o volume e protege do calor de secador e chapinha.'],
    r: ['Reconstrução', 'A química e o calor levaram parte da massa do fio, por isso ele estica e quebra. A reconstrução repõe proteína e devolve força. Fazemos um teste de elasticidade na avaliação.']
  };
  const quiz = $('#quiz'), qs = $$('.q', quiz), passos = $$('.q-passos i', quiz);
  let resp = [];
  const vaiPara = (n) => {
    qs.forEach((q, k) => { q.classList.toggle('saiu', k < n); q.classList.toggle('is-on', k === n); });
    passos.forEach((p, k) => p.classList.toggle('is-on', k <= n));
    quiz.classList.toggle('fim', n === 3);
  };
  $$('.q-ops button', quiz).forEach(b => b.addEventListener('click', () => {
    const n = +b.closest('.q').dataset.q; resp[n] = b.dataset.v;
    if (n < 2) return vaiPara(n + 1);
    const cont = { h: 0, n: 0, r: 0 }; resp.forEach(v => cont[v]++);
    let k = Object.keys(cont).sort((a, b2) => cont[b2] - cont[a])[0];
    if (resp[2] === 'r' && cont.r >= 1 && cont[k] < 3) k = cont.r >= cont[k] - 1 ? 'r' : k; // química pesa
    $('#qResT').textContent = RES[k][0]; $('#qResD').textContent = RES[k][1];
    $('#qZap').href = zapLink(`Olá, ÉLAN! Fiz o diagnóstico no site e o resultado foi ${RES[k][0]}. Gostaria de agendar uma avaliação.`);
    vaiPara(3);
  }));
  $('#qRefazer').addEventListener('click', () => { resp = []; vaiPara(0); });

  /* ---------- AGENDAR: WhatsApp, celular e antes/depois em miniatura ---------- */
  let servEscolhido = '';
  const msgAg = () => `Olá, ÉLAN! Gostaria de agendar ${servEscolhido || 'um horário'}. Quais horários vocês têm disponíveis?`;
  const atualizaZap = () => { $('#agZap').href = zapLink(msgAg()); };
  atualizaZap();
  // celular flutuante (mesmo mockup da A3): escala acompanha a coluna
  const ph = $('#nPhone'), st = ph.querySelector('.nphone__stage');
  const encaixa = () => st.style.setProperty('--s', ph.clientWidth / 566);
  encaixa(); addEventListener('resize', encaixa);
  // antes e depois em miniatura
  $$('.mini').forEach((f, k) => {
    const r = f.querySelector('input');
    r.addEventListener('input', () => f.style.setProperty('--p', r.value + '%'));
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting || reduz) return; io.disconnect();
      const a0 = performance.now() + k * 250;
      const anima = n => { const t = Math.min(Math.max((n - a0) / 1600, 0), 1), v = 50 + Math.sin(t * Math.PI * 2) * 25 * (1 - t); f.style.setProperty('--p', v + '%'); r.value = v; if (t < 1) requestAnimationFrame(anima); };
      requestAnimationFrame(anima);
    }, { threshold: .6 });
    io.observe(f);
  });
})();
