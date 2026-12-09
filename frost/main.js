(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- topo ----------
  const top = document.querySelector('.top');
  top.classList.add('solido');

  // ---------- hero: vitrine de banners vivos ----------
  const vitrine = document.querySelector('.vitrine');
  const trilho = document.getElementById('vtTrilho');
  const TEMPO = 5500;
  // partículas (neve fria ou brasa quente)
  vitrine.querySelectorAll('[data-neve]').forEach((c) => {
    if (reduce) return;
    const quente = c.classList.contains('quente');
    for (let i = 0; i < +c.dataset.neve; i++) {
      const f = document.createElement('span');
      f.className = 'floco';
      const t = 2 + Math.random() * 3.5;
      f.style.cssText = `left:${(Math.random() * 98).toFixed(1)}%;width:${t.toFixed(1)}px;height:${t.toFixed(1)}px;--dx:${(Math.random() * 80 - 40).toFixed(0)}px;animation-duration:${(quente ? 3 + Math.random() * 3 : 7 + Math.random() * 7).toFixed(2)}s;animation-delay:${(-Math.random() * 12).toFixed(2)}s;${quente ? `bottom:${(Math.random() * 30).toFixed(0)}%` : ''}`;
      c.appendChild(f);
    }
  });
  // desfile dos 10 looks no banner "Monte o look" (lista repetida para o laço não ter emenda)
  const NOMES_LOOK = ['Clássico', 'Cargo', 'Quadra', 'Smart', 'Verão', 'Noite', 'Esporte', 'Workwear', 'Flanela', 'Chuva'];
  const desfile = document.getElementById('vtDesfile');
  const umaVolta = NOMES_LOOK.map((n, i) => `<button class="vt-modelo" data-i="${i}" aria-label="Abrir o look ${n}"><img src="assets/looks/look-${String(i + 1).padStart(2, '0')}.webp" alt="" loading="lazy" draggable="false"><span>${String(i + 1).padStart(2, '0')} · ${n}</span></button>`).join('');
  desfile.innerHTML = umaVolta;
  // roleta: um modelo na frente, os outros atrás, menores e desfocados; troca a cada 1,8 s
  const modelos = [...desfile.children];
  let frente = 0;
  function roleta() {
    const n = modelos.length;
    modelos.forEach((m, i) => {
      let k = i - frente; if (k > n / 2) k -= n; if (k <= -n / 2) k += n;
      const a = Math.abs(k);
      const W = desfile.clientWidth || 600;
      const x = Math.sign(k) * [0, .27, .44, .56][Math.min(a, 3)] * W;
      m.style.transform = `translateX(calc(-50% + ${x.toFixed(0)}px)) scale(${[1, .7, .52, .42][Math.min(a, 3)]})`;
      m.style.filter = a ? `blur(${a === 1 ? 5 : 10}px) saturate(.7)` : 'none';
      m.style.opacity = a > 2 ? 0 : [1, .75, .4][a];
      m.style.zIndex = 10 - a;
      m.classList.toggle('frente', k === 0);
      m.tabIndex = k === 0 ? 0 : -1;
    });
  }
  roleta();
  addEventListener('resize', roleta);
  setInterval(() => {
    if (!desfile.closest('.vt-slide.on') || desfile.matches(':hover') || reduce) return;
    frente = (frente + 1) % modelos.length; roleta();
  }, 1800);
  desfile.addEventListener('click', (e) => {
    const b = e.target.closest('.vt-modelo'); if (!b) return;
    if (!b.classList.contains('frente')) { frente = +b.dataset.i; roleta(); return; }
    document.getElementById('looks').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => abreLook(+b.dataset.i), 700);
  });
  const reais = [...trilho.children];
  const NS = reais.length;
  trilho.appendChild(reais[0].cloneNode(true)); // cópia do primeiro para o laço não "voltar correndo"
  const slides = [...trilho.children];
  slides[NS].setAttribute('aria-hidden', 'true');
  slides[NS].querySelectorAll('a').forEach((a) => (a.tabIndex = -1));
  // leque de cards: o card da frente vai trocando
  const leques = [...trilho.querySelectorAll('[data-leque]')].map((el) => ({ el, figs: [...el.children], at: Math.floor(el.children.length / 2) }));
  function arruma(l) {
    const n = l.figs.length;
    l.figs.forEach((f, i) => {
      let k = i - l.at; if (k > n / 2) k -= n; if (k < -n / 2) k += n;
      const a = Math.abs(k);
      f.style.transform = `translate(calc(-50% + ${k * 52}%), calc(-50% + ${a * 7}%)) rotate(${k * 8}deg) scale(${1 - a * 0.13})`;
      f.style.zIndex = 10 - a;
      f.classList.toggle('ativo', k === 0);
    });
  }
  leques.forEach(arruma);
  setInterval(() => leques.forEach((l) => { if (l.el.closest('.vt-slide.on') && !vitrine.classList.contains('pausa')) { l.at = (l.at + 1) % l.figs.length; arruma(l); } }), 1900);

  const pontos = document.getElementById('vtPontos');
  pontos.innerHTML = reais.map((r, i) => `<button aria-label="Banner ${i + 1}: ${r.getAttribute('aria-label')}"><i></i></button>`).join('');
  pontos.style.setProperty('--tempo', TEMPO + 'ms');
  let idx = 0, relogio;
  // liga um slide sem rodar a animação de entrada (usado na troca invisível com a cópia)
  function ligaSemEntrada(el) { el.classList.add('sem-entrada'); el.querySelectorAll('*').forEach((x) => (x.style.transition = 'none')); el.classList.add('on'); void el.offsetWidth; el.querySelectorAll('*').forEach((x) => (x.style.transition = '')); }
  function marcaPonto() {
    const r = idx % NS;
    pontos.querySelectorAll('button').forEach((b) => b.classList.remove('on'));
    void pontos.offsetWidth;
    pontos.children[r].classList.add('on');
  }
  function vai(i) {
    idx = i;
    trilho.classList.remove('sem-anim');
    trilho.style.transform = `translate3d(${-idx * 100}%,0,0)`;
    slides.forEach((s, k) => { if (k !== idx) s.classList.remove('on'); });
    slides[idx].classList.add('on');
    reais.forEach((s, k) => s.setAttribute('aria-hidden', k === idx % NS ? 'false' : 'true'));
    marcaPonto(); agenda();
  }
  trilho.addEventListener('transitionend', (e) => {
    if (e.target !== trilho || idx !== NS) return;
    trilho.classList.add('sem-anim');
    idx = 0; trilho.style.transform = 'translate3d(0,0,0)';
    ligaSemEntrada(slides[0]); slides[NS].classList.remove('on');
  });
  function proximo() { vai(idx >= NS ? 1 : idx + 1); }
  function anterior() {
    if (idx === 0) {
      trilho.classList.add('sem-anim'); idx = NS; trilho.style.transform = `translate3d(${-NS * 100}%,0,0)`;
      ligaSemEntrada(slides[NS]); slides[0].classList.remove('on'); void trilho.offsetWidth;
      requestAnimationFrame(() => vai(NS - 1)); return;
    }
    vai(idx - 1);
  }
  function agenda() { clearTimeout(relogio); if (!vitrine.classList.contains('pausa') && !reduce) relogio = setTimeout(proximo, TEMPO); }
  document.getElementById('vtProx').addEventListener('click', proximo);
  document.getElementById('vtAnt').addEventListener('click', anterior);
  pontos.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) vai([...pontos.children].indexOf(b)); });
  vitrine.addEventListener('mouseenter', () => { vitrine.classList.add('pausa'); clearTimeout(relogio); });
  vitrine.addEventListener('mouseleave', () => { vitrine.classList.remove('pausa'); marcaPonto(); agenda(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(relogio); else agenda(); });
  // arrastar no celular
  let x0 = null;
  vitrine.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
  vitrine.addEventListener('pointerup', (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 50) (dx < 0 ? proximo : anterior)(); });
  vitrine.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') proximo(); if (e.key === 'ArrowLeft') anterior(); });
  requestAnimationFrame(() => vai(0));
  // brilho do botão de vidro acompanha o mouse
  vitrine.querySelectorAll('.vt-cta.creme').forEach((b) => b.addEventListener('pointermove', (e) => {
    const r = b.getBoundingClientRect();
    b.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    b.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  }));

  // ---------- dados ----------
  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const parc = (v) => `ou 10x de ${brl(v / 10)} sem juros`;
  const NUM = ['38', '39', '40', '41', '42', '43', '44'];
  const ROUPA = ['P', 'M', 'G', 'GG'];
  const UNICO = ['Único'];
  const TENIS = {
    af1:    { nome: "Air Force 1 '07", cor: 'Triple White', linha: 'Nike Sportswear', preco: 899.99 },
    aj1:    { nome: 'Air Jordan 1 High OG', cor: 'Vermelho / Branco / Preto', linha: 'Jordan', preco: 1399.99 },
    aj11:   { nome: 'Air Jordan 11 Retro', cor: 'Branco / Preto verniz', linha: 'Jordan', preco: 1799.99 },
    aj3:    { nome: 'Air Jordan 3 Retro', cor: 'White Cement', linha: 'Jordan', preco: 1499.99 },
    aj4:    { nome: 'Air Jordan 4 Retro', cor: 'Preto / Cinza / Vermelho', linha: 'Jordan', preco: 1699.99 },
    am1:    { nome: 'Air Max 1', cor: 'Branco / Vermelho', linha: 'Nike Sportswear', preco: 999.99 },
    am90:   { nome: 'Air Max 90', cor: 'Branco / Cinza / Infrared', linha: 'Nike Sportswear', preco: 949.99 },
    am97:   { nome: 'Air Max 97', cor: 'Prata metálico', linha: 'Nike Sportswear', preco: 1299.99 },
    cortez: { nome: 'Cortez', cor: 'Branco / Vermelho / Azul', linha: 'Nike Sportswear', preco: 599.99 },
    dunk:   { nome: 'Dunk Low', cor: 'Preto / Branco', linha: 'Nike Sportswear', preco: 899.99 },
  };
  const ORDEM = ['aj1', 'aj4', 'aj11', 'aj3', 'dunk', 'af1', 'am1', 'am90', 'am97', 'cortez'];

  // cada look: tênis + peças; x/y = posição do ponto na foto do modelo (%)
  const P = (tipo, nome, preco, x, y, tam = ROUPA) => ({ tipo, nome, preco, x, y, tam });
  const LOOKS = [
    { nome: 'Clássico', tenis: 'aj1', pecas: [P('acc', 'Boné aba curva preto', 149.9, 52, 3, UNICO), P('top', 'Camiseta oversized preta', 179.9, 50, 24), P('bottom', 'Calça jeans baggy clara', 349.9, 40, 62)] },
    { nome: 'Cargo', tenis: 'dunk', pecas: [P('top', 'Camiseta oversized branca', 179.9, 50, 24), P('bottom', 'Calça cargo preta', 329.9, 42, 64)] },
    { nome: 'Quadra', tenis: 'aj4', pecas: [P('top', 'Moletom canguru preto', 389.9, 50, 22), P('bottom', 'Bermuda moletom cinza', 219.9, 45, 54), P('meia', 'Meia cano alto branca', 59.9, 37, 83, UNICO)] },
    { nome: 'Smart', tenis: 'am1', pecas: [P('top', 'Polo de tricô off-white', 279.9, 50, 22), P('bottom', 'Calça pregas bege', 359.9, 44, 62)] },
    { nome: 'Verão', tenis: 'af1', pecas: [P('top', 'Camiseta branca básica', 149.9, 50, 24), P('bottom', 'Bermuda jeans larga', 249.9, 44, 58), P('meia', 'Meia cano alto branca', 59.9, 40, 85, UNICO)] },
    { nome: 'Noite', tenis: 'aj11', pecas: [P('top', 'Camisa preta de linho', 259.9, 50, 24), P('bottom', 'Calça wide preta', 339.9, 44, 64)] },
    { nome: 'Esporte', tenis: 'am90', pecas: [P('top', 'Moletom com zíper cinza', 399.9, 50, 24), P('bottom', 'Calça de nylon preta', 299.9, 44, 66)] },
    { nome: 'Workwear', tenis: 'aj3', pecas: [P('acc', 'Gorro canelado vermelho', 119.9, 52, 3, UNICO), P('top', 'Camiseta chumbo lavada', 179.9, 50, 26), P('bottom', 'Calça carpinteiro bege', 329.9, 42, 64)] },
    { nome: 'Flanela', tenis: 'cortez', pecas: [P('over', 'Camisa xadrez de flanela', 289.9, 16, 32), P('top', 'Camiseta branca básica', 149.9, 52, 24), P('bottom', 'Calça de trabalho preta', 319.9, 44, 66)] },
    { nome: 'Chuva', tenis: 'am97', pecas: [P('top', 'Jaqueta corta-vento preta', 449.9, 50, 22), P('bottom', 'Bermuda cargo cinza', 239.9, 46, 56), P('meia', 'Meia cano alto preta', 59.9, 34, 84, UNICO)] },
  ];
  const n2 = (i) => String(i + 1).padStart(2, '0');
  LOOKS.forEach((l, i) => {
    l.img = `assets/looks/look-${n2(i)}.webp`;
    l.pecas.forEach((p) => (p.img = `assets/pecas/l${n2(i)}-${p.tipo}.webp`));
    const t = TENIS[l.tenis];
    l.pecas.push({ tipo: 'tenis', nome: `${t.nome} · ${t.cor}`, preco: t.preco, x: 31, y: 94, tam: NUM, img: `assets/pecas/l${n2(i)}-tenis.webp`, chao: `assets/parede/${l.tenis}.webp` });
  });

  // ---------- carrinho (genérico) ----------
  const itens = [];
  const car = document.getElementById('carrinho');
  const fundo = document.getElementById('fundoCarrinho');
  const qtdEl = document.getElementById('qtdCarrinho');
  function abre() { document.getElementById('avisoCar')?.classList.remove('vis'); fechaPainel(); car.classList.add('aberto'); car.setAttribute('aria-hidden', 'false'); fundo.hidden = false; }
  function fecha() { car.classList.remove('aberto'); car.setAttribute('aria-hidden', 'true'); fundo.hidden = true; }
  function render() {
    const box = document.getElementById('carItens');
    const n = itens.reduce((s, x) => s + x.q, 0);
    qtdEl.textContent = n; qtdEl.classList.toggle('tem', n > 0);
    document.getElementById('carTotal').textContent = brl(itens.reduce((s, x) => s + x.q * x.preco, 0));
    if (!itens.length) { box.innerHTML = '<p class="vazio">Seu carrinho está vazio.</p>'; return; }
    box.innerHTML = itens.map((x, i) => `
      <div class="item"><img src="${x.img}" alt="" style="object-fit:contain;padding:6px">
        <div><b>${x.nome}</b><small>Tamanho ${x.t} · ${brl(x.preco)}</small>
          <div class="qtd-ctrl"><button data-i="${i}" data-d="-1" aria-label="Diminuir">−</button><span>${x.q}</span><button data-i="${i}" data-d="1" aria-label="Aumentar">+</button></div>
        </div></div>`).join('');
  }
  function adiciona(nome, img, preco, t, abrir = true) {
    const ex = itens.find((x) => x.nome === nome && x.t === t);
    if (ex) ex.q++; else itens.push({ nome, img, preco, t, q: 1 });
    render();
    qtdEl.animate([{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 350 });
    if (abrir) abre();
  }
  document.getElementById('carItens').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-i]'); if (!b) return;
    const it = itens[+b.dataset.i]; it.q += +b.dataset.d;
    if (it.q <= 0) itens.splice(+b.dataset.i, 1);
    render();
  });
  document.getElementById('abreCarrinho').addEventListener('click', abre);
  document.getElementById('fechaCarrinho').addEventListener('click', fecha);
  fundo.addEventListener('click', fecha);

  // ---------- A Parede ----------
  const sala = document.getElementById('sala');
  const muro = document.getElementById('muro');
  const veu = document.getElementById('salaVeu');
  const linhas = [ORDEM.slice(0, 5), ORDEM.slice(5)];
  muro.innerHTML = linhas.map((ln, r) => `<div class="linha-prat">${ln.map((k, c) => `
    <button class="vaga" data-k="${k}" style="--i:${r * 5 + c}" aria-label="${TENIS[k].nome}, ${brl(TENIS[k].preco)}">
      <i class="foco"></i><img src="assets/parede/${k}.webp" alt="" loading="lazy" draggable="false">
      <i class="prat"></i><i class="led"></i><i class="banho"></i>
      <span class="nome-v"><b>${TENIS[k].nome}</b>${brl(TENIS[k].preco)}</span>
    </button>`).join('')}</div>`).join('');
  // as luzes acendem uma a uma quando a parede entra na tela
  new IntersectionObserver((es, ob) => es.forEach((e) => { if (e.isIntersecting) { sala.classList.add('acesa'); ob.disconnect(); } }), { threshold: 0.35 }).observe(sala);

  const painel = document.getElementById('painel');
  const corpo = document.getElementById('pnCorpo');
  let parIdx = -1, tamPar = null;
  function zoomEm(k) {
    const v = muro.querySelector(`.vaga[data-k="${k}"]`);
    muro.querySelectorAll('.vaga').forEach((x) => x.classList.toggle('on', x === v));
    const S = sala.getBoundingClientRect();
    const estreito = S.width < 900;
    const esc = estreito ? 1.9 : 2.3;
    // posição da vaga sem o zoom atual
    const cx = v.offsetLeft + v.offsetWidth / 2;
    const cy = v.offsetTop + v.offsetHeight * 0.62;
    const alvoX = estreito ? S.width * 0.5 : (S.width - 420) * 0.5;
    const alvoY = estreito ? S.height * 0.2 : S.height * 0.52;
    muro.style.transform = `translate(${alvoX - cx * esc}px, ${alvoY - cy * esc}px) scale(${esc})`;
    sala.classList.add('zoom'); veu.hidden = false;
  }
  function preenche(i) {
    const k = ORDEM[i], t = TENIS[k];
    document.getElementById('pnConta').textContent = `${n2(i)} / ${ORDEM.length}`;
    
    document.getElementById('pnNome').textContent = t.nome;
    document.getElementById('pnCor').textContent = t.cor;
    document.getElementById('pnPreco').textContent = brl(t.preco);
    document.getElementById('pnParc').textContent = parc(t.preco) + ' · 5% off no Pix';
    document.getElementById('pnTam').innerHTML = NUM.map((n) => `<button>${n}</button>`).join('');
    document.getElementById('pnEscolha').textContent = 'Escolha um';
    document.getElementById('pnAviso').hidden = true;
    tamPar = null;
  }
  function abrePar(i) {
    const vinha = parIdx >= 0 && painel.classList.contains('aberto');
    parIdx = (i + ORDEM.length) % ORDEM.length;
    if (!vinha) {
      const S = sala.getBoundingClientRect();
      if (S.top < -40 || S.bottom > innerHeight + 40) scrollTo({ top: S.top + scrollY - (innerHeight - S.height) / 2, behavior: 'smooth' });
      preenche(parIdx);
    } else {
      corpo.classList.add('troca');
      setTimeout(() => { preenche(parIdx); corpo.classList.remove('troca'); }, 260);
    }
    zoomEm(ORDEM[parIdx]);
    painel.classList.add('aberto'); painel.setAttribute('aria-hidden', 'false');
  }
  function fechaPainel() {
    if (!painel.classList.contains('aberto')) return;
    painel.classList.remove('aberto'); painel.setAttribute('aria-hidden', 'true');
    muro.style.transform = ''; sala.classList.remove('zoom'); veu.hidden = true;
    setTimeout(() => muro.querySelectorAll('.vaga.on').forEach((n) => n.classList.remove('on')), 500);
  }
  muro.addEventListener('click', (e) => { const b = e.target.closest('.vaga'); if (b) abrePar(ORDEM.indexOf(b.dataset.k)); });
  veu.addEventListener('click', fechaPainel);
  document.getElementById('fechaPainel').addEventListener('click', fechaPainel);
  document.getElementById('pnAnt').addEventListener('click', () => abrePar(parIdx - 1));
  document.getElementById('pnProx').addEventListener('click', () => abrePar(parIdx + 1));
  document.getElementById('pnTam').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    document.querySelectorAll('#pnTam button').forEach((x) => x.classList.toggle('on', x === b));
    tamPar = b.textContent; document.getElementById('pnAviso').hidden = true;
    document.getElementById('pnEscolha').textContent = `BR ${tamPar}`;
  });
  document.getElementById('pnComprar').addEventListener('click', () => {
    if (!tamPar) { document.getElementById('pnAviso').hidden = false; return; }
    const k = ORDEM[parIdx], t = TENIS[k];
    adiciona(`${t.nome} · ${t.cor}`, `assets/parede/${k}.webp`, t.preco, tamPar);
  });
  addEventListener('resize', () => { if (painel.classList.contains('aberto')) zoomEm(ORDEM[parIdx]); });
  // se a pessoa rolar para longe da parede, fecha o painel
  addEventListener('scroll', () => { if (!painel.classList.contains('aberto')) return; const r = sala.getBoundingClientRect(); if (r.bottom < innerHeight * 0.3 || r.top > innerHeight * 0.7) fechaPainel(); }, { passive: true });

  // ---------- Monte o look ----------
  const secLooks = document.getElementById('looks');
  const pista = document.getElementById('pista');
  const neste = document.getElementById('neste');
  pista.innerHTML = LOOKS.map((l, i) => `
    <div class="mod" data-i="${i}" role="button" tabindex="0" aria-label="Look ${n2(i)}, ${l.nome}">
      <img src="${l.img}" alt="" draggable="false">
      ${l.pecas.map((p, j) => `<button class="pino${p.x > 55 ? ' esq' : ''}" data-j="${j}" style="left:${p.x}%;top:${p.y}%;--j:${j}" tabindex="-1" aria-label="${p.nome}">${j + 1}<em>${p.nome} · ${brl(p.preco)}</em></button>`).join('')}
    </div>`).join('');
  const mods = [...pista.querySelectorAll('.mod')];
  const est = mods.map(() => ({ x: 0, s: 1, b: 0, o: 1, primeira: true }));
  let off = 0, offAlvo = null, sobre = -1, sel = -1, foco = -1, painelDe = -1, ult = performance.now();

  function montaPainel(i, comAcoes) {
    const l = LOOKS[i], total = l.pecas.reduce((s, p) => s + p.preco, 0);
    neste.innerHTML = `<div class="neste-topo"><h3>Neste look</h3><span>${l.pecas.length} PEÇAS</span></div>
      <div class="neste-lista">${l.pecas.map((p, j) => `
        <div class="peca" data-j="${j}" style="--j:${j}">
          <span class="num">${j + 1}</span><img src="${p.img}" alt="">
          <div><b>${p.nome}</b><div class="pr">${brl(p.preco)}</div>
            <select aria-label="Tamanho de ${p.nome}">${p.tam.map((t) => `<option${(t === '41' || t === 'M') ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
          <button class="add" aria-label="Adicionar ${p.nome}">+</button>
        </div>`).join('')}</div>
      <div class="look-total"><span>Look completo</span><b>${brl(total)}</b></div>
      <button class="comprar" id="lookTodo">Adicionar o look completo</button>`;
    painelDe = i;
    neste.querySelectorAll('.peca').forEach((row) => {
      const j = +row.dataset.j, p = l.pecas[j];
      row.addEventListener('mouseenter', () => marca(j));
      row.addEventListener('mouseleave', () => marca(-1));
      row.querySelector('.add').addEventListener('click', (e) => {
        adiciona(p.nome, p.img, p.preco, row.querySelector('select').value, false);
        const b = e.currentTarget; b.textContent = '✓'; b.classList.add('ok');
        setTimeout(() => { b.textContent = '+'; b.classList.remove('ok'); }, 1400);
      });
    });
    document.getElementById('lookTodo').addEventListener('click', () => {
      neste.querySelectorAll('.peca').forEach((row) => { const p = l.pecas[+row.dataset.j]; adiciona(p.nome, p.img, p.preco, row.querySelector('select').value, false); });
      abre();
    });
  }
  function marca(j) {
    if (sel < 0) return;
    mods[sel].querySelectorAll('.pino').forEach((p) => p.classList.toggle('on', +p.dataset.j === j));
    neste.querySelectorAll('.peca').forEach((p) => p.classList.toggle('on', +p.dataset.j === j));
  }
  function abreLook(i) {
    sel = i; sobre = -1;
    secLooks.classList.add('sel');
    mods.forEach((m, k) => m.classList.toggle('ativo', k === i));
    const l = LOOKS[i];
    document.querySelector('#lookRotulo small').textContent = `Look ${n2(i)}`;
    document.querySelector('#lookRotulo b').textContent = l.nome;
    if (painelDe !== i) montaPainel(i);
    const r = secLooks.getBoundingClientRect();
    if (r.top > 80 || r.top < -200) scrollTo({ top: r.top + scrollY - 20, behavior: 'smooth' });
  }
  function fechaLook() {
    if (sel < 0) return;
    mods[sel].classList.remove('ativo'); marca(-1);
    // continua o carrossel a partir do look aberto
    off = sel * passoAtual; offAlvo = null; est.forEach((e) => (e.primeira = false));
    sel = -1; secLooks.classList.remove('sel');
  }
  pista.addEventListener('click', (e) => {
    if (e.target.closest('.pino')) return;
    const m = e.target.closest('.mod');
    if (sel < 0 && m) abreLook(+m.dataset.i);
  });
  pista.addEventListener('keydown', (e) => { const m = e.target.closest('.mod'); if (m && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abreLook(+m.dataset.i); } });
  mods.forEach((m, i) => {
    m.addEventListener('mouseenter', () => { if (sel < 0) { sobre = i; if (painelDe !== i) montaPainel(i); } });
    m.addEventListener('mouseleave', () => { if (sobre === i) sobre = -1; });
    m.querySelectorAll('.pino').forEach((p) => {
      p.addEventListener('mouseenter', () => marca(+p.dataset.j));
      p.addEventListener('mouseleave', () => marca(-1));
      p.addEventListener('click', (e) => { e.stopPropagation(); marca(+p.dataset.j); neste.querySelector(`.peca[data-j="${p.dataset.j}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
    });
  });
  document.getElementById('lookFecha').addEventListener('click', fechaLook);
  let passoAtual = 200;
  function anda(dir) {
    if (sel >= 0) {
      // com um look aberto, as setas trocam de look
      const n = (sel + dir + mods.length) % mods.length;
      mods[sel].classList.remove('ativo'); marca(-1);
      off = n * passoAtual; offAlvo = null;
      abreLook(n); return;
    }
    const base = offAlvo !== null ? offAlvo : Math.round(off / passoAtual) * passoAtual;
    offAlvo = base + dir * passoAtual;
    foco = -1;
  }
  document.getElementById('lookAnt').addEventListener('click', () => anda(-1));
  document.getElementById('lookProx').addEventListener('click', () => anda(1));

  // laço do carrossel: desliza devagar; nítido no centro, desfocado nas pontas
  let visivel = false;
  new IntersectionObserver((es) => es.forEach((e) => (visivel = e.isIntersecting)), { threshold: 0 }).observe(pista);
  function lacoLooks(t) {
    const dt = Math.min(0.05, (t - ult) / 1000); ult = t;
    if (visivel) {
      const W = pista.clientWidth, H = pista.clientHeight;
      const passo = Math.max(150, H * 0.27), T = passo * mods.length;
      if (offAlvo !== null) { off += (offAlvo - off) * Math.min(1, dt * 5); if (Math.abs(offAlvo - off) < 0.5) { off = offAlvo; offAlvo = null; } }
      passoAtual = passo;
      let perto = -1, menor = 1e9;
      mods.forEach((m, i) => {
        let x = ((i * passo - off) % T + T * 1.5) % T - T / 2;
        const d = Math.abs(x) / (W / 2);
        let s = 1 - Math.min(d, 1.2) * 0.2, b = Math.max(0, d - 0.18) * 7, o = 1 - Math.max(0, d - 0.7) * 1.6;
        if (Math.abs(x) < menor) { menor = Math.abs(x); perto = i; }
        if (sel >= 0) {
          if (i === sel) { x = 0; s = W < 600 ? 1.04 : 1.24; b = 0; o = 1; }
          else { x = x * 1.6 + Math.sign(x || 1) * W * 0.15; b = 12; o = 0; }
        } else if (i === sobre) { s += 0.04; b = 0; o = 1; }
        const e = est[i];
        // depois do carrossel dar a volta, o modelo pula de ponta a ponta sem animar
        const salto = Math.abs(x - e.x) > T * 0.5;
        const k = e.primeira || salto ? 1 : (sel >= 0 || i === sobre ? 0.09 : 0.2);
        e.x += (x - e.x) * k; e.s += (s - e.s) * k; e.b += (b - e.b) * k; e.o += (o - e.o) * k; e.primeira = false;
        m.style.transform = `translateX(calc(-50% + ${e.x.toFixed(1)}px)) scale(${e.s.toFixed(3)})`;
        m.style.filter = e.b > 0.3 ? `blur(${e.b.toFixed(1)}px)` : 'none';
        m.style.opacity = Math.max(0, Math.min(1, e.o)).toFixed(3);
        m.style.zIndex = i === sel || i === sobre ? 5 : 1 + Math.round((1 - Math.min(d, 1)) * 3);
        m.style.pointerEvents = sel >= 0 && i !== sel ? 'none' : '';
      });
      // sem mouse em cima, o painel acompanha o modelo do centro
      if (sel < 0 && sobre < 0 && perto !== foco) { foco = perto; if (painelDe !== perto) montaPainel(perto); }
    }
    requestAnimationFrame(lacoLooks);
  }
  montaPainel(0);
  requestAnimationFrame(lacoLooks);

  // ---------- A loja ----------
  const CALCA = ['38', '40', '42', '44', '46'];
  const R = (id, nome, cat, preco, tam = ROUPA, novo = false) => ({ id, nome, cat, preco, tam, novo, a: `assets/loja/${id}-a.webp`, b: `assets/loja/${id}-b.webp` });
  const PRODUTOS = [
    R('camiseta-preta', 'Camiseta Heavy Oversized Preta', 'cima', 189.9, ROUPA, true),
    R('jeans-claro', 'Calça Jeans Baggy Clara', 'baixo', 349.9),
    R('bomber-vinho', 'Jaqueta Bomber Vinho', 'jaquetas', 699.9, ROUPA, true),
    R('moletom-cinza', 'Moletom Canguru Mescla', 'cima', 389.9),
    R('cargo-preta', 'Calça Cargo Wide Preta', 'baixo', 329.9),
    R('puffer-oliva', 'Puffer Cropped Oliva', 'jaquetas', 649.9, ROUPA, true),
    R('camiseta-off', 'Camiseta Heavy Oversized Off-White', 'cima', 189.9),
    R('jorts', 'Bermuda Jeans Larga', 'bermudas', 249.9, CALCA),
    R('bone-preto', 'Boné Six-Panel Preto Lavado', 'acessorios', 149.9, UNICO),
    R('moletom-ziper', 'Moletom Zíper Grafite', 'cima', 419.9),
    R('veludo-caramelo', 'Jaqueta Trucker Veludo Caramelo', 'jaquetas', 529.9),
    R('carpinteiro-marrom', 'Calça Carpinteiro Marrom', 'baixo', 359.9),
    R('polo-trico', 'Polo Tricô Waffle Creme', 'cima', 279.9, ROUPA, true),
    R('short-moletom', 'Short Moletom Mescla', 'bermudas', 199.9),
    R('coach-preta', 'Jaqueta Coach Nylon Preta', 'jaquetas', 459.9),
    R('jeans-escuro', 'Calça Jeans Baggy Indigo', 'baixo', 369.9, CALCA),
    R('rugby-marinho', 'Camisa Rugby Marinho', 'cima', 299.9),
    R('gorro-vermelho', 'Gorro Canelado Vermelho', 'acessorios', 119.9, UNICO),
    R('cargo-areia', 'Calça Cargo Wide Areia', 'baixo', 329.9),
    R('track-preta', 'Jaqueta Track Preta', 'jaquetas', 399.9),
    R('flanela-verde', 'Camisa Flanela Xadrez Verde', 'cima', 289.9),
    R('bermuda-cargo', 'Bermuda Cargo Oliva', 'bermudas', 239.9, CALCA),
    R('paraquedas-cinza', 'Calça Paraquedas Cinza', 'baixo', 299.9),
    R('bolsa-transversal', 'Bolsa Transversal Nylon', 'acessorios', 229.9, UNICO),
  ];
  PRODUTOS.forEach((p) => { if (p.cat === 'baixo' && p.tam === ROUPA) p.tam = CALCA; });
  ORDEM.forEach((k) => { const t = TENIS[k]; PRODUTOS.push({ id: k, nome: `${t.nome} · ${t.cor}`, cat: 'tenis', preco: t.preco, tam: NUM, tenis: true, a: `assets/parede/${k}.webp`, b: `assets/parede/${k}.webp` }); });
  const CATS = [['todos', 'Todos'], ['tenis', 'Tênis'], ['cima', 'Partes de cima'], ['jaquetas', 'Jaquetas'], ['baixo', 'Partes de baixo'], ['bermudas', 'Bermudas'], ['acessorios', 'Acessórios']];
  const NOMECAT = Object.fromEntries(CATS);
  const grade = document.getElementById('grade');
  const busca = document.getElementById('lojaBusca');
  const ordemSel = document.getElementById('lojaOrdem');
  let cat = 'todos';
  const tira = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  document.getElementById('chips').innerHTML = CATS.map(([k, n]) => `<button class="chip${k === 'todos' ? ' on' : ''}" data-c="${k}">${n}<small>${k === 'todos' ? PRODUTOS.length : PRODUTOS.filter((p) => p.cat === k).length}</small></button>`).join('');

  function lista() {
    const q = tira(busca.value.trim());
    let l = PRODUTOS.filter((p) => (cat === 'todos' || p.cat === cat) && (!q || tira(p.nome + ' ' + NOMECAT[p.cat]).includes(q)));
    if (ordemSel.value === 'menor') l = [...l].sort((a, b) => a.preco - b.preco);
    if (ordemSel.value === 'maior') l = [...l].sort((a, b) => b.preco - a.preco);
    return l;
  }
  function desenhaGrade() {
    const l = lista();
    document.getElementById('lojaConta').textContent = `${l.length} ${l.length === 1 ? 'produto' : 'produtos'}`;
    document.getElementById('lojaVazio').hidden = l.length > 0;
    grade.innerHTML = l.map((p, n) => `
      <article class="card" data-id="${p.id}" style="--n:${Math.min(n, 12)}">
        <div class="card-img${p.tenis ? ' tenis' : ''}" tabindex="0" role="button" aria-label="Ver ${p.nome}">
          ${p.novo ? '<span class="selo-card">Novo</span>' : ''}
          <img class="a" src="${p.a}" alt="${p.nome}" loading="lazy"><img class="b" src="${p.b}" alt="" loading="lazy">
          <div class="rapido"><p>Adicionar rápido</p><div>${p.tam.map((t) => `<button data-t="${t}">${t}</button>`).join('')}</div></div>
        </div>
        <div class="card-info"><h3>${p.nome}</h3><div class="v"><b>${brl(p.preco)}</b><small>10x ${brl(p.preco / 10)}</small></div></div>
      </article>`).join('');
  }
  let tFiltro;
  function filtra() {
    clearTimeout(tFiltro);
    grade.classList.add('saindo');
    tFiltro = setTimeout(() => { desenhaGrade(); grade.classList.remove('saindo'); }, 200);
  }
  document.getElementById('chips').addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b || b.dataset.c === cat) return;
    cat = b.dataset.c;
    document.querySelectorAll('.chip').forEach((x) => x.classList.toggle('on', x === b));
    filtra();
  });
  let tBusca;
  busca.addEventListener('input', () => { clearTimeout(tBusca); tBusca = setTimeout(filtra, 140); });
  ordemSel.addEventListener('change', filtra);

  const avisoCar = document.getElementById('avisoCar');
  let tAviso;
  function avisa(txt) { avisoCar.querySelector('span').textContent = txt; avisoCar.classList.add('vis'); clearTimeout(tAviso); tAviso = setTimeout(() => avisoCar.classList.remove('vis'), 2600); }
  document.getElementById('avisoVer').addEventListener('click', () => { avisoCar.classList.remove('vis'); abre(); });

  grade.addEventListener('click', (e) => {
    const card = e.target.closest('.card'); if (!card) return;
    const p = PRODUTOS.find((x) => x.id === card.dataset.id);
    const tb = e.target.closest('.rapido button');
    if (tb) { adiciona(p.nome, p.a, p.preco, tb.dataset.t, false); avisa(`${p.nome} · ${tb.dataset.t} adicionado`); return; }
    if (e.target.closest('.rapido')) return;
    if (e.target.closest('.card-img')) abreQv(p);
  });
  grade.addEventListener('keydown', (e) => { const c = e.target.closest('.card-img'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abreQv(PRODUTOS.find((x) => x.id === c.closest('.card').dataset.id)); } });

  // espiada rápida
  const qv = document.getElementById('qv'), qvFundo = document.getElementById('qvFundo');
  const qvFoto = document.getElementById('qvFoto'), qvImg = document.getElementById('qvImg');
  let qvP = null, qvTam = null;
  function abreQv(p) {
    qvP = p; qvTam = null;
    qvFoto.classList.toggle('tenis', !!p.tenis);
    qvImg.src = p.a; qvImg.alt = p.nome;
    const fotos = p.tenis ? [p.a] : [p.a, p.b];
    document.getElementById('qvMini').innerHTML = fotos.map((f, i) => `<button class="${i ? '' : 'on'}" data-f="${f}" aria-label="Foto ${i + 1}"><img src="${f}" alt=""></button>`).join('');
    document.getElementById('qvMini').hidden = fotos.length < 2;
    
    document.getElementById('qvNome').textContent = p.nome;
    document.getElementById('qvPreco').textContent = brl(p.preco);
    document.getElementById('qvParc').textContent = parc(p.preco) + ' · 5% off no Pix';
    document.getElementById('qvTam').innerHTML = p.tam.map((t) => `<button>${t}</button>`).join('');
    document.getElementById('qvEscolha').textContent = 'Escolha um';
    document.getElementById('qvAviso').hidden = true;
    if (p.tam.length === 1) { qvTam = p.tam[0]; document.querySelector('#qvTam button').classList.add('on'); document.getElementById('qvEscolha').textContent = p.tam[0]; }
    qvFundo.hidden = false; qv.classList.add('aberto'); qv.setAttribute('aria-hidden', 'false');
    setTimeout(() => document.getElementById('qvFecha').focus({ preventScroll: true }), 50);
  }
  function fechaQv() { if (!qv.classList.contains('aberto')) return; qv.classList.remove('aberto'); qv.setAttribute('aria-hidden', 'true'); qvFundo.hidden = true; qvFoto.classList.remove('zoom'); }
  document.getElementById('qvFecha').addEventListener('click', fechaQv);
  qvFundo.addEventListener('click', fechaQv);
  document.getElementById('qvMini').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    document.querySelectorAll('#qvMini button').forEach((x) => x.classList.toggle('on', x === b));
    qvImg.style.opacity = 0; setTimeout(() => { qvImg.src = b.dataset.f; qvImg.style.opacity = 1; }, 150);
  });
  // zoom que segue o mouse
  qvFoto.addEventListener('mousemove', (e) => {
    const r = qvFoto.getBoundingClientRect();
    qvImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    qvFoto.classList.add('zoom');
  });
  qvFoto.addEventListener('mouseleave', () => qvFoto.classList.remove('zoom'));
  document.getElementById('qvTam').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    document.querySelectorAll('#qvTam button').forEach((x) => x.classList.toggle('on', x === b));
    qvTam = b.textContent; document.getElementById('qvAviso').hidden = true; document.getElementById('qvEscolha').textContent = qvTam;
  });
  document.getElementById('qvComprar').addEventListener('click', () => {
    if (!qvTam) { document.getElementById('qvAviso').hidden = false; return; }
    adiciona(qvP.nome, qvP.a, qvP.preco, qvTam, false);
    fechaQv(); avisa(`${qvP.nome} · ${qvTam} adicionado`);
  });
  desenhaGrade();
  // menu do celular
  const menuCel = document.getElementById('menuCel'), gaveta = document.getElementById('menuGaveta');
  function menu(abrir) {
    menuCel.setAttribute('aria-expanded', abrir); menuCel.classList.toggle('on', abrir);
    if (abrir) { gaveta.hidden = false; requestAnimationFrame(() => gaveta.classList.add('aberta')); }
    else { gaveta.classList.remove('aberta'); setTimeout(() => { if (!gaveta.classList.contains('aberta')) gaveta.hidden = true; }, 350); }
  }
  menuCel.addEventListener('click', () => menu(!menuCel.classList.contains('on')));
  gaveta.addEventListener('click', (e) => { if (e.target.closest('a')) menu(false); });
  // lupa do topo leva para a busca da loja
  document.getElementById('abreBusca').addEventListener('click', () => {
    document.getElementById('loja').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => busca.focus({ preventScroll: true }), 650);
  });

  addEventListener('keydown', (e) => { if (e.key === 'Escape') { fecha(); fechaPainel(); fechaLook(); fechaQv(); menu(false); } });
})();
