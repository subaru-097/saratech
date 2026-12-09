/* Nuvem — dados de sabores, cartão de sabor, estado do "monte o seu" e troca de página.
   Usado pela home (index.html) e pela página de todos os sabores (sabores.html). */
(() => {
'use strict';
const IMG = n => `assets/img/${n}.webp`;
const brl = v => 'R$ ' + v.toFixed(2).replace('.', ',');
const BOLA = 8;          // preço fixo por bola
const MAX_BOLAS = 9;
const CATS = { fruta: 'Fruta', cremoso: 'Cremoso', especial: 'Especial' };
// onde vai o sorvete: casquinha, milkshake (até 2 sabores) ou pote
const BASES = [
  { id: 'casquinha', nome: 'Casquinha', tam: '', max: 2, preco: 0, img: 'casquinha', ratio: 273 / 520, tipo: 'casq' },
  { id: 'shake-300', nome: 'Milkshake 300 ml', tam: '300 ml', max: 2, preco: 5, img: 'copo', ratio: 560 / 760, tipo: 'shake', alt: .52 },
  { id: 'shake-500', nome: 'Milkshake 500 ml', tam: '500 ml', max: 2, preco: 7, img: 'copo', ratio: 560 / 760, tipo: 'shake', alt: .62 },
  { id: 'shake-800', nome: 'Milkshake 800 ml', tam: '800 ml', max: 2, preco: 9, img: 'copo', ratio: 560 / 760, tipo: 'shake', alt: .72 },
  { id: 'pote-500', nome: 'Pote 500 ml', tam: '500 ml', max: 4, preco: 0, img: 'pote-500', ratio: 380 / 424, tipo: 'pote', alt: .5 },
  { id: 'pote-1l', nome: 'Pote 1 litro', tam: '1 litro', max: 6, preco: 0, img: 'pote-1l', ratio: 436 / 500, tipo: 'pote', alt: .6 },
  { id: 'pote-15l', nome: 'Pote 1,5 litro', tam: '1,5 litro', max: 9, preco: 0, img: 'pote-15l', ratio: 474 / 568, tipo: 'pote', alt: .7 },
];
const TIPOS = [{ tipo: 'casq', nome: 'Casquinha', img: 'casquinha' }, { tipo: 'shake', nome: 'Milkshake', img: 'copo' }, { tipo: 'pote', nome: 'Pote', img: 'pote-1l' }];
const baseDe = id => BASES.find(b => b.id === id) || BASES[0];

// destaque: true = aparece na home
const SABORES = [
  ['morango', 'Morango', 'fruta', 'Fruta inteira, cor de verão.', '#f0386b', 1],
  ['pistache', 'Pistache', 'especial', 'Pistache torrado na casa.', '#5c9d2a', 1],
  ['chocolate', 'Chocolate', 'cremoso', 'Cacau 70%, bem intenso.', '#7a3416', 1],
  ['doce', 'Doce de leite', 'cremoso', 'Doce de leite de panela.', '#d9770f', 1],
  ['maracuja', 'Maracujá', 'fruta', 'Polpa com sementes, azedinho.', '#e3a300', 1],
  ['mirtilo', 'Mirtilo', 'fruta', 'Mirtilo com fundo de iogurte.', '#6a37d8', 1],
  ['cookies', 'Cookies', 'especial', 'Creme com pedaços de cookie.', '#4a3428', 1],
  ['framboesa', 'Framboesa', 'fruta', 'Framboesa intensa, cor de rubi.', '#d21f5b', 1],
  ['limao', 'Limão siciliano', 'fruta', 'Refrescante e azedinho.', '#c9a800', 0],
  ['manga', 'Manga', 'fruta', 'Manga madura e doce.', '#f28a12', 0],
  ['baunilha', 'Baunilha', 'cremoso', 'Clássica, com pontinhos da fava.', '#b8863b', 0],
  ['coco', 'Coco', 'cremoso', 'Coco ralado e leite de coco.', '#3a8fb7', 0],
  ['flocos', 'Flocos', 'cremoso', 'Creme com raspas de chocolate.', '#6b4a3a', 0],
  ['menta', 'Menta', 'especial', 'Menta com lascas de chocolate.', '#1f9c80', 0],
  ['cafe', 'Café', 'especial', 'Café coado, para depois do almoço.', '#8a5a3c', 0],
  ['avela', 'Avelã', 'especial', 'Avelã tostada e crocante.', '#a8682e', 0],
].map(([id, nome, cat, desc, cor, destaque]) => ({ id, nome, cat, desc, cor, destaque: !!destaque, img: 'b-' + id }));
const porId = id => SABORES.find(s => s.id === id);

const cartao = (s, i = 0) => `
<article class="sab" data-id="${s.id}" data-cat="${s.cat}" style="--c:${s.cor};--i:${i}">
  <span class="sab-cat">${CATS[s.cat]}</span>
  <span class="sab-qt" aria-hidden="true"></span>
  <span class="sab-luz" aria-hidden="true"></span>
  <img class="sab-img" src="${IMG(s.img)}" alt="" loading="lazy" width="420" height="416">
  <h3 class="sab-nome">${s.nome}</h3>
  <p class="sab-desc">${s.desc}</p>
  <div class="sab-acao">
    <button class="sab-menos" type="button" aria-label="Tirar uma bola de ${s.nome}"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
    <button class="sab-add" type="button" aria-label="Adicionar uma bola de ${s.nome}"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg><span>Adicionar</span></button>
  </div>
</article>`;

/* estado compartilhado entre as páginas */
const CHAVE = 'nuvem-monte';
function carrega() {
  try {
    const e = JSON.parse(localStorage.getItem(CHAVE) || 'null');
    if (e && Array.isArray(e.bolas)) return { base: baseDe(e.base).id, bolas: e.bolas.filter(porId).slice(0, baseDe(e.base).max), cobs: Array.isArray(e.cobs) ? e.cobs : [], calda: typeof e.calda === 'string' ? e.calda : '' };
  } catch {}
  return { base: 'casquinha', bolas: [], cobs: [], calda: '' };
}
const salva = e => { try { localStorage.setItem(CHAVE, JSON.stringify(e)); } catch {} };

/* troca de página animada */
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
function cortina() {
  let c = document.querySelector('.troca-pag');
  if (c) return c;
  c = document.createElement('div'); c.className = 'troca-pag'; c.setAttribute('aria-hidden', 'true');
  c.innerHTML = `<div class="tp-bolas">${['morango', 'pistache', 'maracuja', 'mirtilo', 'chocolate'].map((id, i) => `<img src="${IMG('b-' + id)}" alt="" style="--k:${i}">`).join('')}</div>
    <p class="tp-txt">nuvem<em>sabores</em></p>`;
  document.body.appendChild(c); return c;
}
function vaiPara(href, x, y, cor = '#f2416e') {
  if (reduz) { location.href = href; return; }
  const c = cortina();
  c.style.setProperty('--tx', x + 'px'); c.style.setProperty('--ty', y + 'px'); c.style.setProperty('--tc', cor);
  c.classList.remove('saindo'); void c.offsetWidth; c.classList.add('entrando');
  try { sessionStorage.setItem('nuvem-troca', cor); } catch {}
  setTimeout(() => { location.href = href; }, 820);
}
function chegada() {
  let cor = null; try { cor = sessionStorage.getItem('nuvem-troca'); sessionStorage.removeItem('nuvem-troca'); } catch {}
  if (!cor || reduz) return;
  const c = cortina(); c.style.setProperty('--tc', cor);
  c.classList.add('cheio'); void c.offsetWidth;
  requestAnimationFrame(() => setTimeout(() => { c.classList.add('saindo'); c.classList.remove('cheio'); setTimeout(() => c.classList.remove('saindo'), 900); }, 120));
}
addEventListener('pageshow', e => { if (e.persisted) document.querySelectorAll('.troca-pag').forEach(c => c.className = 'troca-pag'); });
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-troca]'); if (!a || e.metaKey || e.ctrlKey) return;
  e.preventDefault(); const r = a.getBoundingClientRect();
  vaiPara(a.href, r.left + r.width / 2, r.top + r.height / 2, a.dataset.troca || '#f2416e');
});
chegada();

window.NUVEM = { IMG, brl, BOLA, MAX_BOLAS, CATS, SABORES, BASES, TIPOS, baseDe, porId, cartao, carrega, salva, vaiPara };

/* ---------- página "todos os sabores" ---------- */
if (!document.body.classList.contains('pag-sabores')) return;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const est = carrega();
const grade = $('#todos');
grade.innerHTML = SABORES.map((s, i) => cartao(s, i)).join('');
$('#ctTodos').textContent = SABORES.length;
const contaCat = c => SABORES.filter(s => s.cat === c).length;
$$('.filtro[data-cat]').forEach(f => { const c = f.dataset.cat; f.querySelector('small').textContent = c === 'todos' ? SABORES.length : contaCat(c); });

let base = baseDe(est.base);
const sbbTipos = $('#sbbTipos'), sbbTam = $('#sbbTam');
sbbTipos.innerHTML = TIPOS.map(t => `<button class="sbb" data-tipo="${t.tipo}" aria-pressed="false"><img src="${IMG(t.img)}" alt=""><span><b>${t.nome}</b><small></small></span></button>`).join('');
function pintaBase(abrir) {
  $$('.sbb', sbbTipos).forEach(b => { const on = b.dataset.tipo === base.tipo; b.setAttribute('aria-pressed', on); b.querySelector('small').textContent = on ? (base.tam ? base.tam + ' · ' : '') + (base.tipo === 'shake' ? 'até 2 sabores' : `até ${base.max} bolas`) : (b.dataset.tipo === 'casq' ? 'até 2 bolas' : 'escolha o tamanho'); });
  const ops = BASES.filter(b => b.tipo === base.tipo && b.tam);
  sbbTam.innerHTML = ops.map((b, i) => `<button class="sbt" data-id="${b.id}" aria-pressed="${b.id === base.id}" style="--i:${i}"><img src="${IMG(b.img)}" alt="" style="height:${18 + i * 6}px">${b.tam}<small>${b.tipo === 'shake' ? '+R$ ' + b.preco : b.max + ' bolas'}</small></button>`).join('');
  sbbTam.classList.toggle('on', ops.length > 0);
  if (abrir) { sbbTam.classList.remove('abre'); void sbbTam.offsetWidth; sbbTam.classList.add('abre'); }
}
function poeBase(nova) {
  base = nova; est.base = nova.id;
  if (est.bolas.length > nova.max) { est.bolas = est.bolas.slice(0, nova.max); avisa(`${nova.nome}: ficaram ${nova.max} ${nova.tipo === 'shake' ? 'sabores' : 'bolas'}`); }
  pinta();
}
sbbTipos.addEventListener('click', e => {
  const b = e.target.closest('.sbb'); if (!b) return;
  const t = b.dataset.tipo; if (t === base.tipo) return;
  poeBase(t === 'casq' ? BASES[0] : BASES.find(x => x.tipo === t && x.id.endsWith(t === 'shake' ? '500' : '1l')));
  pintaBase(true);
});
sbbTam.addEventListener('click', e => { const b = e.target.closest('.sbt'); if (!b) return; poeBase(baseDe(b.dataset.id)); pintaBase(); });
function pinta() {
  $$('.sab', grade).forEach(el => {
    const q = est.bolas.filter(b => b === el.dataset.id).length;
    el.classList.toggle('tem', q > 0); el.querySelector('.sab-qt').textContent = q ? q + '×' : '';
  });
  const n = est.bolas.length, b = $('#sbBarra');
  b.classList.toggle('vazia', !n);
  $('#sbBolas').innerHTML = est.bolas.slice(-4).map(id => `<img src="${IMG('b-' + id)}" alt="">`).join('') || '<i></i>';
  $('#sbTxt').innerHTML = `<b>${base.nome}</b> · ${n}/${base.max}${n ? ' · ' + brl(base.preco + n * BOLA) : ''}`;
  salva(est);
}
grade.addEventListener('click', e => {
  const card = e.target.closest('.sab'); if (!card) return;
  const id = card.dataset.id;
  if (e.target.closest('.sab-menos')) { const i = est.bolas.lastIndexOf(id); if (i > -1) est.bolas.splice(i, 1); pinta(); return; }
  if (est.bolas.length >= base.max) { avisa(base.tipo === 'shake' ? 'Milkshake: no máximo 2 sabores' : `${base.nome} cheio: até ${base.max} bolas`); return; }
  est.bolas.push(id); voa(card); pinta();
  card.classList.remove('pulo'); void card.offsetWidth; card.classList.add('pulo');
});
function voa(card) {
  if (reduz) return;
  const im = card.querySelector('.sab-img'), r = im.getBoundingClientRect(), alvo = $('#sbBolas').getBoundingClientRect();
  const c = im.cloneNode(); c.className = 'voa';
  Object.assign(c.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px' });
  document.body.appendChild(c);
  requestAnimationFrame(() => { c.style.transform = `translate(${alvo.left + alvo.width / 2 - r.left - r.width / 2}px,${alvo.top + alvo.height / 2 - r.top - r.height / 2}px) scale(.16)`; c.style.opacity = '.6'; });
  setTimeout(() => c.remove(), 700);
}
let tAv; function avisa(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(tAv); tAv = setTimeout(() => a.classList.remove('on'), 2200); }
$$('.filtro').forEach(f => f.addEventListener('click', () => {
  $$('.filtro').forEach(x => x.setAttribute('aria-pressed', x === f ? 'true' : 'false'));
  const c = f.dataset.cat; let k = 0;
  $$('.sab', grade).forEach(el => { const mostra = c === 'todos' || el.dataset.cat === c; el.hidden = !mostra; if (mostra) { el.style.setProperty('--i', k++); el.classList.remove('surge'); void el.offsetWidth; el.classList.add('surge'); } });
}));
$('#sbFinal').addEventListener('click', e => {
  e.preventDefault(); if (!est.bolas.length) { avisa('Escolha pelo menos uma bola'); return; }
  const r = e.currentTarget.getBoundingClientRect(); vaiPara('index.html#monte', r.left + r.width / 2, r.top + r.height / 2);
});
pintaBase(); pinta();
})();
