/* Nuvem — gelato & shakes. Vanilla JS. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = n => /^(data:|blob:|assets\/)/.test(n) ? n : `assets/img/${n}.webp`;
const brl = v => 'R$ ' + v.toFixed(2).replace('.', ',');
const WHATS = '5519900000000'; // troque pelo número da loja
const FRETE = 5, FRETE_GRATIS = 50;
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const desk = () => matchMedia('(min-width: 900px)').matches;

/* ---------- dados ---------- */
const SHAKES = [
  { id: 'morango', t1: 'Morango', t2: 'Silvestre', sobre: 'Milkshake de fruta', slogan: 'Doce como domingo.', desc: 'Morango de verdade batido com gelato de baunilha, chantilly e calda.',
    tags: ['Morango fresco', 'Baunilha', 'Chantilly'], p: [18.9, 24.9], extras: [['Chantilly extra', 2], ['Calda de morango', 2], ['Morango picado', 3]],
    cor: { bg: '#f0386b', luz: 'rgba(255,200,220,.8)', tx: '#ffffff', ac: '#ffd9e5', pf: 'rgba(255,255,255,.14)' },
    pecas: ['i-morango2', 'i-morango5', 'i-morango1', 'i-morango4', 'i-morango3', 'i-morango2', 'i-morango1', 'i-morango4'] },
  { id: 'pistache', t1: 'Pistache', t2: 'Verde', sobre: 'Milkshake torrado na casa', slogan: 'Verde que dá vontade.', desc: 'Pistache torrado, gelato cremoso e farofa crocante por cima.',
    tags: ['Pistache', 'Gelato', 'Farofa'], p: [21.9, 27.9], extras: [['Farofa de pistache', 3], ['Calda de pistache', 3], ['Chantilly extra', 2]],
    cor: { bg: '#4f9a1f', luz: 'rgba(225,255,150,.6)', tx: '#ffffff', ac: '#e6ffb0', pf: 'rgba(255,255,255,.13)' },
    pecas: ['i-pistache5', 'i-pistache1', 'i-pistache2', 'i-pistache3', 'i-pistache4', 'i-pistache1', 'i-pistache2', 'i-pistache3'] },
  { id: 'chocolate', t1: 'Chocolate', t2: 'Brownie', sobre: 'Milkshake cacau 70%', slogan: 'Intenso do começo ao fim.', desc: 'Chocolate 70%, pedaços de brownie da casa e calda quente escorrendo.',
    tags: ['Cacau 70%', 'Brownie', 'Calda quente'], p: [19.9, 25.9], extras: [['Brownie extra', 4], ['Calda quente', 2], ['Chantilly extra', 2]],
    cor: { bg: '#6a2a11', luz: 'rgba(255,140,70,.55)', tx: '#fff4ea', ac: '#ffbf85', pf: 'rgba(255,200,160,.12)' },
    pecas: ['i-choc3', 'i-choc2', 'i-choc1', 'i-choc4', 'i-choc5', 'i-choc4', 'i-choc1', 'i-choc5'] },
  { id: 'caramelo', t1: 'Doce de', t2: 'Leite', sobre: 'Milkshake caramelo salgado', slogan: 'Cremoso e viciante.', desc: 'Doce de leite de panela, caramelo salgado e avelã tostada.',
    tags: ['Doce de leite', 'Caramelo', 'Avelã'], p: [19.9, 25.9], extras: [['Caramelo salgado', 2], ['Avelã tostada', 3], ['Chantilly extra', 2]],
    cor: { bg: '#f7931a', luz: 'rgba(255,240,170,.8)', tx: '#2e1500', ac: '#ffffff', pf: 'rgba(255,255,255,.2)' },
    pecas: ['i-caramelo3', 'i-caramelo5', 'i-caramelo1', 'i-caramelo4', 'i-caramelo2', 'i-caramelo1', 'i-caramelo2', 'i-caramelo4'] },
  { id: 'frutas', t1: 'Frutas', t2: 'Vermelhas', sobre: 'Milkshake com iogurte', slogan: 'Azedinho na medida.', desc: 'Mirtilo, framboesa e amora batidos com iogurte natural e gelato.',
    tags: ['Mirtilo', 'Framboesa', 'Iogurte'], p: [21.9, 27.9], extras: [['Mix de frutas', 3], ['Granola', 2], ['Chantilly extra', 2]],
    cor: { bg: '#6a37d8', luz: 'rgba(205,175,255,.7)', tx: '#ffffff', ac: '#e4d6ff', pf: 'rgba(255,255,255,.13)' },
    pecas: ['i-frutas3', 'i-frutas5', 'i-frutas1', 'i-frutas2', 'i-frutas4', 'i-frutas2', 'i-frutas1', 'i-frutas3'] },
];
const GELATOS = [
  { id: 'cereja', t1: 'Cereja &', t2: 'Morango', palavra: 'Cereja', desc: 'Cereja inteira e morango silvestre, com cor de fruta madura e final azedinho.', preco: 14.9,
    cor: { bg: '#8c0e46', glow: 'rgba(255,70,130,.62)', pf: 'rgba(255,150,185,.16)', ac: '#ff8ab0', cc: '#ff3d7f' }, pecas: ['t-cereja', 'i-morango5', 't-cereja', 'i-morango2', 'i-morango4', 't-cereja', 'i-morango1', 't-cereja'] },
  { id: 'pistache', t1: 'Pistache', t2: 'Siciliano', palavra: 'Pistache', desc: 'Pistache moído na casa, cremoso e salgadinho na medida certa.', preco: 16.9,
    cor: { bg: '#17601f', glow: 'rgba(160,255,70,.5)', pf: 'rgba(180,250,120,.14)', ac: '#bdf271', cc: '#8fe03a' }, pecas: ['i-pistache5', 'i-pistache2', 'i-pistache1', 'i-pistache3', 'i-pistache4', 'i-pistache1', 'i-pistache2', 'i-pistache3'] },
  { id: 'chocolate', t1: 'Cacau', t2: 'Setenta', palavra: 'Cacau', desc: 'Chocolate 70%, textura densa e raspas de chocolate amargo.', preco: 14.9,
    cor: { bg: '#4a1d0b', glow: 'rgba(255,140,60,.55)', pf: 'rgba(255,180,120,.14)', ac: '#ffb37c', cc: '#e07a35' }, pecas: ['i-choc3', 'i-choc1', 'i-choc2', 'i-choc4', 'i-choc5', 'i-choc1', 'i-choc3', 'i-choc4'] },
  { id: 'doce', t1: 'Doce de', t2: 'Leite', palavra: 'Caramelo', desc: 'Doce de leite de panela com uma fita de caramelo por dentro.', preco: 14.9,
    cor: { bg: '#5a2a03', glow: 'rgba(255,175,50,.6)', pf: 'rgba(255,205,120,.15)', ac: '#ffc561', cc: '#ffa020' }, pecas: ['i-caramelo3', 'i-caramelo1', 'i-caramelo2', 'i-caramelo5', 'i-caramelo4', 'i-caramelo1', 'i-caramelo2', 'i-caramelo4'] },
  { id: 'limao', t1: 'Limão', t2: 'Siciliano', palavra: 'Limão', desc: 'Azedinho e refrescante, com raspas da casca do limão siciliano.', preco: 13.9,
    cor: { bg: '#4a4504', glow: 'rgba(255,240,60,.55)', pf: 'rgba(255,245,130,.15)', ac: '#fff16e', cc: '#ffe03a' }, pecas: ['i-frutas4', 't-wafer', 'i-frutas5', 'i-frutas4', 't-wafer', 'i-frutas5', 'i-frutas4', 'i-frutas5'] },
  { id: 'mirtilo', t1: 'Mirtilo &', t2: 'Amora', palavra: 'Mirtilo', desc: 'Mirtilo e amora inteiros, com um fundo leve de iogurte.', preco: 15.9,
    cor: { bg: '#3a1c96', glow: 'rgba(160,110,255,.65)', pf: 'rgba(185,160,255,.16)', ac: '#c2abff', cc: '#8b5cff' }, pecas: ['i-frutas1', 'i-frutas3', 'i-frutas2', 'i-frutas1', 'i-frutas3', 'i-frutas2', 'i-frutas1', 'i-frutas3'] },
];
// peças espalhadas em profundidade: longe (desfocada), meio (nítida) e perto (grande e desfocada nas bordas)
const SLOTS_D = [
  { x: 37, y: 18, s: '6vmin', b: 2.5, o: .85, z: 1, k: 6, r: -20 }, { x: 63, y: 13, s: '5vmin', b: 3, o: .8, z: 1, k: 6, r: 25 },
  { x: 37, y: 52, s: '10vmin', z: 5, k: 14, r: 12 }, { x: 64, y: 42, s: '9vmin', z: 5, k: 14, r: -15 },
  { x: 41, y: 83, s: '8vmin', z: 5, k: 18, r: 28 }, { x: 61, y: 79, s: '11vmin', b: .5, z: 5, k: 18, r: -10 },
  { x: 3, y: 88, s: '25vmin', b: 7, o: .95, z: 6, k: 34, r: 18 }, { x: 96, y: 9, s: '19vmin', b: 6, o: .9, z: 6, k: 34, r: -22 },
  { x: 30, y: 30, s: '5vmin', b: 1.5, o: .9, z: 1, k: 8, r: 40 }, { x: 70, y: 66, s: '7vmin', z: 5, k: 16, r: -30 },
  { x: 97, y: 86, s: '23vmin', b: 6, o: .92, z: 6, k: 34, r: 12 }, { x: 56, y: 6, s: '4vmin', b: 2, o: .8, z: 1, k: 6, r: -12 },
];
const SLOTS_M = [
  { x: 15, y: 12, s: '11vw', b: 2, o: .85, z: 1, k: 0, r: -20 }, { x: 86, y: 10, s: '9vw', b: 2.5, o: .8, z: 1, k: 0, r: 25 },
  { x: 11, y: 30, s: '16vw', z: 5, k: 0, r: 12 }, { x: 89, y: 28, s: '15vw', z: 5, k: 0, r: -15 },
  { x: 22, y: 45, s: '12vw', z: 5, k: 0, r: 28 }, { x: 80, y: 46, s: '14vw', z: 5, k: 0, r: -10 },
  { x: -3, y: 62, s: '30vw', b: 6, o: .75, z: 2, k: 0, r: 18 }, { x: 103, y: 5, s: '26vw', b: 5, o: .75, z: 2, k: 0, r: -22 },
  { x: 52, y: 3, s: '8vw', b: 3, o: .8, z: 1, k: 0, r: 10 }, { x: 99, y: 52, s: '22vw', b: 5, o: .7, z: 2, k: 0, r: -8 },
];

/* ---------- aviso + voo ---------- */
let tAviso;
const aviso = t => { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('on'), 1900); };
function voa(origem, destino, src) {
  if (reduz || !origem || !destino) return;
  const a = origem.getBoundingClientRect(), b = destino.getBoundingClientRect();
  const im = new Image(); im.src = src; im.className = 'voador';
  const w = Math.min(Math.max(a.width, 60), 200), h = Math.min(Math.max(a.height, 60), 240);
  Object.assign(im.style, { left: a.left + a.width / 2 - w / 2 + 'px', top: a.top + a.height / 2 - h / 2 + 'px', width: w + 'px', height: h + 'px' });
  document.body.appendChild(im);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  im.animate([
    { transform: 'translate(0,0) scale(1)', opacity: 1 },
    { transform: `translate(${dx * .3}px,${Math.min(-80, dy * .3 - 100)}px) scale(1.1) rotate(-10deg)`, opacity: 1, offset: .35 },
    { transform: `translate(${dx}px,${dy}px) scale(.12) rotate(10deg)`, opacity: .8 },
  ], { duration: 800, easing: 'cubic-bezier(.45,0,.25,1)' }).onfinish = () => im.remove();
}

/* ---------- sacola ---------- */
let sacola = [];
try { sacola = JSON.parse(localStorage.getItem('nuvem-sacola') || '[]'); } catch { sacola = []; }
const salva = () => { try { localStorage.setItem('nuvem-sacola', JSON.stringify(sacola)); } catch {} };
function addSacola(l, origem, qtd = 1) {
  const chave = JSON.stringify([l.id, l.det || '']);
  const ja = sacola.find(x => x.chave === chave);
  if (ja) ja.qtd += qtd; else sacola.push({ ...l, qtd, chave });
  salva(); pinta();
  const b = $('#abreSacola'); b.classList.remove('pulo'); void b.offsetWidth; b.classList.add('pulo');
  if (origem) voa(origem, b, IMG(l.img));
  aviso(`${l.nome} na sacola`);
}
function pinta() {
  const n = sacola.reduce((s, l) => s + l.qtd, 0);
  const c = $('#contaSacola'); c.textContent = n; c.classList.toggle('tem', n > 0);
  $('#gvLista').innerHTML = sacola.length ? sacola.map((l, i) => `
    <div class="gv-item"><img src="${IMG(l.img)}" alt=""><div><b>${l.nome}</b>${l.det ? `<small>${l.det}</small>` : ''}<span class="p">${brl(l.preco * l.qtd)}</span></div>
    <div class="gv-q"><button data-i="${i}" data-d="-1" aria-label="Menos">−</button><span>${l.qtd}</span><button data-i="${i}" data-d="1" aria-label="Mais">+</button></div></div>`).join('')
    : '<p class="gv-vazia">Sua sacola está vazia.<br>Bora de shake?</p>';
  const sub = sacola.reduce((s, l) => s + l.preco * l.qtd, 0);
  const ret = $('#gvForm').modo.value === 'retirada';
  const fr = ret || !sub || sub >= FRETE_GRATIS ? 0 : FRETE;
  $('#gvSub').textContent = brl(sub); $('#gvFrete').textContent = ret ? 'Retirada' : (fr ? brl(fr) : 'Grátis'); $('#gvTot').textContent = brl(sub + fr);
  $('#gvEnviar').disabled = !sub;
}
$('#gvLista').addEventListener('click', e => {
  const b = e.target.closest('button[data-i]'); if (!b) return;
  const l = sacola[+b.dataset.i]; l.qtd += +b.dataset.d; if (l.qtd <= 0) sacola.splice(+b.dataset.i, 1);
  salva(); pinta();
});
const gaveta = $('#gaveta'), veu = $('#veu'), painel = $('#shPainel');
const abre = () => { fechaPainel(); gaveta.classList.add('aberta'); gaveta.setAttribute('aria-hidden', 'false'); veu.hidden = false; document.body.classList.add('travado'); };
const fecha = () => { gaveta.classList.remove('aberta'); gaveta.setAttribute('aria-hidden', 'true'); veu.hidden = true; document.body.classList.remove('travado'); };
function abrePainel() { painel.classList.add('aberto'); painel.setAttribute('aria-hidden', 'false'); if (!desk()) { veu.hidden = false; document.body.classList.add('travado'); } }
function fechaPainel() { if (!painel.classList.contains('aberto')) return; painel.classList.remove('aberto'); painel.setAttribute('aria-hidden', 'true'); if (!gaveta.classList.contains('aberta')) { veu.hidden = true; document.body.classList.remove('travado'); } }
$('#abreSacola').addEventListener('click', abre); $('#fechaSacola').addEventListener('click', fecha);
veu.addEventListener('click', () => { fecha(); fechaPainel(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { fecha(); fechaPainel(); fechaMenu(); } });
$('#gvForm').addEventListener('change', () => { $('#gvEnd').hidden = $('#gvForm').modo.value === 'retirada'; pinta(); });
$('#gvForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, ret = f.modo.value === 'retirada';
  if (!ret && !f.end.value.trim()) { f.end.focus(); aviso('Informe o endereço'); return; }
  const sub = sacola.reduce((s, l) => s + l.preco * l.qtd, 0), fr = ret || sub >= FRETE_GRATIS ? 0 : FRETE;
  const msg = ['*Pedido Nuvem*', '', ...sacola.map(l => `• ${l.qtd}x ${l.nome}${l.det ? ` (${l.det})` : ''} — ${brl(l.preco * l.qtd)}`), '',
    `Subtotal: ${brl(sub)}`, `Entrega: ${ret ? 'retirada na loja' : (fr ? brl(fr) : 'grátis')}`, `*Total: ${brl(sub + fr)}*`, '',
    `Nome: ${f.nome.value.trim()}`, ret ? 'Vou retirar na loja' : `Endereço: ${f.end.value.trim()}`, `Pagamento: ${f.pag.value}`].join('\n');
  window.open(`https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});
const wa = t => `https://wa.me/${WHATS}?text=${encodeURIComponent(t)}`;
$('#waLoja').href = $('#waRod').href = $('#waApp').href = wa('Oi! Vim pelo site da Nuvem.');

/* ---------- menu / nav ---------- */
const menu = $('#menuCel'), bMenu = $('#abreMenu');
function fechaMenu() { menu.hidden = true; bMenu.setAttribute('aria-expanded', 'false'); }
bMenu.addEventListener('click', () => { const ab = menu.hidden; menu.hidden = !ab; bMenu.setAttribute('aria-expanded', ab); });
menu.addEventListener('click', e => { if (e.target.closest('a')) fechaMenu(); });
const nav = $('#nav'), claras = [$('#inicio'), $('#monte'), $('#loja')];
function navCor() {
  const y = 40;
  nav.classList.toggle('claro', claras.some(el => { const r = el.getBoundingClientRect(); return r.top < y && r.bottom > y; }));
}
addEventListener('scroll', navCor, { passive: true });

/* ---------- slider genérico (shakes e gelatos) ---------- */
function slider({ el, palco, camada, itens, imgDe, aplica, botoes, auto, largura, palavra, textoPalavra }) {
  let atual = -1, t = 0;
  function vai(i) {
    i = (i + itens.length) % itens.length; if (i === atual) return;
    const it = itens[i], primeira = atual < 0; atual = i;
    $$('.produto', palco).concat($$('.pc', camada)).forEach(n => { n.classList.add('sai'); setTimeout(() => n.remove(), 520); });
    const entra = () => {
      const p = document.createElement('div'); p.className = 'produto entra';
      p.innerHTML = `<img src="${IMG(imgDe(it))}" alt="${it.t1} ${it.t2}" ${primeira ? 'fetchpriority="high"' : ''}>`;
      palco.appendChild(p);
      const slots = desk() ? SLOTS_D : SLOTS_M;
      slots.forEach((s, k) => {
        const src = it.pecas[k % it.pecas.length], d = document.createElement('div');
        d.className = 'pc entra';
        d.style.cssText = `--x:${s.x}%;--y:${s.y}%;--s:${s.s};--r:${s.r}deg;--z:${s.z};--b:${s.b || 0}px;--o:${s.o || 1};--k:${s.k};--e:${.1 + k * .05}s;--t:${5 + (k % 3)}s;--d:${-k * .8}s`;
        d.innerHTML = `<img src="${IMG(src)}" alt="" decoding="async">`;
        camada.appendChild(d);
      });
    };
    primeira ? entra() : setTimeout(entra, 260);
    const txt = textoPalavra(it);
    palavra.textContent = txt; palavra.style.fontSize = largura(txt.length);
    palavra.classList.remove('entra'); void palavra.offsetWidth; palavra.classList.add('entra');
    aplica(it, i);
    botoes.forEach((b, k) => b.setAttribute('aria-selected', k === i ? 'true' : 'false'));
    new Image().src = IMG(imgDe(itens[(i + 1) % itens.length]));
    if (auto) { clearTimeout(t); t = setTimeout(() => vai(atual + 1), auto); }
  }
  botoes.forEach((b, k) => b.addEventListener('click', () => vai(k)));
  let x0 = null, y0 = 0;
  el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3 && !e.target.closest('button,.ge-cards')) vai(atual + (dx < 0 ? 1 : -1));
    x0 = null;
  }, { passive: true });
  // parallax com o mouse (desktop)
  let raf = 0;
  el.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || raf) return;
    raf = requestAnimationFrame(() => { raf = 0; const r = el.getBoundingClientRect();
      camada.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      camada.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
  });
  return { vai, get atual() { return atual; }, pausa() { clearTimeout(t); }, retoma() { if (auto) { clearTimeout(t); t = setTimeout(() => vai(atual + 1), auto); } } };
}
function rolaDock(box, i) { const c = box.children[i]; if (c && box.scrollWidth > box.clientWidth) box.scrollTo({ left: c.offsetLeft - box.clientWidth / 2 + c.clientWidth / 2, behavior: 'smooth' }); }
const reentra = el => { el.classList.remove('entra-txt'); void el.offsetWidth; el.classList.add('entra-txt'); };
const tamPalavra = (n, fator) => `min(${(desk() ? 100 : 120) / (n * fator)}vw, ${desk() ? 520 : 400}px)`;

/* ---------- 01 · milkshakes ---------- */
const shEl = $('#shakes');
const card = (id, img, cc, nome) => `<button class="ds" role="tab" aria-label="${nome}" aria-selected="false" style="--cc:${cc}"><img src="${IMG(img)}" alt="" loading="lazy"></button>`;
$('#dsShakes').innerHTML = SHAKES.map(s => card(s.id, 'shake-' + s.id, s.cor.luz, s.t1 + ' ' + s.t2)).join('');
$('#dsGelatos').innerHTML = GELATOS.map(g => card(g.id, 'g-' + g.id, g.cor.cc, g.t1 + ' ' + g.t2)).join('');
const pn = { tam: 0, qtd: 1, extras: new Set() };
let idxShake = 0, shPronto = false;
function totalShake() { const s = SHAKES[idxShake]; return (s.p[pn.tam] + [...pn.extras].reduce((a, i) => a + s.extras[i][1], 0)) * pn.qtd; }
function pintaPainel() {
  const s = SHAKES[idxShake];
  $('#pnExtras').innerHTML = s.extras.map(([n, p], i) => `<label><input type="checkbox" value="${i}" ${pn.extras.has(i) ? 'checked' : ''}><span>${n}</span><em>+${brl(p)}</em></label>`).join('');
  atualizaPainel();
}
function atualizaPainel() {
  $('#pnQtd').textContent = pn.qtd; $('#pnTotal').textContent = '· ' + brl(totalShake());
  $$('.seg-p button').forEach(b => b.setAttribute('aria-checked', +b.dataset.tam === pn.tam ? 'true' : 'false'));
}
const sh = slider({
  el: shEl, palco: $('#shPalco'), camada: $('#shPecas'), palavra: $('#shPalavra'), itens: SHAKES,
  imgDe: s => 'shake-' + s.id, botoes: $$('#dsShakes .ds'), auto: 7000,
  textoPalavra: s => s.t1.replace(' de', ''), largura: n => tamPalavra(n, .52),
  aplica(s, i) {
    idxShake = i;
    const st = shEl.style; Object.entries({ bg: s.cor.bg, luz: s.cor.luz, tx: s.cor.tx, ac: s.cor.ac, pf: s.cor.pf }).forEach(([k, v]) => st.setProperty('--' + k, v));
    painel.style.setProperty('--bg', s.cor.bg); painel.style.setProperty('--tx', s.cor.tx);
    $('#corTema').setAttribute('content', s.cor.bg);
    $('#shNum').textContent = String(i + 1).padStart(2, '0');
    $('#shSobre').textContent = s.sobre; $('#shT1').textContent = s.t1; $('#shT2').textContent = s.t2;
    $('#shDesc').textContent = s.desc; $('#shPreco').textContent = brl(s.p[0]);
    $('#pnImg').src = IMG('shake-' + s.id); $('#pnNome').textContent = s.t1 + ' ' + s.t2;
    rolaDock($('#dsShakes'), i);
    $$('.sh-info > *').forEach((n, k) => { n.style.animationDelay = k * 50 + 'ms'; reentra(n); });
    pn.extras.clear(); pn.qtd = 1;
    if (shPronto) pintaPainel();
  },
});
sh.vai(0); shPronto = true; pintaPainel();
$$('.dock-seta').forEach(b => b.addEventListener('click', () => { const sl = modo === 'gelatos' ? ge : sh; if (sl) sl.vai(sl.atual + +b.dataset.dir); }));
$$('.seg-p button').forEach(b => b.addEventListener('click', () => { pn.tam = +b.dataset.tam; atualizaPainel(); }));
$('#pnExtras').addEventListener('change', e => { const i = +e.target.value; e.target.checked ? pn.extras.add(i) : pn.extras.delete(i); atualizaPainel(); });
$$('#shPainel .qtd button').forEach(b => b.addEventListener('click', () => { pn.qtd = Math.max(1, pn.qtd + +b.dataset.q); atualizaPainel(); }));
painel.addEventListener('pointerenter', () => sh.pausa()); painel.addEventListener('focusin', () => sh.pausa());
$('#pnAbre').addEventListener('click', () => { sh.pausa(); abrePainel(); });
$('#pnFecha').addEventListener('click', fechaPainel);
$('#pnAdd').addEventListener('click', () => {
  const s = SHAKES[idxShake], ex = [...pn.extras].map(i => s.extras[i][0]);
  const unit = totalShake() / pn.qtd;
  addSacola({ id: 'shake-' + s.id + pn.tam + ex.join(), nome: `Shake ${s.t1} ${s.t2}`, img: 'shake-' + s.id, preco: unit, det: [pn.tam ? '500 ml' : '300 ml', ...ex].join(' · ') }, $('#shPalco .produto:not(.sai) img'), pn.qtd);
  fechaPainel(); pn.extras.clear(); pn.qtd = 1; pintaPainel();
});

/* ---------- 02 · gelatos ---------- */
const geEl = $('#gelatos');
let ge = null;
function iniciaGelatos() {
  if (ge) return;
  ge = slider({
    el: geEl, palco: $('#gePalco'), camada: $('#gePecas'), palavra: $('#gePalavra'), itens: GELATOS,
    imgDe: g => 'g-' + g.id, botoes: $$('#dsGelatos .ds'),
    textoPalavra: g => g.palavra, largura: n => tamPalavra(n, .5),
    aplica(g, i) {
      const st = geEl.style; st.setProperty('--gbg', g.cor.bg); st.setProperty('--gglow', g.cor.glow); st.setProperty('--gpf', g.cor.pf); st.setProperty('--gac', g.cor.ac);
      $('#geT1').textContent = g.t1; $('#geT2').textContent = g.t2; $('#geDesc').textContent = g.desc; $('#gePreco').textContent = brl(g.preco);
      $$('.ge-info > *').forEach((n, k) => { n.style.animationDelay = k * 50 + 'ms'; reentra(n); });
      rolaDock($('#dsGelatos'), i);
    },
  });
  ge.vai(0);
}
$('#geAdd').addEventListener('click', () => {
  if (!ge) return; const g = GELATOS[ge.atual];
  addSacola({ id: 'gelato-' + g.id, nome: `Casquinha ${g.t1.replace(' &', '')} ${g.t2}`, img: 'g-' + g.id, preco: g.preco }, $('#gePalco .produto:not(.sai) img'));
});

/* ---------- troca milkshakes / casquinhas na mesma seção ---------- */
const cardapio = $('#cardapio');
let modo = 'shakes';
function trocaModo(m, botao) {
  if (m === modo) return;
  const velho = $(`.modo[data-modo="${modo}"]`), novo = $(`.modo[data-modo="${m}"]`);
  // a revelação nasce do card que foi tocado
  const b = botao || $(`.dm[data-modo="${m}"]`), r = b.getBoundingClientRect(), rc = cardapio.getBoundingClientRect();
  novo.style.setProperty('--rx', (r.left + r.width / 2 - rc.left) + 'px'); novo.style.setProperty('--ry', (r.top + r.height / 2 - rc.top) + 'px');
  velho.classList.remove('ativo', 'revela'); velho.classList.add('saindo');
  novo.classList.add('ativo'); if (!reduz) { novo.classList.remove('revela'); void novo.offsetWidth; novo.classList.add('revela'); }
  setTimeout(() => velho.classList.remove('saindo'), 1000);
  modo = m; cardapio.classList.toggle('modo-gelatos', m === 'gelatos'); cardapio.classList.toggle('modo-shakes', m === 'shakes');
  $$('.dm').forEach(x => x.setAttribute('aria-selected', x.dataset.modo === m ? 'true' : 'false'));
  $$('.ds-grupo').forEach(g => g.classList.toggle('ativo', g.dataset.modo === m));
  fechaPainel();
  if (m === 'gelatos') { iniciaGelatos(); sh.pausa(); } else sh.retoma();
}
$$('.dm').forEach(b => b.addEventListener('click', () => trocaModo(b.dataset.modo, b)));
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-modo]'); if (!a) return;
  trocaModo(a.dataset.modo);
  if (a.dataset.sabor && ge) setTimeout(() => ge.vai(+a.dataset.sabor), 300);
  else if (a.dataset.sabor) setTimeout(() => ge && ge.vai(+a.dataset.sabor), 600);
});

/* ---------- 01 · peças espalhadas na abertura ---------- */
const PECAS_INICIO = desk() ? [
  ['i-morango1', 54, 22, '7vmin', 2, .9, -18], ['i-pistache2', 96, 46, '8vmin', 0, 1, 20], ['t-cereja', 49, 70, '6vmin', 0, 1, -10],
  ['i-choc1', 93, 84, '9vmin', 1, 1, 14], ['i-morango4', 3, 92, '18vmin', 6, .85, 24], ['i-frutas2', 62, 6, '5vmin', 3, .8, 30],
] : [
  ['i-morango1', 88, 7, '13vw', 2, .9, -18], ['i-pistache2', 94, 66, '15vw', 0, 1, 20], ['t-cereja', 4, 60, '12vw', 0, 1, -10],
  ['i-choc1', 8, 88, '14vw', 2, .9, 14],
];
$('#inPecas').innerHTML = PECAS_INICIO.map(([src, x, y, sz, b, o, r], k) => `<div class="pc entra" style="--x:${x}%;--y:${y}%;--s:${sz};--b:${b}px;--o:${o};--r:${r}deg;--z:3;--k:${10 + k * 4};--e:${.4 + k * .08}s;--t:${5 + k % 3}s;--d:${-k}s"><img src="${IMG(src)}" alt="" decoding="async"></div>`).join('');
const inEl = $('#inicio'); let rafI = 0;
inEl.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || rafI) return;
  rafI = requestAnimationFrame(() => { rafI = 0; const r = inEl.getBoundingClientRect(), c = $('#inPecas');
    c.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); c.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
});
const trI = $('#inicio .faixa-trilho'); trI.appendChild(trI.firstElementChild.cloneNode(true)); trI.lastElementChild.setAttribute('aria-hidden', 'true');

/* ---------- 03 · monte o seu ---------- */
/* Sistema em camadas gerado no Kling: recipiente + massa (máscara, sombra e brilho) + calda branca tingível + coberturas.
   A textura de cada sabor é aplicada por cima da mesma geometria, então qualquer combinação funciona. */
const N = window.NUVEM, BASES = N.BASES, TIPOS = N.TIPOS;
const BOLA = N.BOLA;
const monteEl = $('#monte');
const M = n => `assets/m/${n}.webp`;
const MOD = {
  casq1: { w: 354, h: 720, tops: true }, casq2: { w: 354, h: 720, tops: true, divisa: .4042 },
  pote: { w: 456, h: 720, tops: true, borda: .4014 }, copo: { w: 426, h: 820, vidro: true, topo: .261, fundo: .9878 },
};
const MOLHOS = {
  chocolate: { cor: '#5a2a12', nome: 'Chocolate' }, leite: { cor: '#f4e8cc', nome: 'Leite condensado' },
  morango: { cor: '#e0284f', nome: 'Morango' }, caramelo: { cor: '#d48a2c', nome: 'Caramelo' },
};
const CALDAS = [
  { id: 'leite', nome: 'Leite condensado', curto: 'Leite cond.', preco: 2 }, { id: 'chocolate', nome: 'Calda de chocolate', curto: 'Chocolate', preco: 2 },
  { id: 'morango', nome: 'Calda de morango', curto: 'Morango', preco: 2 }, { id: 'caramelo', nome: 'Caramelo', curto: 'Caramelo', preco: 2 },
];
const COBS = [
  { id: 'morango', nome: 'Morango picado', curto: 'Morango', preco: 3, ic: 'i-morango4' },
  { id: 'choco', nome: 'Pedaços de chocolate', curto: 'Chocolate', preco: 3, ic: 'i-choc2' },
  { id: 'granulado', nome: 'Granulado', curto: 'Granulado', preco: 2, ic: 't-granulado' },
];
const ini = N.carrega();
const mo = { base: N.baseDe(ini.base), batido: false, ocupado: false, bolas: [], calda: CALDAS.some(c => c.id === ini.calda) ? ini.calda : '', cobs: new Set(ini.cobs.filter(id => COBS.some(c => c.id === id))) };
mo.bolas = ini.bolas.map(N.porId).slice(0, mo.base.max);
const pilha = $('#moPilha'), palcoMo = $('#moPalco'), palavraMo = $('#moPalavra'), cardMo = $('#moCard');
const destaques = N.SABORES.filter(s => s.destaque);
$('#moSabores').innerHTML = destaques.map((s, i) => N.cartao(s, i)).join('');
$('#moMaisN').textContent = '+' + (N.SABORES.length - destaques.length);
$('#moPrecoBola').textContent = brl(BOLA);
const selEl = $('#moSel'), selTipos = $('#selTipos'), selTam = $('#selTam');
selTipos.innerHTML = TIPOS.map(t => `<button class="st" data-tipo="${t.tipo}" aria-pressed="false"><span class="st-img"><img src="${IMG(t.img)}" alt="" loading="lazy"></span><b>${t.nome}</b><small></small></button>`).join('');
const gota = m => `<svg class="ic-gota" viewBox="0 0 24 24"><path d="M12 2.5C8 8 5.5 11.5 5.5 15a6.5 6.5 0 0 0 13 0c0-3.5-2.5-7-6.5-12.5z" fill="${MOLHOS[m].cor}"/><path d="M9 14a3 3 0 0 0 2 3" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`;
$('#opCalda').innerHTML = CALDAS.map(c => `<button class="mc-chip" data-id="${c.id}" aria-pressed="false" title="${c.nome}">${gota(c.id)}${c.curto}<small>+${c.preco}</small></button>`).join('');
$('#opCob').innerHTML = COBS.map(c => `<button class="mc-chip" data-id="${c.id}" aria-pressed="false" title="${c.nome}"><img src="${IMG(c.ic)}" alt="" loading="lazy">${c.curto}<small>+${c.preco}</small></button>`).join('');
function palavra(t) { palavraMo.textContent = t; palavraMo.classList.remove('troca'); void palavraMo.offsetWidth; palavraMo.classList.add('troca'); }
const novaImg = (cls, src, alt = '') => { const n = document.createElement('img'); n.className = cls; n.src = src; n.alt = alt; return n; };
const alea = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const TAMPA = `<svg class="tampa-svg" viewBox="0 0 100 46" aria-hidden="true"><defs><linearGradient id="gtp" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset=".7" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient></defs>
  <path d="M6,37 C6,12 26,4 50,4 C74,4 94,12 94,37 Z" fill="url(#gtp)" stroke="#fff" stroke-opacity=".9" stroke-width="1"/>
  <path d="M18,24 C22,14 32,9 44,8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-opacity=".8"/>
  <rect x="1" y="35" width="98" height="8" rx="4" fill="#fff" fill-opacity=".45" stroke="#fff" stroke-opacity=".95" stroke-width="1"/></svg>`;

/* ---- qual camada usar para a base e a quantidade atual ---- */
function modeloAtual() {
  const t = mo.base.tipo, n = mo.bolas.length;
  if (t === 'casq') return n === 0 ? 'vazio' : n === 1 ? 'casq1' : 'casq2';
  return t === 'shake' ? 'copo' : 'pote';
}
function alturaProd() {
  const H = palcoMo.clientHeight, b = mo.base;
  if (b.tipo === 'casq') return H * .9;
  if (b.tipo === 'pote') return H * ({ 'pote-500': .76, 'pote-1l': .86, 'pote-15l': .95 }[b.id]);
  return H * ({ 'shake-300': .5, 'shake-500': .58, 'shake-800': .66 }[b.id]) / (MOD.copo.fundo - MOD.copo.topo);
}
// faixas de sabor: cada sabor ocupa um pedaço da massa, com borda suave
function faixas(chave) {
  const dist = []; mo.bolas.forEach(s => { if (!dist.find(x => x.id === s.id)) dist.push(s); });
  const sabs = dist.slice(0, chave === 'pote' ? 5 : 3), m = MOD[chave];
  return sabs.map((s, i) => {
    let mask = 'linear-gradient(#000,#000)';
    if (i > 0) {
      if (chave === 'casq2') { const d = m.divisa * 100; mask = `linear-gradient(to bottom,#000 ${d - 3}%,transparent ${d + 4}%)`; }
      else if (chave === 'copo') { const t = m.topo * 100, f = m.fundo * 100, a = f - (f - t) * (i / sabs.length), bb = f - (f - t) * ((i + 1) / sabs.length); mask = `linear-gradient(to bottom,transparent ${bb - (i === sabs.length - 1 ? 30 : 4)}%,#000 ${bb + 3}%,#000 ${a - 3}%,transparent ${a + 4}%)`; }
      else { const a = (i / sabs.length) * 100, bb = ((i + 1) / sabs.length) * 100; mask = `linear-gradient(to right,transparent ${a - 6}%,#000 ${a + 6}%,#000 ${bb - 6}%,transparent ${bb + (i === sabs.length - 1 ? 30 : 6)}%)`; }
    }
    return { s, mask };
  });
}
function montaProd(chave) {
  const m = MOD[chave], el = document.createElement('div');
  el.className = 'prod'; el.dataset.m = chave;
  el.innerHTML = `${m.vidro ? '' : `<img class="p-base" src="${M(chave + '-base')}" alt="">`}
    <div class="p-grupo"><div class="p-sobe">
      <div class="p-massa"><div class="p-sabs"></div><img class="p-sombra" src="${M(chave + '-sombra')}" alt=""><img class="p-brilho" src="${M(chave + '-brilho')}" alt=""></div>
      <div class="p-calda"><i class="p-cor" style="-webkit-mask-image:url(${M(chave + '-calda')});mask-image:url(${M(chave + '-calda')})"></i><img class="p-csh" src="${M(chave + '-calda')}" alt=""><img class="p-cbr" src="${M(chave + '-calda-brilho')}" alt=""></div>
      ${m.tops ? COBS.map(c => `<img class="p-top" data-t="${c.id}" src="${M(chave + '-' + c.id)}" alt="">`).join('') : ''}
    </div></div>
    ${m.vidro ? `<img class="p-vidro" src="${M('copo-base')}" alt=""><img class="p-chanti" src="${M('copo-chanti')}" alt=""><canvas class="p-chanti-anim"></canvas><img class="p-tampa" src="${M('copo-tampa')}" alt="">` : ''}
    ${chave === 'pote' ? `<img class="p-frente" src="${M('pote-cheio-base')}" alt="">` : ''}`;
  return el;
}
function pintaSabores(prod, chave) {
  const box = $('.p-sabs', prod), mask = M(chave + '-sombra');
  box.style.webkitMaskImage = box.style.maskImage = `url(${mask})`;
  box.innerHTML = faixas(chave).map(({ s, mask: g }, i) => `<i class="p-sab" data-id="${s.id}" style="background-image:url(${M('tx-' + s.id)});${i ? (mo.batido ? 'opacity:.55;' : `-webkit-mask-image:${g};mask-image:${g};`) : ''}"></i>`).join('');
}


/* ---- foto do sorvete montado (para a sacola): recompõe as camadas num canvas ---- */
const carregaImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
async function fotoProd() {
  const prod = $('.prod', pilha), chave = prod?.dataset.m;
  if (!chave || chave === 'vazio' || !MOD[chave]) return null;
  const m = MOD[chave], W = m.w, H = m.h, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d'), L = async n => carregaImg(M(chave + '-' + n));
  const novo = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const cheio = chave !== 'pote' || prod.classList.contains('cheio');
  const sobe = chave === 'pote' && !cheio ? parseFloat(prod.style.getPropertyValue('--sobe')) / 100 * H : 0;
  // massa com sabores
  const massa = novo(), mx = massa.getContext('2d'), sombra = await L('sombra'), brilho = await L('brilho');
  const fx = faixas(chave);
  for (let i = 0; i < fx.length; i++) {
    const t = await carregaImg(M('tx-' + fx[i].s.id)); if (!t) continue;
    const c = novo(), cx = c.getContext('2d'); const tw = W * (chave === 'copo' ? 2.4 : 2), th = tw * t.height / t.width;
    for (let y = 0; y < H; y += th / 2) cx.drawImage(t, 0, 0, t.width / 2, t.height / 2, 0, y, tw / 2, th / 2);
    if (i > 0 && !mo.batido) { // faixa do sabor
      const g = fx[i].mask.match(/linear-gradient\((.*)\)/)[1]; const partes = g.split(/,(?![^(]*\))/).map(x => x.trim());
      const dir = partes.shift(); const vert = /bottom|top/.test(dir), inv = /top/.test(dir);
      const gr = vert ? cx.createLinearGradient(0, inv ? H : 0, 0, inv ? 0 : H) : cx.createLinearGradient(0, 0, W, 0);
      partes.forEach(p => { const [cor, pct] = p.split(/\s+/); gr.addColorStop(Math.min(1, Math.max(0, parseFloat(pct) / 100)), cor === 'transparent' ? 'rgba(0,0,0,0)' : '#000'); });
      cx.globalCompositeOperation = 'destination-in'; cx.fillStyle = gr; cx.fillRect(0, 0, W, H);
    }
    mx.globalAlpha = i > 0 && mo.batido ? .55 : 1; mx.drawImage(c, 0, 0); mx.globalAlpha = 1;
  }
  if (sombra) { mx.globalCompositeOperation = 'destination-in'; mx.drawImage(sombra, 0, 0, W, H); mx.globalCompositeOperation = 'multiply'; mx.drawImage(sombra, 0, 0, W, H); }
  if (brilho) { mx.globalCompositeOperation = 'screen'; mx.globalAlpha = .85; mx.drawImage(brilho, 0, 0, W, H); mx.globalAlpha = 1; }
  if (sombra) { mx.globalCompositeOperation = 'destination-in'; mx.drawImage(sombra, 0, 0, W, H); }
  // grupo: massa + calda + coberturas
  const grupo = novo(), gx = grupo.getContext('2d');
  if (chave === 'copo') { const corte = parseFloat(prod.style.getPropertyValue('--corte')) / 100 * H || 0; gx.drawImage(massa, 0, corte, W, H - corte, 0, corte, W, H - corte); } else gx.drawImage(massa, 0, 0);
  if (mo.calda) {
    const cal = await L('calda'), cb = await L('calda-brilho');
    if (cal) { const c = novo(), cx = c.getContext('2d'); cx.fillStyle = MOLHOS[mo.calda].cor; cx.fillRect(0, 0, W, H); cx.globalCompositeOperation = 'destination-in'; cx.drawImage(cal, 0, 0, W, H); cx.globalCompositeOperation = 'multiply'; cx.drawImage(cal, 0, 0, W, H); if (cb) { cx.globalCompositeOperation = 'screen'; cx.drawImage(cb, 0, 0, W, H); } cx.globalCompositeOperation = 'destination-in'; cx.drawImage(cal, 0, 0, W, H); gx.drawImage(c, 0, 0); }
  }
  if (m.tops && mo.base.tipo !== 'shake') for (const c of COBS) if (mo.cobs.has(c.id)) { const t = await L(c.id); if (t) gx.drawImage(t, 0, 0, W, H); }
  // montagem final na ordem do palco
  const base = !m.vidro ? await L(chave === 'pote' ? 'cheio-base' : 'base') : null;
  if (chave === 'pote' && !cheio) {
    const lim = H * (1 - .586); gx.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, lim); ctx.clip(); ctx.drawImage(grupo, 0, sobe); ctx.restore();
    if (base) ctx.drawImage(base, 0, 0, W, H);
  } else {
    if (base) ctx.drawImage(base, 0, 0, W, H);
    ctx.drawImage(grupo, 0, 0);
  }
  if (m.vidro) { const v = await L('base'); if (v) ctx.drawImage(v, 0, 0, W, H); if (mo.batido) { const t = await L('tampa'); if (t) ctx.drawImage(t, 0, 0, W, H); } }
  // miniatura quadrada
  const S = 220, out = document.createElement('canvas'); out.width = out.height = S; const ox = out.getContext('2d');
  const k = Math.min(S / W, S / H) * .96; ox.drawImage(cv, (S - W * k) / 2, (S - H * k) / 2, W * k, H * k);
  try { return out.toDataURL('image/webp', .82); } catch { return null; }
}

/* ---- desenho do palco ---- */
function desenha(nova, suave) {
  const W = palcoMo.clientWidth, H = palcoMo.clientHeight, chave = modeloAtual(), b = mo.base;
  palcoMo.dataset.tipo = b.tipo;
  let prod = $('.prod', pilha);
  const trocou = !prod || prod.dataset.m !== chave;
  // casquinha: a bola cai e assenta primeiro; só depois troca para a camada com a bola encaixada
  if (trocou && nova && b.tipo === 'casq' && prod && chave !== 'vazio' && !reduz && !desenha.esperando) {
    desenha.esperando = true;
    const sb = mo.bolas[mo.bolas.length - 1], hp = prod.clientHeight, base0 = parseFloat(prod.style.bottom);
    const alvo = chave === 'casq1' ? base0 + hp * .4 : base0 + hp * .58;
    const g = novaImg('bola-pousa', IMG(sb.img)); g.style.width = prod.clientWidth * (chave === 'casq1' ? .92 : .82) + 'px'; g.style.left = '50%'; g.style.bottom = alvo + 'px';
    pilha.appendChild(g);
    setTimeout(() => { desenha.esperando = false; desenha(false, true); setTimeout(() => g.remove(), 160); }, 430);
    return;
  }
  if (trocou) {
    const velho = prod;
    if (velho) { velho.classList.add('sai'); setTimeout(() => velho.remove(), 380); }
    if (chave === 'vazio') {
      prod = document.createElement('div'); prod.className = 'prod'; prod.dataset.m = 'vazio';
      prod.innerHTML = `<img class="p-base p-cone" src="${IMG('casquinha')}" alt="">`;
    } else prod = montaProd(chave);
    pilha.appendChild(prod);
    if (velho) prod.classList.add(suave ? 'troca-suave' : nova ? 'cai' : 'entra');
  }
  const hp = alturaProd(), m = MOD[chave] || { w: 354, h: 720 };
  Object.assign(prod.style, { height: hp + 'px', width: hp * m.w / m.h + 'px', bottom: H * .03 + 'px' });
  if (chave === 'vazio') { medidor(); flutuantes(); extrasShake(null); return; }
  pintaSabores(prod, chave);
  // calda (uma de cada vez) e coberturas
  const calda = $('.p-calda', prod), tinha = calda.dataset.m || '';
  calda.dataset.m = mo.calda; calda.classList.toggle('on', !!mo.calda);
  if (mo.calda) { $('.p-cor', prod).style.background = MOLHOS[mo.calda].cor; calda.classList.toggle('escura', mo.calda === 'chocolate'); }
  if (mo.calda && mo.calda !== tinha && !trocou && !reduz) { calda.classList.remove('desce'); void calda.offsetWidth; calda.classList.add('desce'); jorro(prod, MOLHOS[mo.calda].cor); }
  $$('.p-top', prod).forEach(t => {
    const on = b.tipo !== 'shake' && mo.cobs.has(t.dataset.t), era = t.classList.contains('on');
    t.classList.toggle('on', on); if (on && !era && !trocou) { t.classList.remove('entra'); void t.offsetWidth; t.classList.add('entra'); }
  });
  // enchimento: pote sobe a coroa, copo enche de baixo para cima
  const n = mo.bolas.length, max = b.max;
  if (chave === 'pote') {
    const f = max > 1 ? .35 + .65 * (n - 1) / (max - 1) : 1;
    prod.style.setProperty('--sobe', ((1 - f) * MOD.pote.borda * 100 * 1.05 + 2.1) + '%'); // +2,1%: a coroa assenta na borda branca
    prod.classList.toggle('cheio', n >= max);
  }
  if (chave === 'copo') {
    const f = n / max, t = MOD.copo.topo, fu = MOD.copo.fundo;
    prod.style.setProperty('--corte', ((t + (fu - t) * (1 - f)) * 100 - (f >= 1 ? 3 : 0)) + '%');
  }
  if (nova && !trocou) { prod.classList.remove('bate'); void prod.offsetWidth; prod.classList.add('bate'); mergulha(prod, mo.bolas[n - 1]); }
  if (nova && trocou && chave !== 'casq1' && chave !== 'casq2') mergulha(prod, mo.bolas[n - 1]);
  extrasShake(chave === 'copo' ? prod : null);
  medidor(); flutuantes();
}
// a bola de verdade cai e "entra" no pote/copo
function mergulha(prod, sb) {
  if (reduz || !sb) return;
  const g = novaImg('bola-cai', IMG(sb.img)); const w = prod.clientWidth * .5;
  g.style.width = w + 'px'; g.style.left = '50%';
  g.style.bottom = (parseFloat(prod.style.bottom) + prod.clientHeight * (mo.base.tipo === 'pote' ? .62 : .5)) + 'px';
  pilha.appendChild(g); setTimeout(() => g.remove(), 650);
}
function jorro(prod, cor) {
  const j = document.createElement('i'); j.className = 'p-jorro'; j.style.setProperty('--jc', cor);
  const topoProd = palcoMo.clientHeight - parseFloat(prod.style.bottom) - prod.clientHeight;
  j.style.height = Math.max(30, topoProd + prod.clientHeight * .12) + 'px';
  pilha.appendChild(j); setTimeout(() => j.remove(), 900);
}
// milkshake: chantilly e tampa (camadas do Kling alinhadas ao copo)
function extrasShake(prod) {
  if (!prod) return;
  const ok = mo.batido && mo.bolas.length > 0;
  $('.p-chanti', prod).classList.remove('on'); $('.p-tampa', prod).classList.toggle('on', ok);
}
// sequência de quadros do vídeo do chantilly (gerado no Kling), tocada num canvas
const CH_N = 22; let chQuadros = null;
function carregaChantilly() { if (chQuadros) return chQuadros; chQuadros = Array.from({ length: CH_N }, (_, i) => { const im = new Image(); im.src = M('ch/' + String(i + 1).padStart(2, '0')); return im; }); return chQuadros; }
function tocaChantilly(prod) {
  return new Promise(res => {
    const cv = $('.p-chanti-anim', prod); if (!cv || reduz) return res();
    const q = carregaChantilly(); cv.width = q[0].naturalWidth || 426; cv.height = q[0].naturalHeight || 820;
    const ctx = cv.getContext('2d'); let i = 0; cv.classList.add('on');
    const passo = () => { ctx.clearRect(0, 0, cv.width, cv.height); if (q[i].complete && q[i].naturalWidth) ctx.drawImage(q[i], 0, 0, cv.width, cv.height); i++; if (i < q.length) setTimeout(passo, 1000 / 24); else { $('.p-chanti', prod).classList.add('on'); setTimeout(() => { cv.classList.remove('on'); res(); }, 60); } };
    passo();
  });
}

/* ---- ingredientes flutuando ao redor ---- */
const PECAS_SABOR = {
  morango: ['i-morango2', 'i-morango5', 'i-morango1', 'i-morango4'], framboesa: ['i-frutas3', 'i-frutas3', 'i-morango5'], mirtilo: ['i-frutas1', 'i-frutas4'],
  chocolate: ['i-choc1', 'i-choc2', 'i-choc3', 'i-choc4'], cookies: ['i-choc4', 'i-choc5', 'i-choc1'], flocos: ['i-choc3', 'i-choc2'],
  pistache: ['i-pistache1', 'i-pistache2', 'i-pistache3', 'i-pistache4'], doce: ['i-caramelo1', 'i-caramelo2', 'i-caramelo3'],
  cafe: ['i-caramelo2', 'i-choc3'], avela: ['i-caramelo4', 'i-caramelo5'], menta: ['i-frutas5', 'i-choc3'],
};
const SLOTS_PALCO = [
  [13, 20, .15, 1.5, 't', -20], [87, 16, .13, 2, 't', 25], [84, 60, .13, 1, 't', -35], [15, 64, .12, 1.5, 't', 40], [64, 6, .08, 2.5, 't', 10], [33, 9, .07, 3, 't', -30],
  [5, 86, .22, 5, 'f', 15], [95, 38, .19, 6, 'f', -25], [91, 92, .15, 3.5, 'f', 30],
];
const flTras = $('#moFlutuaT'), flFrente = $('#moFlutuaF');
let flChave = '';
function flutuantes() {
  const ult = mo.bolas[mo.bolas.length - 1];
  let pecas = ult ? [...(PECAS_SABOR[ult.id] || [])] : ['i-morango2', 'i-morango5', 'i-morango1'];
  if (mo.base.tipo !== 'shake') { if (mo.cobs.has('morango')) pecas = ['i-morango4', 'i-morango2', ...pecas]; if (mo.cobs.has('choco')) pecas = ['i-choc2', 'i-choc1', ...pecas]; }
  if (!pecas.length) pecas = ['i-morango5'];
  const gran = mo.base.tipo !== 'shake' && mo.cobs.has('granulado'), cor = ult ? ult.cor : '#f2416e';
  const chave = pecas.join() + gran + cor;
  if (chave === flChave) return; flChave = chave;
  const H = palcoMo.clientHeight; let t = '', f = '';
  SLOTS_PALCO.forEach(([x, y, tam, blur, cam, rot], i) => {
    const el = `<img class="fl" src="${IMG(pecas[i % pecas.length])}" alt="" style="left:${x}%;top:${y}%;width:${(H * tam).toFixed(0)}px;--b:${blur}px;--r:${rot}deg;--d:${i * 45}ms;--f:${4 + (i % 3)}s">`;
    cam === 't' ? t += el : f += el;
  });
  const r = alea(7 + mo.bolas.length);
  for (let g = 0; g < 8; g++) t += `<i class="gt" style="left:${(8 + r() * 84).toFixed(0)}%;top:${(6 + r() * 80).toFixed(0)}%;--s:${(4 + r() * 7).toFixed(0)}px;--c:${cor};--d:${g * 40}ms"></i>`;
  if (gran) { const cs = ['#ffd23f', '#3ec1ff', '#9b5cff', '#fff', '#ff8a3d']; for (let g = 0; g < 22; g++) f += `<i class="gr" style="left:${(8 + r() * 84).toFixed(0)}%;top:${(4 + r() * 88).toFixed(0)}%;--c:${cs[g % cs.length]};--r:${(r() * 180).toFixed(0)}deg;--d:${g * 18}ms"></i>`; }
  flTras.innerHTML = t; flFrente.innerHTML = f;
}
function medidor() {
  const m = $('#moMedidor'), max = mo.base.max, n = mo.bolas.length;
  m.querySelector('.md-tubo').innerHTML = Array.from({ length: max }, (_, i) => { const s = mo.bolas[i]; return `<i class="${s ? 'on' : ''}" style="${s ? `--c:${s.cor}` : ''}"></i>`; }).join('');
  m.querySelector('.md-txt').innerHTML = `<b>${n}</b>/${max}`;
  m.classList.toggle('cheio', n >= max);
}
const totalMo = () => {
  if (!mo.bolas.length) return 0;
  const calda = mo.calda ? CALDAS.find(c => c.id === mo.calda).preco : 0;
  const cobs = mo.base.tipo === 'shake' ? 0 : [...mo.cobs].reduce((s, id) => s + COBS.find(c => c.id === id).preco, 0);
  return mo.base.preco + mo.bolas.length * BOLA + calda + cobs;
};
function atualiza() {
  const n = mo.bolas.length, shake = mo.base.tipo === 'shake', txtN = shake ? `${n} ${n === 1 ? 'sabor' : 'sabores'}` : `${n} ${n === 1 ? 'bola' : 'bolas'}`;
  $$('#moSabores .sab').forEach(el => {
    const q = mo.bolas.filter(b => b.id === el.dataset.id).length;
    el.classList.toggle('tem', q > 0); el.querySelector('.sab-qt').textContent = q ? q + '×' : '';
  });
  $$('#selTipos .st').forEach(b => { const on = b.dataset.tipo === mo.base.tipo; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.querySelector('small').textContent = on ? (mo.base.tam || `até ${mo.base.max} bolas`) : (b.dataset.tipo === 'casq' ? 'até 2 bolas' : 'escolha o tamanho'); });
  $$('#opCob .mc-chip').forEach(c => c.setAttribute('aria-pressed', mo.cobs.has(c.dataset.id) ? 'true' : 'false'));
  $$('#opCalda .mc-chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.id === mo.calda ? 'true' : 'false'));
  $('#mcCaldaTit').innerHTML = shake ? 'Calda no copo <small>escorre em espiral</small>' : 'Calda <small>escolha uma</small>';
  $('#mcCobTit').hidden = shake; $('#rCob').hidden = shake;
  const grupos = []; mo.bolas.forEach(b => { const g = grupos.find(x => x.s.id === b.id); g ? g.q++ : grupos.push({ s: b, q: 1 }); });
  $('#moLista').innerHTML = grupos.map(({ s, q }) => `<li style="--c:${s.cor}"><img src="${IMG(s.img)}" alt="">${s.nome}${q > 1 ? ` <b>${q}×</b>` : ''}<button data-id="${s.id}" aria-label="Tirar ${s.nome}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></li>`).join('');
  $('#moN').textContent = txtN;
  $('#moVazio').innerHTML = shake ? 'Escolha até 2 sabores<br><em>para bater</em>' : 'Toque em um sabor<br><em>para começar</em>';
  $('#moVazio').hidden = n > 0;
  $('#moTotal').textContent = brl(totalMo());
  const add = $('#moAdd');
  add.disabled = !n || mo.ocupado;
  add.classList.toggle('bater', shake && n > 0 && !mo.batido);
  add.textContent = !n ? (shake ? 'Escolha os sabores' : 'Escolha um sabor') : (shake && !mo.batido ? 'Bater milkshake' : `Adicionar à sacola · ${brl(totalMo())}`);
  const ult = mo.bolas[n - 1]; monteEl.style.setProperty('--mac', ult ? ult.cor : '#f2416e');
  $('#mbBolas').innerHTML = mo.bolas.slice(-4).map(b => `<img src="${IMG(b.img)}" alt="">`).join('') || '<i></i>';
  $('#mbTxt').innerHTML = n ? `<b>${txtN}</b> · ${brl(totalMo())}` : `<b>Seu sorvete</b> · ${brl(BOLA)} a bola`;
  $('#moBarra').classList.toggle('vazia', !n);
  const ent = $('#gvForm').modo.value; $$('#moEntrega button').forEach(b => b.setAttribute('aria-checked', b.dataset.modo === ent ? 'true' : 'false'));
  N.salva({ base: mo.base.id, bolas: mo.bolas.map(b => b.id), cobs: [...mo.cobs], calda: mo.calda });
  rolos.forEach(f => f());
}
const mexeu = () => { mo.batido = false; };
function voaBola(card) {
  if (reduz) return;
  const im = card.querySelector('.sab-img'), r = im.getBoundingClientRect();
  const alvoEl = desk() ? palcoMo : $('#moBarra'), a = alvoEl.getBoundingClientRect();
  const c = im.cloneNode(); c.className = 'voa';
  Object.assign(c.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px' });
  document.body.appendChild(c);
  const esc = desk() ? .5 : .2;
  requestAnimationFrame(() => { c.style.transform = `translate(${a.left + a.width / 2 - r.left - r.width / 2}px,${a.top + a.height * (desk() ? .2 : .5) - r.top - r.height / 2}px) scale(${esc})`; c.style.opacity = desk() ? '0' : '.5'; });
  setTimeout(() => c.remove(), 650);
}
const treme = () => { const m = $('#moMedidor'); m.classList.remove('treme'); void m.offsetWidth; m.classList.add('treme'); };
$('#moSabores').addEventListener('click', e => {
  const card = e.target.closest('.sab'); if (!card || mo.ocupado) return;
  const s = N.porId(card.dataset.id);
  if (e.target.closest('.sab-menos')) { const i = mo.bolas.map(b => b.id).lastIndexOf(s.id); if (i > -1) { mo.bolas.splice(i, 1); mexeu(); } desenha(); atualiza(); return; }
  if (mo.bolas.length >= mo.base.max) { aviso(mo.base.tipo === 'shake' ? 'Milkshake: no máximo 2 sabores' : `${mo.base.nome} cheio: até ${mo.base.max} bolas`); treme(); return; }
  voaBola(card); mo.bolas.push(s); mexeu();
  card.classList.remove('pulo'); void card.offsetWidth; card.classList.add('pulo');
  palavra(s.nome.split(' ')[0].toLowerCase());
  setTimeout(() => desenha(true), desk() && !reduz ? 220 : 0); atualiza();
  const bb = $('#moBarra'); bb.classList.remove('pulo'); void bb.offsetWidth; bb.classList.add('pulo');
});
$('#moLista').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || mo.ocupado) return;
  const i = mo.bolas.map(x => x.id).lastIndexOf(b.dataset.id); if (i > -1) { mo.bolas.splice(i, 1); mexeu(); } desenha(); atualiza();
});
function trocaBase(nova, origemImg) {
  if (nova.id === mo.base.id || mo.ocupado) return;
  const fim = () => {
    mo.base = nova; mexeu();
    if (mo.bolas.length > nova.max) { mo.bolas = mo.bolas.slice(0, nova.max); aviso(`${nova.nome}: ficaram ${nova.max} ${nova.tipo === 'shake' ? 'sabores' : 'bolas'}`); }
    palavra(nova.tipo === 'shake' ? 'milkshake' : nova.tipo === 'pote' ? 'pote' : 'casquinha'); desenha(); atualiza();
  };
  if (reduz || !origemImg) return fim();
  const r = origemImg.getBoundingClientRect(), p = palcoMo.getBoundingClientRect();
  const c = origemImg.cloneNode(); c.className = 'voa-base';
  Object.assign(c.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  document.body.appendChild(c);
  const H = palcoMo.clientHeight, hh = H * .55;
  const dx = p.left + p.width / 2 - (r.left + r.width / 2), dy = p.bottom - H * .05 - hh / 2 - (r.top + r.height / 2), esc = hh / r.height;
  $$('.prod', pilha).forEach(x => x.classList.add('sai'));
  requestAnimationFrame(() => { c.style.transform = `translate(${dx}px,${dy}px) scale(${esc})`; c.style.opacity = '.0'; });
  setTimeout(() => { pilha.innerHTML = ''; fim(); c.remove(); $('.prod', pilha)?.classList.add('pousa'); }, 560);
}
function abreTamanhos(tipo) {
  const ops = BASES.filter(b => b.tipo === tipo);
  selTam.innerHTML = `<div class="stm-topo"><b>${tipo === 'shake' ? 'Tamanho do milkshake' : 'Tamanho do pote'}</b><button class="stm-fecha" aria-label="Voltar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
    <div class="stm-ops">${ops.map((b, i) => `<button class="stm" data-id="${b.id}" aria-pressed="${b.id === mo.base.id}" style="--h:${55 + i * 20}%;--i:${i}"><span class="stm-img"><img src="${IMG(b.img)}" alt=""></span><b>${b.tam}</b><small>${b.tipo === 'shake' ? `2 sabores · +R$ ${b.preco}` : `${b.max} bolas`}</small></button>`).join('')}</div>`;
  selEl.querySelectorAll('.sel-meia').forEach(m => m.remove());
  ['cima', 'baixo'].forEach(lado => { const m = document.createElement('div'); m.className = 'sel-meia ' + lado; m.innerHTML = selTipos.outerHTML.replace('id="selTipos"', ''); selEl.appendChild(m); });
  selEl.classList.remove('fechando'); void selEl.offsetWidth; selEl.classList.add('aberto');
}
function fechaTamanhos() {
  if (!selEl.classList.contains('aberto')) return;
  selEl.classList.add('fechando'); selEl.classList.remove('aberto');
  setTimeout(() => { selEl.classList.remove('fechando'); selEl.querySelectorAll('.sel-meia').forEach(m => m.remove()); }, 620);
}
selTipos.addEventListener('click', e => {
  const b = e.target.closest('.st'); if (!b) return;
  if (b.dataset.tipo === 'casq') trocaBase(BASES[0], b.querySelector('img')); else abreTamanhos(b.dataset.tipo);
});
selTam.addEventListener('click', e => {
  if (e.target.closest('.stm-fecha')) return fechaTamanhos();
  const b = e.target.closest('.stm'); if (!b) return;
  $$('.stm', selTam).forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
  const nova = N.baseDe(b.dataset.id), muda = nova.id !== mo.base.id;
  trocaBase(nova, muda ? b.querySelector('img') : null);
  setTimeout(fechaTamanhos, muda ? 420 : 120);
});
$('#opCob').addEventListener('click', e => {
  const c = e.target.closest('.mc-chip'); if (!c || mo.ocupado) return;
  const id = c.dataset.id; mo.cobs.has(id) ? mo.cobs.delete(id) : mo.cobs.add(id);
  if (mo.cobs.has(id)) palavra(COBS.find(x => x.id === id).curto.toLowerCase());
  if (!mo.bolas.length && mo.cobs.has(id)) aviso('Escolha um sabor para ver a cobertura');
  desenha(); atualiza();
});
$('#opCalda').addEventListener('click', e => {
  const c = e.target.closest('.mc-chip'); if (!c || mo.ocupado) return;
  mo.calda = mo.calda === c.dataset.id ? '' : c.dataset.id; mexeu();
  if (mo.calda) palavra('calda');
  if (!mo.bolas.length && mo.calda && mo.base.tipo !== 'shake') aviso('Escolha um sabor para ver a calda');
  desenha(); atualiza();
});
// bater o milkshake: gira e mistura, o chantilly é colocado (vídeo) e a tampa fecha
function bater() {
  if (mo.ocupado) return;
  mo.ocupado = true; atualiza();
  if (!desk()) abreCard();
  const prod = $('.prod', pilha), espera = ms => new Promise(r => setTimeout(r, reduz ? 0 : ms));
  carregaChantilly();
  prod.classList.add('batendo'); palavra('batendo');
  espera(1050).then(() => { mo.batido = true; prod.classList.remove('batendo'); pintaSabores(prod, 'copo'); palavra('chantilly'); prod.classList.add('sobe-copo'); return tocaChantilly(prod); })
    .then(() => { const t = $('.p-tampa', prod); t.classList.add('on', 'cai'); setTimeout(() => $('.p-chanti', prod).classList.remove('on'), 260); return espera(520); })
    .then(() => { prod.classList.remove('sobe-copo'); mo.ocupado = false; palavra('prontinho'); atualiza(); });
}
$('#moAdd').addEventListener('click', () => {
  if (!mo.bolas.length || mo.ocupado) return;
  if (mo.base.tipo === 'shake' && !mo.batido) return bater();
  const grupos = {}; mo.bolas.forEach(b => grupos[b.nome] = (grupos[b.nome] || 0) + 1);
  const extras = [...(mo.calda ? [CALDAS.find(c => c.id === mo.calda).nome] : []), ...(mo.base.tipo === 'shake' ? [] : [...mo.cobs].map(id => COBS.find(c => c.id === id).nome))];
  const det = [mo.base.nome, ...Object.entries(grupos).map(([nm, q]) => q > 1 ? `${q}× ${nm}` : nm), ...extras].join(' · ');
  const nome = mo.base.tipo === 'shake' ? mo.base.nome : `${mo.base.nome} · ${mo.bolas.length} ${mo.bolas.length > 1 ? 'bolas' : 'bola'}`;
  mo.ocupado = true; atualiza();
  // os ingredientes se juntam no sorvete e tudo vai para a sacola
  $$('.fl,.gt,.gr', palcoMo).forEach((el, i) => { el.style.transitionDelay = (i * 18) + 'ms'; el.classList.add('junta'); });
  setTimeout(() => pilha.classList.add('viagem'), reduz ? 0 : 380);
  const foto = fotoProd().catch(() => null);
  setTimeout(async () => {
    const f = await foto;
    addSacola({ id: 'monte', nome, img: f || mo.bolas[0].img, preco: totalMo(), det }, palcoMo);
    mo.bolas = []; mo.cobs.clear(); mo.calda = ''; mo.batido = false; mo.ocupado = false; flChave = '';
    pilha.classList.remove('viagem'); pilha.innerHTML = ''; desenha(); atualiza(); palavra('do seu jeito');
    if (!desk()) setTimeout(fechaCard, 500);
  }, reduz ? 0 : 1100);
});
$('#moEntrega').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const f = $('#gvForm'); f.modo.value = b.dataset.modo; f.dispatchEvent(new Event('change')); atualiza();
});
const rolos = $$('.rolo').map(r => {
  const lista = r.querySelector('.mc-chips'), [esq, dir] = r.querySelectorAll('.rolo-seta');
  const marca = () => { const max = lista.scrollWidth - lista.clientWidth - 2; r.classList.toggle('tem-esq', lista.scrollLeft > 2); r.classList.toggle('tem-dir', lista.scrollLeft < max); };
  esq.addEventListener('click', () => lista.scrollBy({ left: -lista.clientWidth * .7, behavior: 'smooth' }));
  dir.addEventListener('click', () => lista.scrollBy({ left: lista.clientWidth * .7, behavior: 'smooth' }));
  lista.addEventListener('scroll', marca, { passive: true });
  return marca;
});
const abreCard = () => { cardMo.classList.add('aberto'); $('#moVeu').classList.add('on'); document.body.style.overflow = 'hidden'; requestAnimationFrame(() => { desenha(); rolos.forEach(f => f()); }); };
const fechaCard = () => { if (mo.ocupado) return; cardMo.classList.remove('aberto'); $('#moVeu').classList.remove('on'); document.body.style.overflow = ''; };
$('#moBarra').addEventListener('click', abreCard);
$('#moFecha').addEventListener('click', fechaCard);
$('#moVeu').addEventListener('click', fechaCard);
new IntersectionObserver(([en]) => $('#moBarra').classList.toggle('visivel', en.isIntersecting), { rootMargin: '-30% 0px -20% 0px' }).observe($('.mo-lista'));
let tRes; addEventListener('resize', () => { clearTimeout(tRes); tRes = setTimeout(() => { desenha(); rolos.forEach(f => f()); }, 150); });
// pré-carrega as camadas para a montagem não piscar
setTimeout(() => ['casq1', 'casq2', 'pote', 'copo'].forEach(k => ['base', 'sombra', 'brilho', 'calda'].forEach(p => { if (!(k === 'copo' && p === 'base') || true) new Image().src = M(k + '-' + p); })), 1500);
desenha(); atualiza();
if (location.hash === '#monte' && mo.bolas.length) setTimeout(() => { monteEl.scrollIntoView(); if (!desk()) abreCard(); }, 300);

/* ---------- 04 · loja: horário ao vivo ---------- */
const ABRE = 13 * 60, FECHA = 22 * 60;
function horario() {
  const n = new Date(), m = n.getHours() * 60 + n.getMinutes(), aberto = m >= ABRE && m < FECHA;
  const st = $('#lojaStatus'); st.classList.toggle('fechado', !aberto);
  st.querySelector('span').textContent = aberto ? 'Aberto agora' : 'Fechado agora';
  const sub = aberto ? (FECHA - m <= 60 ? `· fecha em ${FECHA - m} min` : '· até 22h') : (m < ABRE ? '· abre às 13h' : '· abre amanhã às 13h');
  $('#lojaSub').textContent = sub; $('#inSub').textContent = sub;
  const is = $('#inStatus'); is.classList.toggle('fechado', !aberto); is.querySelector('b').textContent = aberto ? 'Aberto agora' : 'Fechado agora';
}
horario(); setInterval(horario, 30000);
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { $('#loja').classList.add('visto'); o.disconnect(); } }, { threshold: .3 }).observe($('#loja'));
pinta(); navCor();
})();

/* celular flutuante (mesmo mockup do site da A3): ajusta a escala ao tamanho da coluna */
(() => {
  const ph = document.getElementById('nPhone'); if (!ph) return;
  const st = ph.querySelector('.nphone__stage');
  const fit = () => st.style.setProperty('--s', ph.clientWidth / 566);
  fit(); addEventListener('resize', fit);
})();
