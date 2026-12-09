/* BRASA — hamburgueria. Vanilla JS, sem dependências. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = n => `assets/img/${n}.webp`;
const brl = v => 'R$ ' + v.toFixed(2).replace('.', ',');
const WHATS = '5519900000000'; // troque pelo número da loja
const FRETE = 6, FRETE_GRATIS = 60, DESC_COMBO = 5;
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const celular = () => !matchMedia('(min-width: 900px)').matches;

/* ---------- catálogo ---------- */
const ITENS = [
  { id:'smash-duplo', nome:'Smash Duplo', cat:'carne', preco:36.9, cor:'#ff8a3d', desc:'2 blends de 90g prensados, cheddar duplo e cebola na chapa.' },
  { id:'bacon-duplo', nome:'Bacon Duplo', cat:'carne', preco:39.9, cor:'#e8463a', escuro:1, desc:'2 blends, bacon em tiras, cheddar, cebola roxa e alface.' },
  { id:'cheeseburger', nome:'Cheeseburger', cat:'carne', preco:27.9, cor:'#f6c344', desc:'Blend 120g, cheddar, picles, ketchup e mostarda.' },
  { id:'salada', nome:'Salada', cat:'carne', preco:29.9, cor:'#9bd36a', desc:'Blend 120g, queijo, alface, tomate e cebola roxa.' },
  { id:'egg-burger', nome:'Egg Burger', cat:'carne', preco:32.9, cor:'#ffd36b', desc:'Blend 120g, ovo com gema mole, bacon e cheddar.' },
  { id:'cheddar-melt', nome:'Cheddar Melt', cat:'carne', preco:38.9, cor:'#2d2a2a', escuro:1, desc:'Pão preto, 2 blends, creme de cheddar e cebola crispy.' },
  { id:'frango-crocante', nome:'Frango Crocante', cat:'frango', preco:32.9, cor:'#f3b23a', desc:'Sobrecoxa empanada na hora, maionese da casa, alface e tomate.' },
  { id:'frango-picante', nome:'Frango Picante', cat:'frango', preco:33.9, cor:'#ff7a2f', desc:'Empanado, molho picante, jalapeño e repolho roxo.' },
  { id:'chicken-cheddar', nome:'Chicken Cheddar', cat:'frango', preco:34.9, cor:'#ffb04a', desc:'Frango crocante, cheddar derretido e bacon.' },
  { id:'veggie', nome:'Veggie', cat:'frango', preco:31.9, cor:'#7cc576', desc:'Hambúrguer de grão-de-bico, abacate, rúcula e tomate.' },
  { id:'batata-p', nome:'Batata P', cat:'acomp', preco:9.9, cor:'#ffd34d', desc:'Palito fino, sal e crocância.' },
  { id:'batata-m', nome:'Batata M', cat:'acomp', preco:12.9, cor:'#ffc531', desc:'A medida certa pra acompanhar.' },
  { id:'batata-g', nome:'Batata G', cat:'acomp', preco:15.9, cor:'#ffb21c', desc:'Pra dividir (ou não).' },
  { id:'onion-rings', nome:'Onion Rings', cat:'acomp', preco:16.9, cor:'#e9a24a', desc:'Anéis de cebola empanados e sequinhos.' },
  { id:'lata-cola', nome:'Coca-Cola lata', cat:'bebida', preco:6.9, cor:'#e8463a', escuro:1, desc:'350 ml, bem gelada.' },
  { id:'lata-azul', nome:'Pepsi lata', cat:'bebida', preco:6.9, cor:'#3b6fd1', escuro:1, desc:'350 ml, bem gelada.' },
  { id:'lata-guarana', nome:'Guaraná lata', cat:'bebida', preco:6.9, cor:'#1f6b3a', escuro:1, desc:'350 ml, bem gelada.' },
  { id:'lata-sprite', nome:'Sprite lata', cat:'bebida', preco:6.9, cor:'#2fa84f', escuro:1, desc:'350 ml, bem gelada.' },
  { id:'milkshake', nome:'Milkshake', cat:'bebida', preco:16.9, cor:'#c99a7a', desc:'Chocolate cremoso com chantilly.' },
];
const INGREDIENTES = {"smash-duplo": ["Pão brioche selado", "2 blends bovinos de 90g", "Cheddar duplo", "Cebola caramelizada", "Molho da casa"], "bacon-duplo": ["Pão brioche", "2 blends bovinos de 90g", "Bacon em tiras", "Cheddar", "Cebola roxa", "Alface", "Molho da casa"], "cheeseburger": ["Pão com gergelim", "Blend bovino de 120g", "Cheddar", "Picles", "Ketchup e mostarda"], "salada": ["Pão com gergelim", "Blend bovino de 120g", "Queijo", "Alface", "Tomate", "Cebola roxa", "Maionese da casa"], "egg-burger": ["Pão brioche", "Blend bovino de 120g", "Ovo com gema mole", "Bacon", "Cheddar"], "cheddar-melt": ["Pão preto", "2 blends bovinos de 90g", "Creme de cheddar", "Cebola crispy"], "frango-crocante": ["Pão brioche", "Sobrecoxa empanada na hora", "Maionese da casa", "Alface", "Tomate"], "frango-picante": ["Pão brioche", "Frango empanado", "Molho picante", "Jalapeño", "Repolho roxo", "Picles"], "chicken-cheddar": ["Pão brioche", "Frango crocante", "Cheddar derretido", "Bacon", "Alface", "Tomate"], "veggie": ["Pão integral", "Hambúrguer de grão-de-bico", "Abacate", "Rúcula", "Tomate"]};
const porId = Object.fromEntries(ITENS.map(i => [i.id, i]));
const LANCHE = i => i.cat === 'carne' || i.cat === 'frango';
const EXTRAS = [
  { id:'bacon', nome:'Bacon extra', preco:5 },
  { id:'cheddar', nome:'Cheddar extra', preco:4 },
  { id:'ovo', nome:'Ovo', preco:3 },
  { id:'blend', nome:'Mais um blend', preco:9 },
];

/* ---------- aviso ---------- */
let tAviso;
const aviso = t => { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('on'), 1900); };

/* ---------- sacola ---------- */
let sacola = [];
try { sacola = JSON.parse(localStorage.getItem('brasa-sacola') || '[]'); } catch { sacola = []; }
const salva = () => { try { localStorage.setItem('brasa-sacola', JSON.stringify(sacola)); } catch {} };
const totalLinha = l => l.preco * l.qtd;
function addSacola(linha) {
  const chave = JSON.stringify([linha.id, linha.extras || [], linha.obs || '', linha.itens || []]);
  const ja = sacola.find(l => l.chave === chave);
  if (ja) ja.qtd += linha.qtd; else sacola.push({ ...linha, chave });
  salva(); pintaSacola();
  const b = $('#abreSacola'); b.classList.remove('pulo'); void b.offsetWidth; b.classList.add('pulo');
}
function pintaSacola() {
  const n = sacola.reduce((s, l) => s + l.qtd, 0);
  const c = $('#contaSacola'); c.textContent = n; c.classList.toggle('tem', n > 0);
  const lista = $('#sgLista');
  if (!sacola.length) lista.innerHTML = '<p class="sg-vazia">Sua sacola está vazia.<br>Que tal um Smash?</p>';
  else lista.innerHTML = sacola.map((l, i) => `
    <div class="sg-item">
      <img src="${IMG(l.img)}" alt="">
      <div><b>${l.nome}</b>${l.det ? `<small>${l.det}</small>` : ''}<span class="sg-p">${brl(totalLinha(l))}</span></div>
      <div class="sg-q"><button data-i="${i}" data-d="-1" aria-label="Menos">−</button><span>${l.qtd}</span><button data-i="${i}" data-d="1" aria-label="Mais">+</button></div>
    </div>`).join('');
  const sub = sacola.reduce((s, l) => s + totalLinha(l), 0);
  const retirada = $('#sgForm').modo.value === 'retirada';
  const frete = retirada || sub >= FRETE_GRATIS || !sub ? 0 : FRETE;
  $('#sgSub').textContent = brl(sub);
  $('#sgFrete').textContent = retirada ? 'Retirada' : (frete ? brl(frete) : 'Grátis');
  $('#sgTot').textContent = brl(sub + frete);
  $('#sgEnviar').disabled = !sub;
}
$('#sgLista').addEventListener('click', e => {
  const b = e.target.closest('button[data-i]'); if (!b) return;
  const l = sacola[+b.dataset.i]; l.qtd += +b.dataset.d;
  if (l.qtd <= 0) sacola.splice(+b.dataset.i, 1);
  salva(); pintaSacola();
});
const gaveta = $('#gaveta'), veu = $('#veu');
function abreSacola() { gaveta.classList.add('aberta'); gaveta.setAttribute('aria-hidden', 'false'); veu.hidden = false; document.body.classList.add('travado'); }
function fechaSacola() { gaveta.classList.remove('aberta'); gaveta.setAttribute('aria-hidden', 'true'); if (!$('#folha').open) veu.hidden = true; document.body.classList.remove('travado'); }
$('#abreSacola').addEventListener('click', abreSacola);
$('[data-fecha-sacola]').addEventListener('click', fechaSacola);
veu.addEventListener('click', () => { fechaSacola(); fechaFolha(); });
$('#sgForm').addEventListener('change', () => { $('#sgEnd').hidden = $('#sgForm').modo.value === 'retirada'; pintaSacola(); });
$('#sgForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, retirada = f.modo.value === 'retirada';
  if (!retirada && !f.end.value.trim()) { f.end.focus(); aviso('Informe o endereço'); return; }
  const sub = sacola.reduce((s, l) => s + totalLinha(l), 0);
  const frete = retirada || sub >= FRETE_GRATIS ? 0 : FRETE;
  const linhas = sacola.map(l => `• ${l.qtd}x ${l.nome}${l.det ? ` (${l.det})` : ''} — ${brl(totalLinha(l))}`);
  const msg = [`*Pedido BRASA*`, ``, ...linhas, ``, `Subtotal: ${brl(sub)}`, `Entrega: ${retirada ? 'retirada no balcão' : (frete ? brl(frete) : 'grátis')}`, `*Total: ${brl(sub + frete)}*`, ``, `Nome: ${f.nome.value.trim()}`, retirada ? 'Vou retirar no balcão' : `Endereço: ${f.end.value.trim()}`, `Pagamento: ${f.pag.value}`].join('\n');
  window.open(`https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});
const waLink = t => `https://wa.me/${WHATS}?text=${encodeURIComponent(t)}`;
$('#waOnde').href = $('#waRod').href = waLink('Oi! Vim pelo site da BRASA.');
$('#clubeBtn').href = waLink('Oi! Quero entrar no Clube Brasa.');

/* ---------- voar até o destino ---------- */
function voa(origem, destino, src, tam = 90) {
  return new Promise(res => {
    if (reduz || !origem || !destino) return res();
    const a = origem.getBoundingClientRect(), b = destino.getBoundingClientRect();
    const im = new Image(); im.src = src; im.className = 'voador';
    const w = Math.min(Math.max(a.width, 60), 220);
    Object.assign(im.style, { left: a.left + a.width / 2 - w / 2 + 'px', top: a.top + a.height / 2 - w / 2 + 'px', width: w + 'px', height: w + 'px' });
    document.body.appendChild(im);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const fim = Math.max(tam, 30) / w * .4;
    const arco = Math.min(-90, dy * .35 - 120);
    const anim = im.animate([
      { transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1 },
      { transform: `translate(${dx * .35}px,${arco}px) scale(1.15) rotate(-12deg)`, opacity: 1, offset: .35 },
      { transform: `translate(${dx}px,${dy}px) scale(${fim}) rotate(8deg)`, opacity: .9 },
    ], { duration: 820, easing: 'cubic-bezier(.45,0,.25,1)' });
    anim.onfinish = () => { im.remove(); res(); };
  });
}

/* ---------- HERO ---------- */
const hero = $('#hero'), slides = $$('.slide', hero), pontos = $$('.pontos button', hero);
let atual = 0, tHero, DUR = 6000;
hero.style.setProperty('--dur', DUR + 'ms');
function vai(i) {
  i = (i + slides.length) % slides.length;
  slides[atual].classList.remove('ativo'); pontos[atual].setAttribute('aria-selected', 'false');
  atual = i;
  const s = slides[i];
  s.querySelectorAll('img[loading=lazy]').forEach(im => im.loading = 'eager');
  s.classList.add('ativo');
  const p = pontos[i]; p.setAttribute('aria-selected', 'true');
  const ii = p.querySelector('i'); ii.style.display = 'none'; void ii.offsetWidth; ii.style.display = '';
  const proxima = slides[(i + 1) % slides.length].querySelector('.lanche');
  if (proxima) proxima.loading = 'eager';
  agenda();
}
function agenda() { clearTimeout(tHero); if (!hero.classList.contains('pausado')) tHero = setTimeout(() => vai(atual + 1), DUR); }
pontos.forEach((p, i) => p.addEventListener('click', () => vai(i)));
$$('.seta', hero).forEach(b => b.addEventListener('click', () => vai(atual + +b.dataset.dir)));
const pausa = v => { hero.classList.toggle('pausado', v); v ? clearTimeout(tHero) : agenda(); };
$$('.combo-mini', hero).forEach(c => { c.addEventListener('pointerenter', () => pausa(true)); c.addEventListener('pointerleave', () => pausa(false)); c.addEventListener('focusin', () => pausa(true)); });
document.addEventListener('visibilitychange', () => pausa(document.hidden));
let x0 = null, y0 = 0;
hero.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
hero.addEventListener('touchend', e => {
  if (x0 == null) return;
  const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3 && !e.target.closest('.combo-mini')) vai(atual + (dx < 0 ? 1 : -1));
  x0 = null;
}, { passive: true });
agenda();

// pedir agora (qualquer data-add)
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  const it = porId[b.dataset.add];
  const img = b.closest('.slide')?.querySelector('.lanche');
  addSacola({ id: it.id, nome: it.nome, img: it.id, preco: it.preco, qtd: 1 });
  voa(img || b, $('#abreSacola'), IMG(it.id), 40);
  aviso(`${it.nome} na sacola`);
});

// mini combo do hero
$$('.combo-mini').forEach(cm => {
  const lanche = porId[cm.dataset.lanche];
  const sel = q => cm.querySelector(`${q} [aria-checked=true]`);
  const atualiza = () => {
    const bt = porId[sel('.cm-tam').dataset.tam], bb = porId[sel('.cm-bebidas').dataset.beb];
    cm.querySelector('.cm-ok b').textContent = brl(lanche.preco + bt.preco + bb.preco - DESC_COMBO);
  };
  cm.addEventListener('click', e => {
    const r = e.target.closest('[role=radio]');
    if (r) {
      r.parentElement.querySelectorAll('[role=radio]').forEach(x => x.setAttribute('aria-checked', x === r ? 'true' : 'false'));
      if (r.dataset.tam) { const im = cm.querySelector('.cm-batata img'); im.src = IMG(r.dataset.tam); im.classList.remove('troca'); void im.offsetWidth; im.classList.add('troca'); }
      atualiza(); return;
    }
    if (e.target.closest('.cm-ok')) {
      const bt = porId[sel('.cm-tam').dataset.tam], bb = porId[sel('.cm-bebidas').dataset.beb];
      addCombo(lanche, bt, bb);
      const destino = $('#abreSacola');
      voa(cm.closest('.slide').querySelector('.lanche'), destino, IMG(lanche.id), 40);
      setTimeout(() => voa(cm.querySelector('.cm-batata img').offsetParent ? cm.querySelector('.cm-batata img') : cm, destino, IMG(bt.id), 34), 120);
      setTimeout(() => voa(sel('.cm-bebidas'), destino, IMG(bb.id), 30), 240);
      aviso('Combo na sacola');
    }
  });
  atualiza();
});
function addCombo(l, b, d) {
  addSacola({ id: 'combo-' + l.id, nome: 'Combo ' + l.nome, img: l.id, preco: l.preco + b.preco + d.preco - DESC_COMBO, qtd: 1, det: `${b.nome} + ${d.nome}`, itens: [b.id, d.id] });
}

/* ---------- status / horário ---------- */
// 0=dom ... 6=sáb. Segunda fechado. Ter–dom 18h–23h30.
const HORAS = { 0:[18*60, 23*60+30], 1:null, 2:[18*60, 23*60+30], 3:[18*60, 23*60+30], 4:[18*60, 23*60+30], 5:[18*60, 23*60+30], 6:[18*60, 23*60+30] };
const DIAS = ['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const hm = m => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`;
$('#horarios').innerHTML = [2,3,4,5,6,0,1].map(d => `<li data-d="${d}"><span>${DIAS[d]}</span><span>${HORAS[d] ? hm(HORAS[d][0]) + ' – ' + hm(HORAS[d][1]) : 'Fechado'}</span></li>`).join('');
function relogio() {
  const n = new Date(), d = n.getDay(), m = n.getHours() * 60 + n.getMinutes(), h = HORAS[d];
  const aberto = h && m >= h[0] && m < h[1];
  let sub;
  if (aberto) { const f = h[1] - m; sub = f <= 60 ? `Fecha em ${f} min` : `Fecha às ${hm(h[1])}`; }
  else {
    let k = 0, dd = d;
    if (h && m < h[0]) sub = `Abre hoje às ${hm(h[0])}`;
    else { do { dd = (dd + 1) % 7; k++; } while (!HORAS[dd] && k < 7); sub = `Abre ${k === 1 ? 'amanhã' : DIAS[dd].toLowerCase()} às ${hm(HORAS[dd][0])}`; }
  }
  $('#relHora').textContent = n.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  $('#relSub').textContent = sub;
  const rs = $('#relStatus'); rs.classList.toggle('fechado', !aberto); rs.querySelector('span').textContent = aberto ? 'Aberto agora' : 'Fechado agora';
  $('.status').classList.toggle('fechado', !aberto);
  $('#stTexto').textContent = aberto ? 'Aberto agora' : 'Fechado · ' + sub.toLowerCase();
  $$('#horarios li').forEach(li => li.classList.toggle('hoje', +li.dataset.d === d));
}
relogio(); setInterval(relogio, 30000);
// duplica a faixa para o loop contínuo
const tr = $('.status-trilho'); tr.appendChild(tr.firstElementChild.cloneNode(true)); tr.lastElementChild.setAttribute('aria-hidden', 'true');

/* ---------- cardápio ---------- */
const grade = $('#grade');
function pintaGrade(cat) {
  grade.innerHTML = ITENS.filter(i => i.cat === cat).map((i, n) => `
    <article class="card${i.escuro ? ' escuro' : ''}" style="--cc:${i.cor};--n:${n}" data-id="${i.id}" tabindex="0" role="button" aria-label="${i.nome}, ${brl(i.preco)}">
      <div class="c-img"><img src="${IMG(i.id)}" alt="" loading="lazy" decoding="async"></div>
      <h3>${i.nome}</h3><p>${i.desc}</p>
      <div class="c-pe"><span class="c-preco">${brl(i.preco)}</span><span class="mais" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span></div>
    </article>`).join('');
}
$$('.abas button').forEach(b => b.addEventListener('click', () => {
  $$('.abas button').forEach(x => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
  pintaGrade(b.dataset.cat);
}));
pintaGrade('carne');
grade.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) abreFolha(c.dataset.id, c.querySelector('img')); });
grade.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.card')) { e.preventDefault(); abreFolha(e.target.dataset.id, e.target.querySelector('img')); } });

/* ---------- folha de adicionais ---------- */
const folha = $('#folha');
let fItem = null, fQtd = 1, fOrigem = null;
function abreFolha(id, origem) {
  fItem = porId[id]; fQtd = 1; fOrigem = origem;
  $('#fImgWrap').style.setProperty('--cc', fItem.cor);
  $('#fImg').src = IMG(id); $('#fNome').textContent = fItem.nome; $('#fDesc').textContent = fItem.desc;
  $('#fObs').value = '';
  $('#fExtras').innerHTML = LANCHE(fItem) ? `<div class="grupo"><b>Adicionais <small>opcional</small></b>${EXTRAS.map(x => `<label class="opc"><span>${x.nome}</span><em>+ ${brl(x.preco)}</em><input type="checkbox" value="${x.id}"></label>`).join('')}</div>` : '';
  $('#fQtd').textContent = 1; totalFolha();
  veu.hidden = false; folha.show(); document.body.classList.add('travado');
  $('.fechar', folha).focus({ preventScroll: true });
}
function fechaFolha() { if (!folha.open) return; folha.close(); if (!gaveta.classList.contains('aberta')) { veu.hidden = true; document.body.classList.remove('travado'); } }
const extrasSel = () => $$('#fExtras input:checked').map(i => EXTRAS.find(x => x.id === i.value));
function totalFolha() { const u = fItem.preco + extrasSel().reduce((s, x) => s + x.preco, 0); $('#fTotal').textContent = '· ' + brl(u * fQtd); return u; }
$('#fExtras').addEventListener('change', totalFolha);
$$('.qtd button', folha).forEach(b => b.addEventListener('click', () => { fQtd = Math.max(1, fQtd + +b.dataset.q); $('#fQtd').textContent = fQtd; totalFolha(); }));
$('[data-fecha]', folha).addEventListener('click', fechaFolha);
$('#fAdd').addEventListener('click', () => {
  const ex = extrasSel(), obs = $('#fObs').value.trim();
  const det = [...ex.map(x => '+' + x.nome.replace(' extra', '').toLowerCase()), obs].filter(Boolean).join(', ');
  addSacola({ id: fItem.id, nome: fItem.nome, img: fItem.id, preco: totalFolha(), qtd: fQtd, extras: ex.map(x => x.id), obs, det });
  const origem = $('#fImg');
  voa(origem, $('#abreSacola'), IMG(fItem.id), 40);
  fechaFolha(); aviso(`${fItem.nome} na sacola`);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { fechaFolha(); fechaSacola(); fechaBusca(); fechaMenu(); } });

/* ---------- busca ---------- */
const busca = $('#busca'), bIn = $('#buscaInput');
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function abreBusca() { busca.hidden = false; bIn.value = ''; pintaBusca(); setTimeout(() => bIn.focus(), 30); document.body.classList.add('travado'); }
function fechaBusca() { if (busca.hidden) return; busca.hidden = true; document.body.classList.remove('travado'); }
function pintaBusca() {
  const q = norm(bIn.value.trim());
  const r = ITENS.filter(i => !q || norm(i.nome + ' ' + i.desc).includes(q));
  $('#buscaRes').innerHTML = r.length ? r.map((i, n) => `<button data-id="${i.id}" style="animation-delay:${n * 25}ms"><img src="${IMG(i.id)}" alt="" loading="lazy"><span><b>${i.nome}</b><small>${brl(i.preco)}</small></span></button>`).join('') : '<p class="nada">Nada encontrado. Tente "bacon" ou "batata".</p>';
}
$('#abreBusca').addEventListener('click', abreBusca);
$('[data-fecha-busca]').addEventListener('click', fechaBusca);
busca.addEventListener('click', e => { if (e.target === busca) fechaBusca(); });
bIn.addEventListener('input', pintaBusca);
$('#buscaRes').addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (!b) return; fechaBusca(); abreFolha(b.dataset.id, b.querySelector('img')); });

/* ---------- menu celular / nav ---------- */
const menu = $('#menuCel'), bMenu = $('#abreMenu');
function fechaMenu() { menu.hidden = true; bMenu.setAttribute('aria-expanded', 'false'); }
bMenu.addEventListener('click', () => { const ab = menu.hidden; menu.hidden = !ab; bMenu.setAttribute('aria-expanded', ab); });
menu.addEventListener('click', e => { if (e.target.closest('a')) fechaMenu(); });
const nav = $('#nav');
addEventListener('scroll', () => nav.classList.toggle('solida', scrollY > innerHeight * .8), { passive: true });

/* ---------- MONTE SEU COMBO ---------- */
const combo = { lanche: null, batata: null, bebida: null };
const LANCHES = ITENS.filter(LANCHE);
const esteira = $('#esteira');
esteira.innerHTML = LANCHES.map(i => `<button data-id="${i.id}" aria-pressed="false"><img src="${IMG(i.id)}" alt="" loading="lazy"><span>${i.nome}</span></button>`).join('');
const heroi = $('#heroi'), heroiImg = $('#heroiImg');
/* ----- transição: fogo grafite (arte gerada no Kling) sobe da base da tela, cobre e volta (~1s) ----- */
const fogoEl = $('#fogo');
new IntersectionObserver((es, o) => {
  if (!es[0].isIntersecting) return;
  $$('img', fogoEl).forEach(im => { im.decoding = 'async'; im.src = IMG('fogo'); });
  o.disconnect();
}, { rootMargin: '600px' }).observe($('#combo'));
// noPico: troca a etapa por baixo no momento em que o fogo cobre a tela
function fogo(noPico) {
  return new Promise(res => {
    if (reduz) { noPico(); return res(); }
    const SOBE = 420, SEGURA = 140, DESCE = 440, T = SOBE + SEGURA + DESCE;
    fogoEl.classList.add('on');
    const a = fogoEl.animate([
      { transform: 'translateY(105%)', easing: 'cubic-bezier(.2,.9,.3,1.05)' },
      { transform: 'translateY(0)', offset: SOBE / T },
      { transform: 'translateY(0)', offset: (SOBE + SEGURA) / T, easing: 'cubic-bezier(.6,0,.8,.4)' },
      { transform: 'translateY(105%)' },
    ], { duration: T, fill: 'forwards' });
    // chamas tremendo (camada de trás espelhada, defasada)
    $('.fogo-frente', fogoEl).animate([{ transform: 'scaleY(1) skewX(0)' }, { transform: 'scaleY(1.05) skewX(-1.5deg)' }, { transform: 'scaleY(.98) skewX(1deg)' }], { duration: 220, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    $('.fogo-tras', fogoEl).animate([{ transform: 'scaleX(-1) scaleY(1)' }, { transform: 'scaleX(-1) scaleY(1.08) skewX(2deg)' }], { duration: 260, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    setTimeout(noPico, SOBE + 40);
    a.onfinish = () => {
      fogoEl.classList.remove('on'); a.cancel();
      $$('img', fogoEl).forEach(im => im.getAnimations().forEach(x => x.cancel()));
      res();
    };
  });
}


/* ingredientes que voam para trás do lanche escolhido */
const ING = { pt:'c-pao-topo', pb:'c-picles', ca:'c-carne', ch:'c-cheddar', ce:'c-cebola', pi:'c-pao-base', ba:'#1', al:'#0', to:'#12', cr:'#3', ov:'#8', pp:'#9', cc:'#4', ck:'#2', fr:'#5', ja:'#7', re:'#10', gb:'#6', ru:'#11' };
const VOO = {
  'smash-duplo': ['pt','ca','ch','ce','ca','pb'],
  'bacon-duplo': ['pt','ba','ch','cr','ca','al'],
  'cheeseburger': ['pt','ca','ch','pi','pb'],
  'salada': ['pt','al','to','cr','ca','ch'],
  'egg-burger': ['pt','ov','ba','ca','ch'],
  'cheddar-melt': ['pp','cc','ck','ca','ca'],
  'frango-crocante': ['pt','fr','al','to','pb'],
  'frango-picante': ['pt','ja','re','fr','pi'],
  'chicken-cheddar': ['pt','fr','cc','ba','al','to'],
  'veggie': ['pt','ru','to','gb','ru'],
};
// x%, y%, giro, largura relativa
const SLOTS = [[17,24,-14,1.05],[83,22,12,1],[10,64,9,.9],[90,62,-10,.95],[28,90,-6,.8],[72,90,7,.85]];
const voo = $('#voo');
let vooTimer;
function voaIngr(id) {
  const velhos = $$('.vi', voo);
  velhos.forEach(v => { v.classList.remove('on'); v.classList.add('sai'); });
  clearTimeout(vooTimer);
  vooTimer = setTimeout(() => velhos.forEach(v => v.remove()), 400);
  const lista = VOO[id] || [];
  const cel = innerWidth < 760;
  const base = cel ? 74 : Math.min(205, innerWidth * .14);
  lista.forEach((k, i) => {
    const [x, y, r, s] = SLOTS[i];
    const el = document.createElement('div');
    el.className = 'vi ini';
    el.style.cssText = `--x:${cel ? 8 + (x - 10) * .84 : 50 + (x - 50) * .56}%;--y:${y}%;--r:${r}deg;--w:${Math.round(base * s)}px;--dx:${(50 - x) * 4}px;--dy:${(50 - y) * 2.2}px;--d:${180 + i * 70}ms;--d2:${-i * .7}s;--t:${2.6 + (i % 3) * .5}s`;
    const src = ING[k];
    el.innerHTML = src[0] === '#'
      ? `<i class="vs" style="background-position:${(+src.slice(1) % 4) * 33.333}% ${Math.floor(+src.slice(1) / 4) * 33.333}%"></i>`
      : `<img src="${IMG(src)}" alt="" decoding="async">`;
    voo.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.remove('ini'); el.classList.add('on'); }));
  });
}

/* ver o lanche antes de escolher */
let previa = null;
const btnIngr = $('#btnIngr'), ingr = $('#ingr'), bandeja = $('#bandeja'), comboSel = $('#comboSel');
function pintaIngr() {
  if (!previa) return;
  $('#ingrNome').textContent = previa.nome;
  $('#ingrLista').innerHTML = (INGREDIENTES[previa.id] || []).map((t, i) => `<li style="--i:${i}">${t}</li>`).join('');
}
function abreIngr(v) {
  ingr.classList.toggle('aberto', v); ingr.setAttribute('aria-hidden', v ? 'false' : 'true');
  btnIngr.setAttribute('aria-expanded', v ? 'true' : 'false');
  if (v) { pintaIngr(); const lis = $$('li', ingr); lis.forEach(l => { l.style.animation = 'none'; void l.offsetWidth; l.style.animation = ''; }); }
}
btnIngr.addEventListener('click', () => abreIngr(!ingr.classList.contains('aberto')));
$('#ingrFecha').addEventListener('click', () => abreIngr(false));
function mostraLanche(id) {
  const it = porId[id]; previa = it;
  $$('button', esteira).forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id ? 'true' : 'false'));
  heroiImg.src = IMG(id); heroi.classList.add('tem', 'boia');
  voaIngr(id);
  heroi.classList.remove('troca'); void heroi.offsetWidth; heroi.classList.add('troca');
  $('#heroiNome').textContent = it.nome;
  $('#heroiPreco').textContent = brl(it.preco);
  btnIngr.hidden = false;
  if (ingr.classList.contains('aberto')) abreIngr(true);
  const jaEscolhido = combo.lanche && combo.lanche.id === id;
  comboSel.hidden = jaEscolhido; bandeja.classList.toggle('previa', !jaEscolhido);
}
async function escolheLanche(id) {
  const it = porId[id];
  combo.lanche = it;
  abreIngr(false);
  comboSel.hidden = true; bandeja.classList.remove('previa');
  const s = $('.slot[data-slot=lanche]');
  s.innerHTML = `<img src="${IMG(id)}" alt="${it.nome}">`; s.classList.add('cheio');
  totalCombo();
  await fogo(() => irPasso(1, true));
}
comboSel.addEventListener('click', () => { if (previa) escolheLanche(previa.id); });
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { if (!previa && !combo.lanche) mostraLanche('smash-duplo'); o.disconnect(); } }, { threshold: .35 }).observe($('#palco'));

esteira.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (b) mostraLanche(b.dataset.id); });

function montaFlutuantes(el, ids, tipo) {
  const alturas = { 'batata-p': '50%', 'batata-m': '72%', 'batata-g': '74%', 'onion-rings': '56%', 'lata-cola': '70%', 'lata-azul': '70%', 'lata-guarana': '70%', 'lata-sprite': '70%', 'milkshake': '86%' };
  el.innerHTML = ids.map((id, n) => {
    const it = porId[id];
    return `<button class="flut" data-id="${id}" style="--d:${-n * .9}s;--t:${3.6 + n * .5}s;--rz:${n % 2 ? -2 : 2}deg;--h:${alturas[id] || '70%'}" aria-label="${it.nome}, ${brl(it.preco)}">
      <span class="f-obj"><img src="${IMG(id)}" alt="" loading="lazy"></span><span class="f-sombra"></span>
      <span class="f-rot">${it.nome.replace(' lata', '')}</span><span class="f-preco">${brl(it.preco)}</span></button>`;
  }).join('');
  el.addEventListener('click', e => {
    const b = e.target.closest('.flut'); if (!b) return;
    const id = b.dataset.id;
    combo[tipo] = porId[id];
    el.classList.add('escolheu');
    $$('.flut', el).forEach(x => x.classList.toggle('sel', x === b));
    enche(tipo, id, b.querySelector('img'));
    setTimeout(() => { if (tipo === 'batata' && !combo.bebida) irPasso(2, true); }, celular() ? 950 : 1300);
  });
}
montaFlutuantes($('#fBatatas'), ['batata-p', 'batata-m', 'batata-g'], 'batata');
montaFlutuantes($('#fBebidas'), ['lata-cola', 'lata-azul', 'lata-guarana', 'lata-sprite', 'milkshake'], 'bebida');

function enche(slot, id, origem) {
  const s = $(`.slot[data-slot=${slot}]`);
  voa(origem, s, IMG(id), 44).then(() => {
    s.innerHTML = `<img src="${IMG(id)}" alt="${porId[id].nome}">`;
    s.classList.add('cheio'); s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop');
  });
  totalCombo();
}
function totalCombo() {
  const { lanche, batata, bebida } = combo;
  const soma = [lanche, batata, bebida].reduce((s, x) => s + (x ? x.preco : 0), 0);
  const completo = lanche && batata && bebida;
  $('#comboTotal').textContent = brl(completo ? soma - DESC_COMBO : soma);
  $('#comboAdd').disabled = !lanche;
  $('#comboAdd').textContent = completo ? 'Adicionar' : lanche ? 'Só o lanche' : 'Adicionar';
  $$('.passos button').forEach((b, i) => b.classList.toggle('feito', !![lanche, batata, bebida][i]));
}
let passo = 0;
function irPasso(p, frente) {
  if (p === passo) return;
  if (p !== 0) abreIngr(false);
  const etapas = $$('.etapa');
  etapas[passo].classList.remove('ativa', 'frente');
  etapas[p].classList.remove('frente');
  if (frente && !reduz) { void etapas[p].offsetWidth; etapas[p].classList.add('frente'); }
  etapas[p].classList.add('ativa');
  $$('.passos button').forEach((b, i) => b.setAttribute('aria-selected', i === p ? 'true' : 'false'));
  passo = p;
}
$$('.passos button').forEach(b => b.addEventListener('click', () => irPasso(+b.dataset.passo)));
$('#comboAdd').addEventListener('click', () => {
  const { lanche, batata, bebida } = combo; if (!lanche) return;
  const destino = $('#abreSacola');
  $$('.slot.cheio img').forEach((im, i) => setTimeout(() => voa(im, destino, im.src, 30), i * 110));
  if (batata && bebida) addCombo(lanche, batata, bebida);
  else { addSacola({ id: lanche.id, nome: lanche.nome, img: lanche.id, preco: lanche.preco, qtd: 1 }); if (batata) addSacola({ id: batata.id, nome: batata.nome, img: batata.id, preco: batata.preco, qtd: 1 }); if (bebida) addSacola({ id: bebida.id, nome: bebida.nome, img: bebida.id, preco: bebida.preco, qtd: 1 }); }
  aviso(batata && bebida ? `Combo ${lanche.nome} na sacola` : `${lanche.nome} na sacola`);
  // zera
  setTimeout(() => {
    combo.lanche = combo.batata = combo.bebida = null;
    $$('.slot').forEach(s => { s.classList.remove('cheio'); s.innerHTML = `<em>${s.dataset.slot[0].toUpperCase() + s.dataset.slot.slice(1)}</em>`; });
    $$('.flutuantes').forEach(f => { f.classList.remove('escolheu'); $$('.flut', f).forEach(x => x.classList.remove('sel')); });
    $$('button', esteira).forEach(b => b.setAttribute('aria-pressed', 'false'));
    voaIngr(null); heroi.classList.remove('tem', 'boia'); $('#heroiNome').textContent = 'Escolha seu lanche'; $('#heroiPreco').textContent = 'Toque em um lanche abaixo para ver';
    previa = null; btnIngr.hidden = true; abreIngr(false); comboSel.hidden = true; bandeja.classList.remove('previa');
    totalCombo(); irPasso(0);
  }, 500);
});
// "Monte o combo" no hero já leva o lanche escolhido
$$('[data-combo]').forEach(a => a.addEventListener('click', () => {
  const id = a.dataset.combo;
  setTimeout(() => { irPasso(0); mostraLanche(id); }, 650);
}));
totalCombo();

/* ---------- anatomia (scroll) ---------- */
const ana = $('#anatomia'), figs = $$('#pilha figure');
const larg = ['92%', '84%', '80%', '96%', '92%', '96%', '84%'];
figs.forEach((f, i) => f.style.setProperty('--w', larg[i]));
let anaRaf = 0;
function anatomia() {
  anaRaf = 0;
  const r = ana.getBoundingClientRect(), tot = r.height - innerHeight;
  const p = Math.min(1, Math.max(0, -r.top / tot));
  const abre = Math.min(1, p / .7), e = 1 - Math.pow(1 - abre, 3);
  const pilha = $('#pilha'), pilhaH = pilha.clientHeight, pilhaW = pilha.clientWidth;
  const junto = pilhaW * .07, aberto = Math.min(pilhaW * .27, pilhaH * .125);
  const n = figs.length, meio = (n - 1) / 2;
  figs.forEach((f, i) => {
    const y = (i - meio) * (junto + (aberto - junto) * e);
    f.style.setProperty('--y', y.toFixed(1) + 'px');
    f.style.setProperty('--o', Math.max(0, Math.min(1, (e - .55) * 3 - i * .08)).toFixed(2));
    f.style.zIndex = n - i;
  });
}
addEventListener('scroll', () => { if (!anaRaf) anaRaf = requestAnimationFrame(anatomia); }, { passive: true });
addEventListener('resize', anatomia);
anatomia();

/* ---------- clube ---------- */
const carimbos = $('.carimbos');
carimbos.innerHTML = Array.from({ length: 10 }, (_, i) => i < 7 ? `<span class="carimbo ok" style="--n:${i}"></span>` : i === 9 ? '<span class="carimbo gratis">GRÁ<br>TIS</span>' : '<span class="carimbo"></span>').join('');
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { $('#cartao').classList.add('carimbando'); o.disconnect(); } }, { threshold: .5 }).observe($('#cartao'));

pintaSacola();
})();
