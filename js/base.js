// Relatividad especial · base común: utilidades, dibujo y armazón de la página.
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const INK = '#14212d', MUT = '#4a5b68', GR = '#8a98a4', NAR = '#a84a00', AZ = '#005a80', VER = '#17663f', CLA = '#c9d6e0', AMB = '#ffd27a', CIAN = '#7fe3fb', BLA = '#e8f0f6', ORO = '#8a5a00';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const suave = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- física y números ---------- */
const C = 0.299792458;                 // c en m/ns (y en km/μs · 1000)
const gam = b => 1 / Math.sqrt(1 - b * b);
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup = n => String(n).replace(/-/g, '⁻').replace(/\d/g, d => SUPS[d]);
const nf = (x, d = 0) => (Object.is(+x.toFixed(d), -0) ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
const miles = n => { const s = String(Math.round(Math.abs(n))); return (n < 0 ? '−' : '') + (s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : s); };
function sci(x, d = 2) { if (!x) return '0'; let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(d) >= 10) { m /= 10; e++; } return nf(m, d) + ' · 10' + sup(e); }
// velocidad como fracción de c, con los nueves que hagan falta para que no se redondee a c
function bc(b, d = 2) { if (b >= 1 - 5 * 10 ** -(d + 1) && b < 1) d = Math.min(10, Math.ceil(-Math.log10(1 - b)) + 1); return nf(b, d) + ' · c'; }
// factor de cámara lenta: una cifra significativa
function factorTxt(f) { const e = Math.floor(Math.log10(f)); let m = Math.round(f / 10 ** e), ee = e; if (m >= 10) { m = 1; ee++; } return (m == 1 ? '' : m + ' · ') + '10' + sup(ee) + ' veces'; }

/* ---------- dibujo ---------- */
const DEFS = `
<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9" stop-opacity="1"/><stop offset=".3" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<radialGradient id="glowc" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e9fbff" stop-opacity="1"/><stop offset=".35" stop-color="#5fd6f5" stop-opacity=".55"/><stop offset="1" stop-color="#35c3e6" stop-opacity="0"/></radialGradient>
<radialGradient id="glowr" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd0d8" stop-opacity=".9"/><stop offset=".4" stop-color="#ff5d7a" stop-opacity=".4"/><stop offset="1" stop-color="#ff5d7a" stop-opacity="0"/></radialGradient>
<radialGradient id="visf" cx="50%" cy="40%" r="90%"><stop offset="0" stop-color="#182b3d"/><stop offset=".8" stop-color="#0a131c"/></radialGradient>
<linearGradient id="acero" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe7ee"/><stop offset=".45" stop-color="#8c99a5"/><stop offset="1" stop-color="#3d4852"/></linearGradient>
<linearGradient id="acerov" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4b5863"/><stop offset=".35" stop-color="#c3ced7"/><stop offset=".6" stop-color="#8c99a5"/><stop offset="1" stop-color="#333d46"/></linearGradient>
<linearGradient id="espejo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6f8596"/><stop offset=".3" stop-color="#f4fbff"/><stop offset=".55" stop-color="#a9c3d4"/><stop offset=".8" stop-color="#eaf6fd"/><stop offset="1" stop-color="#5f7586"/></linearGradient>
<linearGradient id="vidrio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff" stop-opacity=".22"/><stop offset=".5" stop-color="#7fb8dc" stop-opacity=".07"/><stop offset="1" stop-color="#bfe6ff" stop-opacity=".16"/></linearGradient>
<linearGradient id="casco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef4f8"/><stop offset=".5" stop-color="#a9b8c4"/><stop offset="1" stop-color="#4c5a66"/></linearGradient>
<linearGradient id="laton" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1d58a"/><stop offset=".5" stop-color="#c79a3a"/><stop offset="1" stop-color="#7d5a14"/></linearGradient>
<linearGradient id="latonv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a651a"/><stop offset=".4" stop-color="#f1d58a"/><stop offset="1" stop-color="#8a651a"/></linearGradient>
<linearGradient id="anden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a59"/><stop offset=".12" stop-color="#27343f"/><stop offset="1" stop-color="#121a22"/></linearGradient>
<linearGradient id="haz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd27a" stop-opacity=".15"/><stop offset="1" stop-color="#fff3c4" stop-opacity="1"/></linearGradient>
<linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04070d"/><stop offset=".45" stop-color="#0b1a2e"/><stop offset=".8" stop-color="#1c4268"/><stop offset=".93" stop-color="#3f6d8f"/><stop offset="1" stop-color="#d98f5a"/></linearGradient>
<linearGradient id="monte" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3d4f"/><stop offset="1" stop-color="#0d1620"/></linearGradient>
<radialGradient id="cor" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#ffc2cc"/><stop offset=".45" stop-color="#e8395a"/><stop offset="1" stop-color="#7c0f26"/></radialGradient>
<radialGradient id="tierra" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#9fe0ff"/><stop offset=".5" stop-color="#2f7fc4"/><stop offset="1" stop-color="#0b2a55"/></radialGradient>
<radialGradient id="estrella" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#ffe9b0"/><stop offset=".5" stop-color="#ffb347" stop-opacity=".55"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<radialGradient id="piedra" cx="40%" cy="32%" r="80%"><stop offset="0" stop-color="#77848f"/><stop offset=".6" stop-color="#4a5661"/><stop offset="1" stop-color="#2b343c"/></radialGradient>
<radialGradient id="mercurio" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#dfe7ee"/><stop offset=".5" stop-color="#8c99a5"/><stop offset="1" stop-color="#3d4852"/></radialGradient>
<filter id="som" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity=".45"/></filter>
<filter id="som1" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="1" stdDeviation="1.2" flood-color="#000" flood-opacity=".5"/></filter>
<filter id="blur2"><feGaussianBlur stdDeviation="2"/></filter>
<pattern id="raya" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#33414d"/><rect width="5" height="10" fill="#3d4d5a"/></pattern>
<pattern id="rayac" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#eef2f5"/><rect width="6" height="12" fill="#dde5eb"/></pattern>
` + [['fn', NAR], ['fa', AZ], ['fv', VER], ['fg', GR], ['fy', AMB], ['fi', INK], ['fc', CIAN], ['fw', BLA], ['fb', '#9fc4dc']].map(([i, c]) => `<marker id="${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join('');
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 15}" font-weight="${o.w || 500}" fill="${o.f || INK}" text-anchor="${o.a || 'start'}" ${o.x || ''}>${t}</text>`;
const f1 = x => (+x).toFixed(1);
function estrellas(w, h, n, seed) { const r = rng(seed); let o = ''; for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, s = r(); o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.5 + s * 1.1).toFixed(2)}" fill="#dfeaf5" opacity="${(0.25 + r() * .6).toFixed(2)}"/>`; } return o; }
// píldora de cámara lenta, siempre a la vista
function lenta(x, y, t, pausa, der) {
  const w = t.length * 7.9 + 46; if (der) x = der - w;
  return `<g><rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="#0a131c" fill-opacity=".8" stroke="#4d6477"/>${pausa ? `<path d="M${x + 13} ${y + 8}v12M${x + 19} ${y + 8}v12" stroke="${AMB}" stroke-width="3" stroke-linecap="round"/>` : `<path d="M${x + 12} ${y + 7}l9 7-9 7z" fill="${AMB}"/>`}${T(x + 30, y + 19, t, { f: BLA, w: 550 })}</g>`;
}
function corazon(cx, cy, s) { return `<path transform="translate(${f1(cx)} ${f1(cy)}) scale(${s.toFixed(3)})" d="M0 9C-3 5-12 0-12-7c0-5 4-8 7.5-8 2.3 0 3.8 1.2 4.5 2.6C.7-13.8 2.2-15 4.5-15 8-15 12-12 12-7 12 0 3 5 0 9z" fill="url(#cor)" stroke="#5a0a1b" stroke-width=".5"/>`; }
// reloj de luz: dos espejos con su bastidor
function relojLuz(x, yT, yB, o = {}) {
  const w = o.w || 46;
  return `<g opacity="${o.op || 1}">
 <rect x="${x - w / 2 - 5}" y="${yT - 13}" width="${w + 10}" height="9" rx="2" fill="#2a3640" stroke="#51606c" stroke-width=".8"/>
 <rect x="${x - w / 2}" y="${yT - 5}" width="${w}" height="5" rx="1" fill="url(#espejo)"/>
 <rect x="${x - w / 2}" y="${yB}" width="${w}" height="5" rx="1" fill="url(#espejo)"/>
 <rect x="${x - w / 2 - 5}" y="${yB + 4}" width="${w + 10}" height="9" rx="2" fill="#2a3640" stroke="#51606c" stroke-width=".8"/>
 <line x1="${x - w / 2 - 3}" y1="${yT - 4}" x2="${x - w / 2 - 3}" y2="${yB + 4}" stroke="#51606c" stroke-width="1.5"/>
 <line x1="${x + w / 2 + 3}" y1="${yT - 4}" x2="${x + w / 2 + 3}" y2="${yB + 4}" stroke="#51606c" stroke-width="1.5"/></g>`;
}
// lectura digital sobre fondo oscuro
function lectura(x, y, w, txt, col, rot, o = {}) {
  return `<g>${rot ? T(x, y - 7, rot, { a: 'middle', f: col, w: 600 }) : ''}<rect x="${f1(x - w / 2)}" y="${y}" width="${w}" height="${o.h || 30}" rx="6" fill="#0a131c" stroke="${col}" stroke-width="1.2"/>${T(x, y + (o.h || 30) / 2 + (o.s || 17) * .36, txt, { a: 'middle', f: col, w: 700, s: o.s || 17 })}</g>`;
}
// recuadro rayado de «tapado» dentro de un dibujo oscuro
function tapadoSVG(x, y, w, h, txt = 'tapado') {
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="url(#raya)" stroke="#8fa3b3" stroke-width="1.4" stroke-dasharray="6 4"/>${txt ? T(x + w / 2, y + h / 2 + 5, txt, { a: 'middle', f: CLA, w: 650 }) : ''}</g>`;
}
function tapadoClaro(x, y, w, h, txt = 'tapado') {
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="url(#rayac)" stroke="#7d8d9a" stroke-width="1.2" stroke-dasharray="6 4"/>${txt ? T(x + w / 2, y + h / 2 + 5, txt, { a: 'middle', f: MUT, w: 650 }) : ''}</g>`;
}
const ejes = (x0, y0, x1, y1) => `<line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="#7d8d9a" stroke-width="1.5"/><line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#7d8d9a" stroke-width="1.5"/>`;

/* ---------- estado y armazón ---------- */
const P = new URLSearchParams(location.search);
const S = { modo: 'luz', vel: 1, v: {}, amp: false };
const MODOS = {}, ORDEN = ['luz', 'muones', 'energia', 'gemelos'];
const M = () => MODOS[S.modo];
const movil = () => document.documentElement.classList.contains('movil');
let LAY = null, VW = 984, VH = 372, DW = 572, DH = 204, KV = 1, KD = 1;
// votaciones: r = opción votada (−1 sin votar), d = destapado
const vs = id => S.v[id] || (S.v[id] = { r: -1, d: false });
const tap = id => !vs(id).d;
function html(el, s) {
  if (el.__s === s) return; el.__s = s;
  const a = document.activeElement; let sel = null;
  if (a && a !== document.body && el.contains(a)) sel = a.dataset.a ? `[data-a="${a.dataset.a}"]` : a.dataset.i ? `[data-i="${a.dataset.i}"]` : null;
  el.innerHTML = s;
  if (sel) { const n = el.querySelector(sel); if (n) n.focus({ preventScroll: true }); }
}
const pon = (id, t) => { const e = document.getElementById(id); if (e && e.__t !== t) { e.__t = t; e.innerHTML = t; } };
const di = t => { const e = $('#voz'); if (e.textContent != t) e.textContent = t; };
const chip = (a, t, on, x = '') => `<button type="button" class="chip${on ? ' on' : ''}${x.includes('reto') ? ' reto' : ''}" data-a="${a}" aria-pressed="${!!on}">${t}</button>`;
const seg = (ops, act, cls = '', lab = '') => `<div class="seg ${cls}" role="group" aria-label="${lab}">${ops.map(([a, t, dis, tit]) => `<button type="button" data-a="${a}" aria-pressed="${a == act}"${dis ? ' disabled' : ''}${tit ? ` title="${tit}"` : ''}>${t}</button>`).join('')}</div>`;
const sw = (a, t, on, dis) => `<button type="button" class="sw" data-a="${a}" aria-pressed="${!!on}"${dis ? ' disabled' : ''}><i></i>${t}</button>`;
const tapa = (t = 'tapado') => `<span class="tapa">${t}</span>`;
const kv = (a, b, cls = '') => `<div class="kv"><span>${a}</span><b class="${cls}">${b}</b></div>`;
const I_PLAY = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1l11 6-11 6z" fill="currentColor"/></svg>';
const I_PAUSA = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1v12M11 1v12" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>';
const I_PASO = '<svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true"><path d="M2 1v12" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M7 1l10 6-10 6z" fill="currentColor"/></svg>';
const I_REI = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg>';
const I_OJO = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
// los tres botones de marcha: seguir/pausa, paso y volver al principio
const marcha = (corre, tPlay, tPaso, fin) => `<div class="fila" style="margin-top:8px"><button type="button" class="btn pri f1" data-a="play" title="Tecla: espacio">${corre ? I_PAUSA + ' Pausa' : I_PLAY + ' ' + (fin ? 'Repetir' : tPlay)}</button><button type="button" class="btn" data-a="paso" title="Tecla: P">${I_PASO} ${tPaso}</button><button type="button" class="btn cua" data-a="rei" title="Volver al principio (tecla R)" aria-label="Volver al principio">${I_REI}</button></div>`;
const svgT = (W, H, inner, k = 1, lab = '') => `<svg width="${Math.round(W * k)}" height="${Math.round(H * k)}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${lab}">${inner}</svg>`;

function coloca() {
  const m = M(), mov = movil(); LAY = m.lay();
  for (const k of ['vis', 'man', 'dia', 'ext', 'cu', 'pi']) {
    const el = $('#p-' + k), r = LAY[k]; el.hidden = !r;
    if (r) { el.style.left = r[0] + 'px'; el.style.top = r[1] + 'px'; el.style.width = r[2] + 'px'; el.style.height = r[3] + 'px'; }
  }
  VW = LAY.vis[2]; VH = LAY.vis[3];
  KV = mov ? (VW > 500 ? .8 : Math.min(1, (innerWidth - 18) / VW)) : 1;
  const v = $('#vis'); v.style.width = Math.round(VW * KV) + 'px'; v.style.height = Math.round(VH * KV) + 'px';
  if (LAY.dia) { DW = LAY.dia[2]; DH = LAY.dia[3] - 40; KD = mov ? .8 : 1; }
}
function pinta(q = 'bfvmdxcp') {
  const m = M();
  if (q.includes('b')) html($('#barra'), m.barra());
  if (q.includes('f')) html($('#vis-f'), svgT(VW, VH, m.fondo(VW, VH), KV));
  if (q.includes('v')) html($('#vis-d'), svgT(VW, VH, m.vivo(VW, VH), KV, m.desc ? m.desc() : ''));
  if (q.includes('m')) { html($('#man'), m.mandos()); pon('t-man', m.titMan()); pon('n-man', m.notaMan ? m.notaMan() : ''); }
  if (q.includes('d') && LAY.dia) { pon('t-dia', m.titDia()); pon('n-dia', m.notaDia()); html($('#dia'), svgT(DW, DH, m.diag(DW, DH), KD, m.titDia())); if (S.amp) pintaAmp(); }
  if (q.includes('x') && LAY.ext) { pon('t-ext', m.titExt()); pon('n-ext', m.notaExt()); html($('#ext'), m.ext()); }
  if (q.includes('c')) { html($('#cu'), m.cuenta()); pon('n-cu', m.notaCu()); }
  if (q.includes('p')) pintaVoto();
}
function pintaAmp() {
  const el = $('#amp'), m = M(); if (!LAY.dia) { S.amp = false; el.hidden = true; return; }
  el.hidden = false;
  const k = Math.min(1318 / DW, 596 / DH);
  html(el, `<div class="pc"><h2>${m.titDia()}</h2><button type="button" class="btn peq" data-a="amp:">Cerrar ✕</button></div><div style="padding:6px 0">` + svgT(DW, DH, m.diag(DW, DH), k, m.titDia()) + '</div>');
}
function pintaVoto() {
  const V = M().voto();
  if (!V.q) { pon('t-pi', V.tit || 'Antes de seguir'); pon('n-pi', V.nota || ''); html($('#pi'), V.html); return; }
  const e = vs(V.id);
  pon('t-pi', 'Vota y comprueba'); const mal = e.d && e.r >= 0 && e.r != V.ok;
  pon('n-pi', e.d ? (e.r < 0 ? 'destapado' : mal ? 'no era lo votado' : 'era lo votado') : V.nota);
  let h = mal ? '' : `<p>${V.q}</p>`;
  if (!e.d) {
    h += V.o.map((o, k) => `<button type="button" class="op${e.r == k ? ' sel' : ''}" data-a="vt:${k}" aria-pressed="${e.r == k}"><i></i><span>${o}</span></button>`).join('')
      + `<div class="fila" style="margin-top:7px"><button type="button" class="btn pri f1" data-a="destapa" title="Tecla: D">${I_OJO} ${V.btn}</button></div>`;
  } else {
    const ok = e.r == V.ok;
    if (mal) h += `<div class="votado">Lo votado: <s>${V.o[e.r]}</s></div>`;
    h += `<div class="op ok"><i></i><span>${V.o[V.ok]}</span></div>`;
    h += `<div class="exp">${e.r >= 0 && !ok && V.p && V.p[e.r] ? V.p[e.r] + ' ' : ''}${V.e}</div><div class="pnav"><button type="button" class="btn" data-a="tapa" title="Tecla: D">Volver a tapar</button><span class="f1"></span>${V.sig ? `<button type="button" class="btn pri" data-a="${V.sig[0]}">${V.sig[1]}</button>` : ''}</div>`;
  }
  html($('#pi'), h);
}
function aviso(t, ms = 2800) { const a = $('#aviso'); a.textContent = t; a.hidden = false; clearTimeout(aviso.t); aviso.t = setTimeout(() => a.hidden = true, ms); }
function dialogo(t, c) { const d = $('#dlg'); $('#dlg-t').textContent = t; $('#dlg-c').innerHTML = c; d.style.zoom = movil() ? 1 : Math.max(1, window.__k || 1); if (!d.open) d.showModal(); }
const VELS = [[.4, 'Más lenta'], [1, 'Normal'], [2.5, 'Más rápida']];
function ajustesHTML() {
  return `<div class="aj"><b>Cámara lenta</b>${VELS.map(([v, n]) => chip(`aj:vel:${v}`, n, S.vel == v)).join('')}</div>
  <p class="fino">El factor de cámara lenta está siempre escrito en la escena y es el mismo para todo lo que se ve: que algo vaya despacio en pantalla no es la dilatación del tiempo. La dilatación se lee en los relojes.</p>
  <div class="aj"><b>Votaciones</b><button type="button" class="btn peq" data-a="taparTodo">Volver a tapar todo</button></div>
  <p class="fino">El enlace para clase (botón de la cadena) abre la simulación en este modo y este paso, con la velocidad puesta y con lo que ahora está tapado, tapado.</p>`;
}
const TECLAS = `<p><b>Teclado.</b> <kbd>←</kbd> <kbd>→</kbd> cambian la velocidad o avanzan el viaje (con <kbd>Mayús</kbd>, de diez en diez) · <kbd>Espacio</kbd> seguir o pausa · <kbd>P</kbd> un paso · <kbd>R</kbd> volver al principio · <kbd>D</kbd> destapar o volver a tapar lo que se vota · <kbd>Tab</kbd> recorre todos los mandos.</p>`;
const AYUDA_PIE = TECLAS + `<p class="fino">Todo lo que aparece es lo que mide cada sistema de referencia con relojes sincronizados y colocados en el lugar de cada suceso: no es lo que «vería» un observador, ni un efecto de lo que tarda la luz en llegarle. Los dibujos no están a escala salvo donde se dice. c = 299 792 458 m/s.</p>`;
function enlaceURL() {
  const q = new URLSearchParams({ modo: S.modo }), e = M().enlace();
  for (const k in e) if (e[k] !== undefined && e[k] !== null && e[k] !== '') q.set(k, e[k]);
  const ver = Object.keys(S.v).filter(k => S.v[k].d); if (ver.length) q.set('ver', ver.join('-'));
  if (S.vel != 1) q.set('vel', S.vel);
  return location.origin + location.pathname + '?' + q;
}
function cambiaModo(k) {
  if (!MODOS[k]) return;
  S.modo = k; S.amp = false; $('#amp').hidden = true;
  html($('#modos'), ORDEN.map((o, i) => `<button type="button" data-a="modo:${o}" aria-pressed="${o == k}">${i + 1} · ${MODOS[o].nombre}</button>`).join(''));
  refresca();
}
// tras un cambio de paso o de disposición: recoloca y repinta todo
function refresca() { $('#vis-f').__s = null; $('#vis-d').__s = null; coloca(); pinta(); }
function accion(el, ev) {
  const [a, ...r] = el.dataset.a.split(':'), m = M();
  switch (a) {
    case 'modo': cambiaModo(r[0]); break;
    case 'ayuda': dialogo('Cómo se usa · ' + m.nombre, m.ayuda() + AYUDA_PIE); break;
    case 'ajustes': dialogo('Ajustes', ajustesHTML()); break;
    case 'aj': S[r[0]] = +r[1]; $('#dlg-c').innerHTML = ajustesHTML(); { const b = $(`#dlg-c [data-a="${el.dataset.a}"]`); b && b.focus(); } pinta(); break;
    case 'taparTodo': S.v = {}; for (const k of ORDEN) MODOS[k].alTapar && MODOS[k].alTapar(); pinta(); aviso('Todo vuelve a estar tapado.'); break;
    case 'reinicia': { const V = m.voto(); m.ini(); for (const id of m.votos) delete S.v[id]; refresca(); aviso('Modo reiniciado, con todo tapado.'); break; }
    case 'completa': if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => { }); break;
    case 'enlace': { const u = enlaceURL(); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => aviso('Enlace copiado: abre la simulación tal como está ahora.'), () => dialogo('Enlace para clase', `<p>Copia esta dirección: abre la simulación tal como está ahora, con lo tapado, tapado.</p><p style="word-break:break-all"><b>${u.replace(/&/g, '&amp;')}</b></p>`)); break; }
    case 'amp': S.amp = !!r[0]; if (S.amp) { pintaAmp(); const b = $('#amp button'); b && b.focus(); } else { $('#amp').hidden = true; const b = $('.ampb'); b && b.focus(); } break;
    case 'vt': { const V = m.voto(), e = vs(V.id); e.r = e.r == +r[0] ? -1 : +r[0]; pintaVoto(); break; }
    case 'destapa': destapa(true); break;
    case 'tapa': destapa(false); break;
    default: m.accion(a, r, el, ev);
  }
}
function destapa(si) {
  const m = M(), V = m.voto(); if (!V.q) return;
  const e = vs(V.id); e.d = si; if (!si) e.r = -1;
  if (si) { m.alDestapar && m.alDestapar(V.id); di('Destapado. ' + V.o[V.ok] + '. ' + V.e.replace(/<[^>]+>/g, '')); } else { m.alTapar && m.alTapar(V.id); di('Tapado otra vez.'); }
  pinta();
  const b = $('#pi .btn.pri') || $('#pi .btn') || $('#pi .op'); b && b.focus({ preventScroll: true });
}
function ajusta() {
  const mov = innerWidth <= 760, app = $('#app');
  document.documentElement.classList.toggle('movil', mov);
  if (mov) { window.__k = 1; app.style.transform = ''; app.style.left = ''; app.style.top = ''; }
  else { const k = Math.min(innerWidth / 1366, innerHeight / 768); window.__k = k; app.style.transform = `scale(${k})`; app.style.left = Math.max(0, (innerWidth - 1366 * k) / 2) + 'px'; app.style.top = Math.max(0, (innerHeight - 768 * k) / 2) + 'px'; }
  if (LAY) refresca();
}
// disposiciones de los paneles (x, y, ancho, alto)
const LAY_ANCHA = (hc = 372) => ({ vis: [12, 108, 984, 372], man: [12, 492, 400, 264], dia: [424, 492, 572, 264], cu: [1008, 108, 346, hc], pi: [1008, 120 + hc, 346, 636 - hc] });
const LAY_VISOR = (hc = 404) => ({ vis: [12, 108, 400, 360], man: [12, 478, 400, 278], dia: [424, 108, 572, 648], cu: [1008, 108, 346, hc], pi: [1008, 120 + hc, 346, 636 - hc] });
