// Modo 4 · ¿A la vez? (relatividad de la simultaneidad) y Los gemelos (diagrama espacio-tiempo).
(function () {
  'use strict';
  const A = {};
  const LN = 3, XE = 300, M = 100;                 // nave de 3 m propios; punto de emisión; px por metro
  const BV = .8, GV = 5 / 3, DS = 4;               // gemelos: 0,8·c, γ = 5/3, estrella a 4 años luz
  function ini() { Object.assign(A, { paso: 'avez', v: .6, med: 'anden', t: 0, run: false, fin: false, tau: 0, rung: false, sis: 'tierra', lin: true, luz: false }); }
  ini();

  /* ================= paso 1: ¿a la vez? ================= */
  function geo() {
    const v = A.v, g = gam(v), hl = LN / 2 / g, t1 = hl / (C * (1 + v)), t2 = hl / (C * (1 - v)), t0 = LN / 2 / C, nav = A.med == 'nave';
    return { v, g, hl, t1, t2, t0, nav, z: Math.min(1, 380 / (C * t2 * M)), tFin: nav ? t0 : t2 };
  }
  const tns = t => nf(t, t < 99.95 ? 1 : 0) + ' ns';
  function fondoAvez(W, H) { return `<rect width="${W}" height="${H}" fill="#070d16"/>` + estrellas(W, H, 80, 31); }
  function naveFila(y, xc, half, h = 64) {
    const xl = xc - half, w = 2 * half, r = Math.min(26, half * .8);
    return `<g filter="url(#som)"><rect x="${f1(xl)}" y="${y}" width="${f1(w)}" height="${h}" rx="${f1(r)}" fill="url(#vidrio)" stroke="#9fc4dc" stroke-width="1.5"/></g><path d="M${f1(xl + r)} ${y + 5}h${f1(Math.max(0, w - 2 * r))}" stroke="#e9f6ff" stroke-opacity=".5" stroke-width="1.5"/>
      <rect x="${f1(xl + r * .6)}" y="${y + h - 4}" width="${f1(Math.max(4, w - r * 1.2))}" height="8" rx="4" fill="url(#casco)"/><line x1="${f1(xc)}" y1="${y + 12}" x2="${f1(xc)}" y2="${y + h - 10}" stroke="#9fc4dc" stroke-opacity=".5" stroke-dasharray="2 4"/>`;
  }
  function detector(x, y, hit, lado, txt, h = 64) {
    return `<rect x="${f1(x - 5)}" y="${y + 10}" width="10" height="${h - 22}" rx="3" fill="${hit ? AMB : '#3d4d5a'}" stroke="${hit ? '#fff3c4' : '#6c7f90'}"/>${hit ? `<circle cx="${f1(x)}" cy="${y + h / 2 - 1}" r="20" fill="url(#glow)"/>` : ''}`
      + (hit && tap('avez') ? tapadoSVG(lado < 0 ? x - 94 : x + 20, y + 18, 74, 26, '?') : `<rect x="${f1(lado < 0 ? x - 94 : x + 20)}" y="${y + 18}" width="74" height="26" rx="5" fill="#0a131c" stroke="${hit ? AMB : '#5d7286'}"/>${T(f1(lado < 0 ? x - 57 : x + 57), y + 37, txt, { a: 'middle', f: hit ? AMB : CLA, w: 700 })}`);
  }
  const rayo = (x0, x, yy) => `<line x1="${f1(x0)}" y1="${yy}" x2="${f1(x)}" y2="${yy}" stroke="${AMB}" stroke-width="2.4" opacity=".55"/><circle cx="${f1(x)}" cy="${yy}" r="13" fill="url(#glow)"/><circle cx="${f1(x)}" cy="${yy}" r="3.5" fill="#fffbe6"/>`;
  function filaAnden(y, t, G, rot) {
    const { v, z, hl, t1, t2 } = G, h = 64, yy = y + h / 2 - 1, xc = XE + v * C * t * M * z, half = hl * M * z, hitL = t >= t1 - 1e-9, hitR = t >= t2 - 1e-9;
    let o = `<rect x="0" y="${y + h + 26}" width="740" height="3" fill="#6c7f90"/><rect x="0" y="${y + h + 29}" width="740" height="2" fill="${AMB}" opacity=".6"/>`;
    [60, 690].forEach(x => o += `<rect x="${x - 38}" y="${y + h - 6}" width="76" height="26" rx="5" fill="#06202c" stroke="#5d7286"/>${T(x, y + h + 13, tns(t), { a: 'middle', f: CIAN, w: 700 })}<rect x="${x - 2}" y="${y + h + 20}" width="4" height="8" fill="#6c7f90"/>`);
    o += `<line x1="${XE}" y1="${y - 14}" x2="${XE}" y2="${y + h + 26}" stroke="${BLA}" stroke-opacity=".35" stroke-dasharray="3 5"/>` + naveFila(y, xc, half);
    if (t > 0) { if (!hitL) o += rayo(XE, XE - C * t * M * z, yy); else o += `<line x1="${XE}" y1="${yy}" x2="${f1(Math.min(XE, xc - half + 8))}" y2="${yy}" stroke="${AMB}" stroke-width="2.4" opacity=".4"/>`; if (!hitR) o += rayo(XE, XE + C * t * M * z, yy); else o += `<line x1="${XE}" y1="${yy}" x2="${f1(xc + half - 8)}" y2="${yy}" stroke="${AMB}" stroke-width="2.4" opacity=".4"/>`; }
    o += `<circle cx="${XE}" cy="${yy}" r="4" fill="none" stroke="${BLA}" stroke-width="1.5"/>`;
    o += detector(xc - half + 8, y, hitL, -1, hitL ? tns(G.t0) : '· · ·') + detector(xc + half - 8, y, hitR, 1, hitR ? tns(G.t0) : '· · ·');
    if (v > 0) o += `<line x1="${f1(xc + half + 100)}" y1="${y + h / 2}" x2="${f1(xc + half + 134)}" y2="${y + h / 2}" stroke="${BLA}" stroke-width="3" marker-end="url(#fw)"/>`;
    return o + T(14, y - 12, rot, { f: BLA, w: 700 });
  }
  function vivoAvez(W, H) {
    const G = geo(), t = A.t; let s = '';
    if (!G.nav) {
      const tA = Math.min(t, G.t1), junto = G.t2 - G.t1 < 1e-6;
      s += filaAnden(96, tA, G, `Relojes del andén: ${tns(tA)}` + (t >= G.t1 ? (junto ? ' · llega a los dos extremos' : ' · el destello llega atrás') : t > 0 ? '' : ' · la nave pasa a ' + bc(G.v)));
      if (t > G.t1 && !junto) s += filaAnden(250, t, G, `Relojes del andén: ${tns(t)}` + (t >= G.t2 ? ' · llega delante' : ' · sigue hacia delante'));
      else s += `<rect x="14" y="236" width="712" height="92" rx="10" fill="none" stroke="#4d6477" stroke-dasharray="6 5"/>` + T(370, 288, junto && t >= G.t1 ? 'Con la nave quieta en el andén, llegan a la vez también aquí.' : 'Aquí quedará la segunda foto: cuando el destello llegue delante.', { a: 'middle', f: CLA });
      s += T(XE - 8, 44, '↓ aquí se enciende el destello, en el centro de la nave', { f: CLA });
      // recuadro: medido en la nave
      const ix = 752, iy = 14, iw = 220, ih = 344, tp = tap('avez'), caja = (x, txt) => tp ? tapadoSVG(x, iy + 62, 74, 26, '?') : `<rect x="${x}" y="${iy + 62}" width="74" height="26" rx="5" fill="#0a131c" stroke="${AMB}"/>${T(x + 37, iy + 81, txt, { a: 'middle', f: AMB, w: 700 })}`;
      s += `<g><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="10" fill="#0a131c" fill-opacity=".93" stroke="#4d6477"/>${T(ix + 12, iy + 24, 'Medido en la nave', { f: BLA, w: 700, s: 16 })}
        ${T(ix + 12, iy + 46, 'la nave mide 3 m y está quieta', { f: CLA }).replace('<text', '<text textLength="196" lengthAdjust="spacingAndGlyphs"')}
        <rect x="${ix + 20}" y="${iy + 96}" width="180" height="56" rx="22" fill="url(#vidrio)" stroke="#9fc4dc" stroke-width="1.5"/>
        <rect x="${ix + 24}" y="${iy + 106}" width="9" height="36" rx="3" fill="${tp ? '#3d4d5a' : AMB}"/><rect x="${ix + 187}" y="${iy + 106}" width="9" height="36" rx="3" fill="${tp ? '#3d4d5a' : AMB}"/>
        ${tp ? '' : `<circle cx="${ix + 28}" cy="${iy + 124}" r="18" fill="url(#glow)"/><circle cx="${ix + 192}" cy="${iy + 124}" r="18" fill="url(#glow)"/>`}
        <line x1="${ix + 110}" y1="${iy + 124}" x2="${ix + 36}" y2="${iy + 124}" stroke="${AMB}" stroke-width="2.4" marker-end="url(#fy)"/><line x1="${ix + 110}" y1="${iy + 124}" x2="${ix + 184}" y2="${iy + 124}" stroke="${AMB}" stroke-width="2.4" marker-end="url(#fy)"/>
        <circle cx="${ix + 110}" cy="${iy + 124}" r="4" fill="#fffbe6"/>${caja(ix + 14, tns(G.t0))}${caja(ix + 132, tns(G.t0))}
        ${T(ix + 110, iy + 180, '1,5 m a cada lado, a c:', { a: 'middle', f: CLA })}${T(ix + 110, iy + 204, tp ? '¿llegan a la vez?' : 'llegan a la vez', { a: 'middle', f: AMB, w: 700, s: 18 })}
        <line x1="${ix + 16}" y1="${iy + 222}" x2="${ix + 204}" y2="${iy + 222}" stroke="#4d6477"/>
        ${['Los relojes están', 'en los detectores:', 'nadie tiene que', 'esperar a ver nada.'].map((x, i) => T(ix + 110, iy + 248 + i * 22, x, { a: 'middle', f: BLA, w: i > 1 ? 700 : 500 })).join('')}</g>`;
      s += lenta(330, 338, `Cámara lenta: ${factorTxt(4.5 / (G.t2 * 1e-9) / S.vel)} (tiempo del andén)`, !A.run);
    } else {
      // medido en la nave: la nave quieta y el andén hacia atrás
      const y = 150, h = 72, xc = 370, half = 150, yy = y + h / 2 - 1, hit = t >= G.t0 - 1e-9, off = -G.v * C * t * M;
      s += `<rect x="0" y="${y + h + 60}" width="740" height="3" fill="#6c7f90"/><rect x="0" y="${y + h + 63}" width="740" height="2" fill="${AMB}" opacity=".6"/>`;
      for (let i = -2; i < 18; i++) s += `<rect x="${f1(i * 52 + ((off % 52) + 52) % 52)}" y="${y + h + 68}" width="30" height="3" fill="#2c3c4a"/>`;
      s += T(14, y + h + 92, 'ANDÉN', { f: '#9fb2c2', w: 700, x: 'letter-spacing="1.5"' }) + (G.v > 0 ? `<line x1="150" y1="${y + h + 86}" x2="110" y2="${y + h + 86}" stroke="${BLA}" stroke-width="3" marker-end="url(#fw)"/>` + T(160, y + h + 91, bc(G.v), { f: BLA, w: 700 }) : '');
      s += naveFila(y, xc, half, h);
      if (t > 0 && !hit) s += rayo(xc, xc - C * t * M, yy) + rayo(xc, xc + C * t * M, yy); else if (hit) s += `<line x1="${xc - half + 8}" y1="${yy}" x2="${xc + half - 8}" y2="${yy}" stroke="${AMB}" stroke-width="2.4" opacity=".4"/>`;
      s += `<circle cx="${xc}" cy="${yy}" r="4" fill="none" stroke="${BLA}" stroke-width="1.5"/>` + detector(xc - half + 8, y + 4, hit, -1, hit ? tns(G.t0) : tns(t)) + detector(xc + half - 8, y + 4, hit, 1, hit ? tns(G.t0) : tns(t));
      s += T(14, 84, `Relojes de la nave: ${tns(Math.min(t, G.t0))}` + (hit ? ' · el destello llega a los dos extremos' : ''), { f: BLA, w: 700 }) + T(xc, 126, 'la nave, quieta: 3 m', { a: 'middle', f: CLA });
      s += T(14, 44, 'Medido en la nave: cada destello recorre 1,5 m desde el centro', { f: CLA });
      const ix = 752, iy = 14;
      s += `<g><rect x="${ix}" y="${iy}" width="220" height="344" rx="10" fill="#0a131c" fill-opacity=".93" stroke="#4d6477"/>${T(ix + 12, iy + 24, 'Medido en el andén', { f: BLA, w: 700, s: 16 })}${T(ix + 12, iy + 46, `la nave mide ${nf(2 * G.hl, 2)} m y avanza`, { f: CLA }).replace('<text', '<text textLength="196" lengthAdjust="spacingAndGlyphs"')}
        ${T(ix + 12, iy + 92, 'llega atrás', { f: CIAN })}${T(ix + 208, iy + 92, tns(G.t1), { a: 'end', f: CIAN, w: 700, s: 18 })}${T(ix + 12, iy + 124, 'llega delante', { f: CIAN })}${T(ix + 208, iy + 124, tns(G.t2), { a: 'end', f: CIAN, w: 700, s: 18 })}
        <line x1="${ix + 16}" y1="${iy + 146}" x2="${ix + 204}" y2="${iy + 146}" stroke="#4d6477"/>${T(ix + 110, iy + 178, G.v > 0 ? 'no llegan a la vez' : 'llegan a la vez', { a: 'middle', f: CIAN, w: 700, s: 18 })}
        ${['Los dos sistemas miden', 'bien. «A la vez» no', 'es lo mismo en uno', 'que en otro.'].map((x, i) => T(ix + 110, iy + 226 + i * 22, x, { a: 'middle', f: BLA, w: i > 0 ? 700 : 500 })).join('')}</g>`;
      s += lenta(330, 338, `Cámara lenta: ${factorTxt(4.5 / (G.t0 * 1e-9) / S.vel)} (tiempo de la nave)`, !A.run);
    }
    return s;
  }
  function diagAvez(W, H) {
    const G = geo(), t = A.t, x0 = 60, x1 = W - 24, yl = 112, nav = G.nav;
    const fin = nav ? G.t0 : G.t2, paso = [1, 2, 5, 10, 20, 50].find(p => fin * 1.15 / p <= 7) || 50, tm = Math.ceil(fin * 1.15 / paso) * paso, tx = v => x0 + v / tm * (x1 - x0);
    let d = T(22, 26, `Cuándo llega cada destello, según los relojes ${nav ? 'de la nave' : 'del andén'}`, { w: 700 }) + `<line x1="${x0}" y1="${yl}" x2="${x1}" y2="${yl}" stroke="#7d8d9a" stroke-width="1.5"/>`;
    for (let v = 0; v <= tm + 1e-9; v += paso) d += `<line x1="${tx(v)}" y1="${yl}" x2="${tx(v)}" y2="${yl + 6}" stroke="#7d8d9a"/>${T(tx(v), yl + 24, v, { a: 'middle', f: MUT })}`;
    d += T(x1, yl + 46, `tiempo ${nav ? 'de la nave' : 'del andén'} (ns)`, { a: 'end', f: MUT });
    d += `<circle cx="${tx(0)}" cy="${yl}" r="6" fill="#fff" stroke="${INK}" stroke-width="2"/>${T(tx(0) - 6, yl - 18, 'sale', { f: INK })}`;
    if (t > 0 && t < fin) d += `<line x1="${tx(t)}" y1="${yl - 12}" x2="${tx(t)}" y2="${yl + 12}" stroke="${AZ}" stroke-width="2.5"/>`;
    if (nav) { if (t >= G.t0 - 1e-9) d += `<circle cx="${tx(G.t0)}" cy="${yl}" r="9" fill="${VER}"/>` + T(tx(G.t0), yl - 18, `atrás y delante: ${nf(G.t0, 1)}`, { a: 'middle', f: VER, w: 700 }) + T(tx(G.t0), yl - 40, 'a la vez', { a: 'middle', f: VER, w: 650 }); }
    else {
      const cerca = tx(G.t2) - tx(G.t1) < 150;
      if (t >= G.t2 - 1e-9 && G.v > 0) d += `<line x1="${tx(G.t1)}" y1="${yl}" x2="${tx(G.t2)}" y2="${yl}" stroke="${NAR}" stroke-width="5" opacity=".35"/>` + T((tx(G.t1) + tx(G.t2)) / 2, yl - (cerca ? 58 : 38), `${nf(G.t2 - G.t1, 1)} ns de diferencia`, { a: 'middle', f: NAR, w: 650 });
      if (t >= G.t1 - 1e-9) d += `<circle cx="${tx(G.t1)}" cy="${yl}" r="8" fill="${NAR}"/>` + T(tx(G.t1), yl - 18, G.v > 0 ? `atrás: ${nf(G.t1, 1)}` : `atrás y delante: ${nf(G.t1, 1)}`, { a: cerca && G.v > 0 ? 'end' : 'middle', f: NAR, w: 700 });
      if (t >= G.t2 - 1e-9 && G.v > 0) d += `<circle cx="${tx(G.t2)}" cy="${yl}" r="8" fill="${NAR}"/>` + T(tx(G.t2), yl - (cerca ? 36 : 18), `delante: ${nf(G.t2, 1)}`, { a: 'middle', f: NAR, w: 700 });
    }
    const by = H - 38;
    d += `<rect x="22" y="${by}" width="${W - 44}" height="28" rx="8" fill="#fdf6e3" stroke="#d9a441" stroke-dasharray="5 4"/>` + T(34, by + 19, tap('avez') ? 'Lo que marcan los dos relojes de la nave al llegar está tapado hasta que se vote.' : `En la nave, los dos relojes marcan ${nf(G.t0, 1)} ns al llegar: allí es a la vez.`, {}).replace('<text', `<text textLength="${W - 68}" lengthAdjust="spacingAndGlyphs"`);
    return d;
  }
  function cuentaAvez() {
    const G = geo(), d = G.t2 - G.t1;
    return `<div class="caja"><h3 class="oro">Medido en la nave</h3>` + (tap('avez') ? `${kv('destellos: 1,5 m a c', tapa())}</div>` : `${kv('cada destello recorre 1,5 m a c', tns(G.t0))}<div class="prop">Llegan a la vez.</div></div>`)
      + `<div class="caja"><h3 class="baja">Medido en el andén <span>· nave de ${nf(2 * G.hl, 2)} m</span></h3>
      ${kv(`atrás: ${nf(G.hl, 2)} m / (c + v)`, tns(G.t1))}${kv(`delante: ${nf(G.hl, 2)} m / (c − v)`, tns(G.t2))}</div>
      <div class="res ${G.v > 0 ? 'nar' : 'ver'}"><span>${G.v > 0 ? 'No llegan a la vez' : 'Llegan a la vez'}</span><span>${nf(d, 1)} ns</span></div>
      <div class="nota"><b>Ninguno se equivoca:</b> cada reloj está donde llega el destello.</div>`;
  }

  /* ================= paso 2: los gemelos ================= */
  // suceso de la nave cuando su reloj marca tau (años), en el sistema de la Tierra
  const nave = tau => tau <= 3 ? { x: BV * GV * tau, t: GV * tau } : { x: DS - BV * GV * (tau - 3), t: 5 + GV * (tau - 3) };
  const BETA = { tierra: 0, ida: BV, vuelta: -BV };
  // instante de la Tierra que es «ahora» para el suceso (x, t) en el sistema de velocidad b
  const ahora = (e, b) => e.t - b * e.x;
  const tmax = () => tap('gemelos') ? 3 : 6;
  function vivoGem(W, H) {
    const e = nave(A.tau), xE = 96, xS = 316, px = xE + e.x / DS * (xS - xE), ida = A.tau < 3 || (A.tau == 3 && tap('gemelos')), giro = Math.abs(A.tau - 3) < .05;
    let v = estrellas(400, 240, 80, 21) + T(14, 24, 'Ida y vuelta a una estrella a 4 años luz', { f: CLA });
    v += `<circle cx="52" cy="150" r="58" fill="#2f7fc4" opacity=".12"/><circle cx="52" cy="150" r="30" fill="url(#tierra)"/><path d="M34 138q10-8 20-2t14 12q-10 6-18 2t-16-12zM46 164q10-4 18 2-6 8-14 6z" fill="#3fae6a" opacity=".75"/><ellipse cx="44" cy="140" rx="12" ry="8" fill="#fff" opacity=".18"/>`;
    v += `<circle cx="346" cy="150" r="46" fill="url(#estrella)"/><circle cx="346" cy="150" r="9" fill="#fffdf0"/>`;
    v += T(52, 206, 'Tierra', { a: 'middle', f: CLA }) + T(346, 206, 'estrella', { a: 'middle', f: CLA });
    v += `<line x1="88" y1="228" x2="336" y2="228" stroke="${CLA}" stroke-width="1.3" marker-start="url(#fw)" marker-end="url(#fw)"/>` + T(212, 222, '4 años luz', { a: 'middle', f: BLA, w: 600 });
    v += `<path d="M${xE} 138H${xS}" fill="none" stroke="${AMB}" stroke-width="2" stroke-dasharray="2 5" opacity="${ida ? .9 : .4}"/><path d="M${xS} 162H${xE}" fill="none" stroke="${CIAN}" stroke-width="2" stroke-dasharray="2 5" opacity="${ida ? .35 : .9}"/><path d="M${xS} 138q12 12 0 24" fill="none" stroke="${CLA}" stroke-width="2" stroke-dasharray="2 5" opacity=".6"/>`;
    const ny = giro ? 150 : ida ? 138 : 162, rot = giro ? 180 : ida ? 90 : -90;
    v += `<g transform="translate(${f1(giro ? xS + 6 : px)} ${ny}) rotate(${rot})" filter="url(#som1)"><path d="M0-15C7-8 8 4 6 11h-12C-8 4-7-8 0-15z" fill="url(#casco)"/><circle cx="0" cy="-3" r="3" fill="#35c3e6"/><path d="M-6 9l-5 6 5-2zM6 9l5 6-5-2z" fill="#c2452e"/><ellipse cx="0" cy="16" rx="3.5" ry="7" fill="url(#glow)"/></g>`;
    v += T(xS - 6, 116, giro ? 'da la vuelta' : ida ? `ida a ${bc(BV, 1)}` : `vuelta a ${bc(BV, 1)}`, { a: 'end', f: ida || giro ? AMB : CIAN, w: 600 });
    const cal = (x, c, t, a, b) => `<g><rect x="${x}" y="252" width="176" height="92" rx="10" fill="#0a131c" stroke="${c}" stroke-width="1.4"/>${T(x + 88, 275, t, { a: 'middle', f: c, w: 700 })}${T(x + 88, 310, a, { a: 'middle', f: '#fff', w: 700, s: 28 })}${T(x + 88, 333, b, { a: 'middle', f: CLA })}</g>`;
    const tE = ahora(e, BETA[A.sis]);
    v += cal(16, CIAN, 'En la Tierra', nf(tE, 1) + ' años', A.sis == 'tierra' ? 'según la Tierra' : `según la nave (${A.sis})`) + cal(208, AMB, 'En la nave', nf(A.tau, 1) + ' años', 'tiempo propio');
    v += lenta(12, 36, `Cámara rápida: ${factorTxt(3.156e7 * 6 / 9 * S.vel)}`, !A.rung);
    return v;
  }
  function diagGem(W, H) {
    const sis = A.sis, b = BETA[sis], g = gam(b), tp = tap('gemelos'), LT = (x, t) => [g * (x - b * t), g * (t - b * x)];
    const u = sis == 'tierra' ? 50 : 29, X0 = sis == 'tierra' ? 166 : sis == 'ida' ? 452 : 100, Y0 = 556;
    const P = (x, t) => { const [a, c] = LT(x, t); return [X0 + a * u, Y0 - c * u]; }, pt = (x, t) => P(x, t).map(f1).join(' ');
    const seg2 = (a, c, o) => `<line x1="${f1(P(...a)[0])}" y1="${f1(P(...a)[1])}" x2="${f1(P(...c)[0])}" y2="${f1(P(...c)[1])}" ${o}/>`;
    let d = T(22, 24, `Diagrama espacio-tiempo en el sistema de ${sis == 'tierra' ? 'la Tierra' : 'la nave durante la ' + sis}`, { w: 700 });
    // rejilla del sistema elegido
    const xa = sis == 'tierra' ? 0 : sis == 'ida' ? -14 : 0, xb = sis == 'tierra' ? 5 : sis == 'ida' ? 0 : 14, tb = sis == 'tierra' ? 10 : 17, pg = sis == 'tierra' ? 1 : 1;
    for (let t = 0; t <= tb; t += pg) d += `<line x1="${X0 + xa * u - (sis == 'tierra' ? 6 : 0)}" y1="${Y0 - t * u}" x2="${X0 + xb * u}" y2="${Y0 - t * u}" stroke="${t % 5 ? '#f1f4f6' : '#e3e9ee'}"/>` + (t % 5 == 0 ? T(sis == 'tierra' ? X0 - 58 : sis == 'ida' ? X0 + xa * u - 8 : X0 + xb * u + 8, Y0 - t * u + 5, t, { a: sis == 'vuelta' ? 'start' : 'end', f: MUT }) : '');
    for (let x = xa; x <= xb; x++) d += `<line x1="${X0 + x * u}" y1="${Y0}" x2="${X0 + x * u}" y2="${Y0 - tb * u}" stroke="${x % 5 ? '#f1f4f6' : '#e3e9ee'}"/>` + (sis == 'tierra' || x % 5 == 0 ? T(X0 + x * u, Y0 + 22, String(x).replace('-', '−'), { a: 'middle', f: MUT }) : '');
    d += sis == 'tierra' ? T(X0 + 5 * u + 8, Y0 + 22, 'años luz', { f: MUT }) + T(40, Y0 - 5 * u, 'tiempo en la Tierra (años)', { a: 'middle', f: MUT, x: `transform="rotate(-90 40 ${Y0 - 5 * u})"` })
      : T(22, 44, 'Ejes: posición (años luz) y tiempo (años) medidos en este sistema.', { f: MUT });
    d += `<clipPath id="cl-g"><rect x="14" y="34" width="${W - 28}" height="${Y0 - 30}"/></clipPath><g clip-path="url(#cl-g)">`;
    const hasta = tp ? 5 : 10;
    // franja 1,8-8,2 y cambio de «ahora»
    if (A.lin && !tp) {
      if (sis == 'tierra') d += `<rect x="${X0 - 46}" y="${Y0 - 8.2 * u}" width="40" height="${6.4 * u}" rx="6" fill="#fdeedd" stroke="${NAR}" stroke-dasharray="5 4"/>`;
      d += `<path d="M${pt(4, 5)}L${pt(0, 1.8)}L${pt(0, 8.2)}z" fill="${NAR}" opacity=".07"/>`;
    }
    // rayo de luz desde la salida
    { const [lx, ly] = [X0 + (sis == 'ida' ? 3 : 5) * u, Y0 - (sis == 'ida' ? 3 : 5) * u]; d += `<line x1="${X0}" y1="${Y0}" x2="${lx}" y2="${ly}" stroke="#c7a100" stroke-width="1.5" stroke-dasharray="2 5"/>` + T(X0 + (sis == 'ida' ? 1.9 : 3.2) * u, Y0 - (sis == 'ida' ? 1.2 : 2.72) * u, 'luz', { f: '#8a6d00', x: 'font-style="italic"' }); }
    // felicitaciones de la Tierra, una por año
    if (A.luz) for (let te = 1; te <= hasta; te++) { const ta = te <= 1 ? 5 * te : (8 + te) / 1.8, xa2 = ta - te; if (ta <= hasta + 1e-9) d += seg2([0, te], [xa2, ta], `stroke="#c7a100" stroke-width="1.6" stroke-dasharray="3 4"`) + `<circle cx="${f1(P(xa2, ta)[0])}" cy="${f1(P(xa2, ta)[1])}" r="3.5" fill="#c7a100"/>`; }
    // líneas de «ahora» de la nave
    if (A.lin) {
      for (let k = 1; k <= 3; k++) { const e = nave(k); d += seg2([e.x, e.t], [0, ahora(e, BV)], `stroke="#c98a00" stroke-width="${k == 3 ? 2.6 : 1.4}" opacity="${k == 3 ? 1 : .6}"`); }
      if (!tp) for (let k = 3; k <= 5; k++) { const e = nave(k + (k == 3 ? 1e-9 : 0)); d += seg2([e.x, e.t], [0, ahora(e, -BV)], `stroke="#0f8fb3" stroke-width="${k == 3 ? 2.6 : 1.4}" opacity="${k == 3 ? 1 : .6}"`); }
    }
    // líneas de universo
    d += seg2([0, 0], [0, hasta], `stroke="${AZ}" stroke-width="4"`) + seg2([4, -20], [4, 30], `stroke="#b9862a" stroke-width="2" stroke-dasharray="6 5"`);
    d += `<path d="M${pt(0, 0)}L${pt(4, 5)}${tp ? '' : 'L' + pt(0, 10)}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
    for (let t = 0; t <= hasta; t++) d += `<circle cx="${f1(P(0, t)[0])}" cy="${f1(P(0, t)[1])}" r="4.5" fill="#fff" stroke="${AZ}" stroke-width="2.2"/>`;
    for (let k = 0; k <= (tp ? 3 : 6); k++) { const e = nave(k), [x, y] = P(e.x, e.t), lado = sis == 'vuelta' ? -1 : 1; d += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${k == 3 ? 8 : 5.5}" fill="${k == 3 ? AMB : '#fff'}" stroke="${INK}" stroke-width="2.2"/>` + (k > 0 && k != 3 && k < 6 ? T(f1(x + lado * 13), f1(y + (sis == 'tierra' ? (k < 3 ? 16 : -6) : 5)), k, { f: INK, w: 700, a: lado > 0 ? 'start' : 'end' }) : ''); }
    if (A.lin && !tp) d += `<circle cx="${f1(P(0, 1.8)[0])}" cy="${f1(P(0, 1.8)[1])}" r="7" fill="${NAR}"/><circle cx="${f1(P(0, 8.2)[0])}" cy="${f1(P(0, 8.2)[1])}" r="7" fill="${NAR}"/>`;
    // el suceso de ahora y su «ahora» en el sistema elegido
    { const e = nave(A.tau), tE = ahora(e, b), [x, y] = P(e.x, e.t), [x2, y2] = P(0, tE); d += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${VER}" stroke-width="2.4" stroke-dasharray="7 4"/><circle cx="${f1(x2)}" cy="${f1(y2)}" r="8" fill="none" stroke="${VER}" stroke-width="3"/><circle cx="${f1(x)}" cy="${f1(y)}" r="10" fill="none" stroke="${VER}" stroke-width="3"/>`; }
    d += '</g>';
    // rótulos
    const [ex, ey] = P(0, hasta), [sx] = P(4, sis == 'tierra' ? 10 : 0);
    d += T(f1(ex), f1(ey - 14), 'Tierra', { a: 'middle', f: AZ, w: 700 });
    if (sis == 'tierra') {
      d += T(X0 + 4 * u, Y0 - 10 * u - 14, 'estrella', { a: 'middle', f: ORO, w: 700 });
      const yb = Y0 - 5 * u + (tp ? 26 : 0);
      d += `<rect x="${X0 + 4 * u + 12}" y="${yb - 34}" width="184" height="68" rx="8" fill="#fff" stroke="${INK}"/>${T(X0 + 4 * u + 22, yb - 12, 'da la vuelta', { w: 700 })}${T(X0 + 4 * u + 22, yb + 8, 'nave: 3 años', { f: ORO, w: 650 })}${T(X0 + 4 * u + 22, yb + 27, 'Tierra: 5 años', { f: AZ, w: 650 })}`;
      if (A.lin) {
        const rx = X0 + 1.9 * u, ry1 = Y0 - 3.32 * u - 9, ry2 = Y0 - 6.68 * u + 20;
        d += T(rx, ry1, '«ahora» de la nave (ida)', { a: 'middle', f: ORO, w: 650, x: `transform="rotate(-38.66 ${rx} ${ry1})"` });
        if (!tp) d += T(rx, ry2, '«ahora» de la nave (vuelta)', { a: 'middle', f: '#0b6f8c', w: 650, x: `transform="rotate(38.66 ${rx} ${ry2})"` })
          + T(X0 - 58, Y0 - 1.8 * u + 5, '1,8', { a: 'end', f: NAR, w: 700 }) + T(X0 - 58, Y0 - 8.2 * u + 5, '8,2', { a: 'end', f: NAR, w: 700 }) + T(X0 - 26, Y0 - 5 * u, '6,4 años', { a: 'middle', f: NAR, w: 700, x: `transform="rotate(-90 ${X0 - 26} ${Y0 - 5 * u})" dy="5"` });
      }
      if (tp) d += tapadoClaro(X0 - 84, Y0 - 10 * u - 10, 4 * u + 94, 5 * u - 2, 'tapado: la vuelta') + T(X0 + 4 * u + 22, Y0 - 9 * u, 'Vota antes de volver.', { f: MUT });
      else d += `<rect x="${X0 + 4 * u + 12}" y="${Y0 - 9.7 * u}" width="184" height="118" rx="8" fill="#fdf6e3" stroke="#d9a441" stroke-dasharray="5 4"/>` + ['Al cambiar de sistema', 'cambia qué instante de', 'la Tierra es «ahora».', 'Al reloj de la Tierra', 'no le pasa nada.'].map((t, i) => T(X0 + 4 * u + 22, Y0 - 9.7 * u + 24 + i * 21, t, { w: i > 2 ? 700 : 500 })).join('');
    } else {
      const bx = sis == 'ida' ? W - 250 : 20, [tx2, ty2] = P(4, 5);
      d += `<rect x="${bx}" y="60" width="232" height="128" rx="8" fill="#fdf6e3" stroke="#d9a441" stroke-dasharray="5 4"/>` + (sis == 'ida' ? ['En este sistema la nave', 'está quieta en la ida y', 'la Tierra se aleja a 0,8 · c.', 'Para alcanzarla, la nave', 'vuelve a 0,976 · c.'] : ['En este sistema la nave', 'está quieta en la vuelta y', 'la Tierra se acerca a 0,8 · c.', 'En la ida, la nave iba', 'a 0,976 · c.']).map((t, i) => T(bx + 12, 84 + i * 21, t, { w: i > 2 ? 700 : 500 })).join('');
      d += sis == 'ida' ? T(f1(tx2 + 14), f1(ty2 + 5), 'da la vuelta', { w: 700 }) : T(f1(tx2 + 14), f1(ty2 - 2), 'da la', { w: 700 }) + T(f1(tx2 + 14), f1(ty2 + 16), 'vuelta', { w: 700 });
      { const [qx, qy] = P(4, sis == 'ida' ? 8.6 : 1.4); d += T(f1(qx + 10), f1(qy + (sis == 'ida' ? 0 : 8)), 'estrella', { f: ORO, w: 700 }); }
      if (A.lin) d += T(f1(P(0, 1.8)[0] - 12), f1(P(0, 1.8)[1] + (sis == 'ida' ? 5 : -1)), '1,8', { a: 'end', f: NAR, w: 700 }) + T(f1(P(0, 8.2)[0] - 12), f1(P(0, 8.2)[1] + (sis == 'ida' ? 5 : -1)), '8,2', { a: 'end', f: NAR, w: 700 });
    }
    d += T(22, H - 12, A.luz ? 'Felicitaciones de año nuevo de la Tierra: a la nave le llega 1 en la ida y 9 en la vuelta.' : tp ? 'Puntos blancos: un año de cada reloj. En verde, el «ahora» elegido.' : 'Puntos blancos: un año de cada reloj. La nave marca 6; la Tierra, 10.', { f: MUT }).replace('<text', A.luz ? `<text textLength="${W - 44}" lengthAdjust="spacingAndGlyphs"` : '<text');
    return d;
  }
  function cuentaGem() {
    if (tap('gemelos')) return `<div class="caja"><h3 class="baja">Medido en la Tierra, la ida</h3>${kv('4 años luz / 0,8 · c', '5 años')}${kv('reloj de la nave: 5 / γ', '3 años')}</div>
      <div class="caja"><h3 class="oro">Medido en la nave, la ida</h3>${kv('la Tierra se aleja 3 años a 0,8 · c', '')}${kv('reloj de la Tierra: 3 / γ', '1,8 años')}<div class="mut">Cada uno mide que el reloj del otro va lento.</div></div>
      <div class="tapa gr">Tapado: la vuelta y el reencuentro</div>`;
    return `<div class="caja"><h3 class="baja">Medido en la Tierra</h3>${kv('ida 4 / 0,8 = 5 años, y vuelta', '5 + 5 = 10')}${kv('nave: 5 / γ = 3 años por tramo', '3 + 3 = 6')}</div>
      <div class="caja"><h3 class="oro">Medido en la nave <span>· 1,8 + 6,4 + 1,8 = 10</span></h3>${kv('la Tierra avanza 3 / γ por tramo', '1,8')}${kv('cambio de «ahora» al dar la vuelta', '6,4', 'sube')}</div>
      <div class="res azul"><span>Tierra: 10 años</span><span class="oro">Nave: 6 años</span></div>
      <div class="nota">La diferencia <b>no la causa el frenazo</b>: se acumula en los dos tramos rectos.</div>`;
  }
  function setTau(x) { A.tau = clamp(Math.round(x * 10) / 10, 0, tmax()); }
  function setV(v) { A.v = clamp(Math.round(v * 100) / 100, 0, .9); A.t = 0; A.run = false; A.fin = false; }

  const VOTO5 = { id: 'avez', nota: 'antes de medir', q: 'Un destello sale del centro de la nave. ¿Llega a la vez a los dos extremos?', o: ['Sí, siempre: sale del centro', 'En la nave sí; en el andén, no', 'Sí: solo cambia cuándo se ve'], ok: 1, btn: 'Destapar los relojes',
    e: 'A la vez en la nave y no en el andén, y los dos miden bien. No es por lo que tarda la luz en llegar a quien mira: «a la vez» depende del sistema.', sig: ['ir:gemelos', 'Los gemelos ›'] };
  const VOTO6 = { id: 'gemelos', nota: 'antes de volver', q: 'Al reencontrarse, ¿quién es más joven?', o: ['El viajero', 'El de la Tierra: se mueve ella', 'Ninguno: el movimiento es relativo'], ok: 0, btn: 'Destapar la vuelta',
    e: '6 años frente a 10. No son equivalentes: la nave cambia de sistema inercial al dar la vuelta; la Tierra, no. Basta la relatividad especial.' };
  MODOS.gemelos = {
    nombre: '¿A la vez? Gemelos', votos: ['avez', 'gemelos'], ini,
    lay: () => A.paso == 'avez' ? LAY_ANCHA(364) : LAY_VISOR(374),
    lee(P) {
      if (P.get('paso') == 'gemelos') A.paso = 'gemelos';
      if (P.has('v')) A.v = clamp(+P.get('v') || 0, 0, .9);
      if (P.get('med') == 'nave' && !tap('avez')) A.med = 'nave';
      if (P.has('tau')) A.tau = clamp(+P.get('tau') || 0, 0, tmax());
      const s = P.get('sis'); if (BETA[s] !== undefined && !tap('gemelos')) A.sis = s;
      if (P.get('lin') == '0') A.lin = false;
      if (P.get('luz') == '1') A.luz = true;
    },
    enlace: () => A.paso == 'avez' ? { paso: 'avez', v: A.v, med: A.med == 'nave' ? 'nave' : '' } : { paso: 'gemelos', tau: A.tau, sis: A.sis == 'tierra' ? '' : A.sis, lin: A.lin ? '' : 0, luz: A.luz ? 1 : '' },
    barra() {
      const tp = tap('gemelos'), tt = tp ? 'Tapado hasta que se vote' : '';
      return `<span class="rot">Paso</span>` + chip('ir:avez', '1 · ¿A la vez?', A.paso == 'avez') + chip('ir:gemelos', '2 · Los gemelos', A.paso == 'gemelos')
        + (A.paso == 'gemelos' ? `<span class="rot" style="margin-left:10px">Sistema</span>` + seg([['sis:tierra', 'Tierra'], ['sis:ida', 'nave, ida', tp, tt], ['sis:vuelta', 'nave, vuelta', tp, tt]], 'sis:' + A.sis, '', 'Sistema de referencia del diagrama') + `<div class="ec">La nave cambia de sistema <span class="dh na">la Tierra, no</span></div>`
          : `<div class="ec">Dos sucesos a la vez en un sistema <span class="dh na">no lo son en otro</span></div>`);
    },
    fondo: (W, H) => A.paso == 'avez' ? fondoAvez(W, H) : `<rect width="${W}" height="${H}" fill="url(#visf)"/>`,
    vivo: (W, H) => A.paso == 'avez' ? vivoAvez(W, H) : vivoGem(W, H),
    desc() { if (A.paso == 'avez') { const G = geo(); return `Un destello sale del centro de una nave que pasa a ${bc(A.v)}. Medido en el andén llega atrás a los ${nf(G.t1, 1)} nanosegundos y delante a los ${nf(G.t2, 1)}.`; } return `Viaje de ida y vuelta a una estrella a 4 años luz a 0,8 c. Reloj de la nave: ${nf(A.tau, 1)} años.`; },
    titMan: () => A.paso == 'avez' ? 'Velocidad de la nave' : 'El viaje', notaMan: () => 'teclado: ← →',
    mandos() {
      if (A.paso == 'avez') {
        const tp = tap('avez');
        return `<div style="display:flex;align-items:baseline;gap:12px"><span class="gran" id="m-v">v = ${bc(A.v)}</span><span class="gam" id="m-g">γ = ${nf(gam(A.v), 2)}</span></div>
          <input type="range" min="0" max="0.9" step="0.01" value="${A.v}" data-i="v" aria-label="Velocidad de la nave, en fracción de c" aria-valuetext="${bc(A.v)}">
          <div class="esc"><span>0</span><span>0,45 · c</span><span>0,9 · c</span></div>` + marcha(A.run, A.t > 0 ? 'Seguir' : 'Encender el destello', 'Paso', A.fin)
          + `<div class="fila" style="margin-top:9px"><span class="mut">Medir en</span>${seg([['med:anden', 'el andén'], ['med:nave', 'la nave', tp, tp ? 'Tapado hasta que se vote' : '']], 'med:' + A.med, '', 'Sistema en el que se mide')}</div>
          <div class="fila" style="margin-top:9px">${sw('swtap', 'Relojes de la nave, tapados', tp)}</div>`;
      }
      return `<div style="display:flex;align-items:baseline;gap:12px"><span class="gran" style="font-size:24px">v = 0,8 · c</span><span class="gam" style="font-size:18px">γ = 5 / 3</span><span class="mut" style="margin-left:auto">estrella a 4 años luz</span></div>
        <div style="margin-top:8px;display:flex;justify-content:space-between"><b>Viaje</b><span class="mut" id="m-v">reloj de la nave: ${nf(A.tau, 1)} de 6 años</span></div>
        <input type="range" min="0" max="6" step="0.1" value="${A.tau}" data-i="tau" aria-label="Avance del viaje, en años del reloj de la nave" aria-valuetext="${nf(A.tau, 1)} años" style="--pista:linear-gradient(90deg,#f0c34a 0 50%,#35c3e6 50%)">
        <div class="esc"><span>sale</span><span>da la vuelta</span><span>regresa</span></div>` + marcha(A.rung, A.tau > 0 ? 'Seguir' : 'Salir', '+ 1 año', A.tau >= 6)
        + `<div class="fila" style="margin-top:9px;justify-content:space-between">${sw('lin', 'Líneas de «ahora»', A.lin)}${sw('luz', 'Lo que ve llegar', A.luz)}</div>`;
    },
    titDia: () => A.paso == 'avez' ? '¿A la vez?' : 'Dos caminos entre dos encuentros',
    notaDia: () => A.paso == 'avez' ? `relojes ${A.med == 'nave' ? 'de la nave' : 'del andén'}` : 'cada punto, un año',
    diag: (W, H) => A.paso == 'avez' ? diagAvez(W, H) : diagGem(W, H),
    cuenta: () => A.paso == 'avez' ? cuentaAvez() : cuentaGem(),
    notaCu: () => A.paso == 'avez' ? 'sin fórmulas nuevas' : 'las dos versiones',
    voto: () => A.paso == 'avez' ? VOTO5 : VOTO6,
    alDestapar(id) { if (id == 'gemelos' && A.paso == 'gemelos' && A.tau >= 3) A.rung = true; },
    alTapar() { if (tap('avez')) { A.med = 'anden'; A.t = 0; A.run = false; A.fin = false; } if (tap('gemelos')) { A.sis = 'tierra'; A.tau = Math.min(A.tau, 3); A.rung = false; } },
    accion(a, r) {
      if (a == 'ir') { A.paso = r[0]; A.run = A.rung = false; refresca(); const b = $(`#barra [data-a="ir:${r[0]}"]`); b && b.focus(); return; }
      if (a == 'med') { A.med = r[0]; A.t = 0; A.run = false; A.fin = false; pinta(); return; }
      if (a == 'sis') { A.sis = r[0]; pinta(); return; }
      if (a == 'swtap') { destapa(tap('avez')); return; }
      if (a == 'lin') { A.lin = !A.lin; pinta('md'); return; }
      if (a == 'luz') { A.luz = !A.luz; pinta('md'); return; }
      if (A.paso == 'avez') {
        const G = geo();
        if (a == 'play') { if (A.fin) { A.t = 0; A.fin = false; } A.run = !A.run; }
        if (a == 'paso') { if (A.fin) { A.t = 0; A.fin = false; } A.run = false; A.t = G.nav || A.t >= G.t1 - 1e-9 ? G.tFin : G.t1; if (A.t >= G.tFin - 1e-9) A.fin = true; di(G.nav ? `Relojes de la nave: ${nf(G.t0, 1)} nanosegundos. El destello llega a los dos extremos.` : `Relojes del andén: ${nf(A.t, 1)} nanosegundos. El destello llega ${A.fin ? 'delante' : 'atrás'}.`); }
        if (a == 'rei') { A.t = 0; A.run = false; A.fin = false; }
      } else {
        if (a == 'play') { if (A.tau >= 6) A.tau = 0; if (A.tau >= tmax()) { aviso('Vota y destapa la vuelta para seguir el viaje.'); return; } A.rung = !A.rung; }
        if (a == 'paso') { A.rung = false; if (A.tau >= 6) A.tau = 0; else if (A.tau >= tmax()) { aviso('Vota y destapa la vuelta para seguir el viaje.'); return; } else setTau(Math.floor(A.tau + 1 + 1e-9)); di(`Reloj de la nave: ${nf(A.tau, 1)} años. En la Tierra: ${nf(ahora(nave(A.tau), BETA[A.sis]), 1)} años.`); }
        if (a == 'rei') { A.tau = 0; A.rung = false; }
      }
      pinta('vmdc');
    },
    entrada(id, val) {
      if (id == 'v') { setV(val); pon('m-v', 'v = ' + bc(A.v)); pon('m-g', 'γ = ' + nf(gam(A.v), 2)); pinta('vdc'); }
      if (id == 'tau') { A.rung = false; if (val > tmax()) { const i = $('#man [data-i="tau"]'); if (i) i.value = tmax(); aviso('Vota y destapa la vuelta para seguir el viaje.'); } setTau(val); pon('m-v', `reloj de la nave: ${nf(A.tau, 1)} de 6 años`); pinta('vd'); }
    },
    flecha(s, may) { if (A.paso == 'avez') setV(A.v + s * (may ? .1 : .01)); else { A.rung = false; setTau(A.tau + s * (may ? 1 : .1)); } pinta('vmdc'); },
    tick(dt) {
      if (A.paso == 'avez' && A.run) {
        const G = geo(); A.t = Math.min(G.tFin, A.t + G.tFin / 4.5 * dt);
        if (A.t >= G.tFin) { A.run = false; A.fin = true; pinta('m'); }
        pinta('vd');
      } else if (A.paso == 'gemelos' && A.rung) {
        A.tau = Math.min(tmax(), A.tau + dt * 6 / 9);
        if (A.tau >= tmax()) { A.tau = tmax(); A.rung = false; pinta('m'); }
        const i = $('#man [data-i="tau"]'); if (i) i.value = A.tau; pon('m-v', `reloj de la nave: ${nf(A.tau, 1)} de 6 años`);
        pinta('vd');
      }
    },
    ayuda: () => `<ul><li><b>1 · ¿A la vez?</b> Un destello sale del centro de la nave hacia dos detectores, uno en cada extremo, cada uno con su reloj. Vota y enciende. Medido en el andén, el detector de atrás sale al encuentro de la luz y el de delante se aleja de ella: como la luz va a c también en el andén, llega antes atrás. Destapa los relojes de la nave: los dos marcan lo mismo.</li>
      <li><b>2 · Los gemelos.</b> Una nave va a una estrella a 4 años luz a 0,8 · c y vuelve. Avanza el viaje año a año y vota quién será más joven antes de destapar la vuelta. En el diagrama, cada punto es un año de cada reloj.</li>
      <li><b>Líneas de «ahora».</b> Unen cada año de la nave con el instante de la Tierra que es simultáneo para ella. Al dar la vuelta, la nave cambia de sistema y su «ahora» en la Tierra salta de 1,8 a 8,2 años: no le pasa nada al reloj de la Tierra, cambia el criterio de simultaneidad.</li>
      <li><b>Sistema.</b> El mismo diagrama, dibujado en el sistema de la Tierra, en el de la nave durante la ida o en el de la nave durante la vuelta. En ninguno está la nave quieta todo el viaje.</li>
      <li><b>Lo que ve llegar.</b> Las felicitaciones de año nuevo que la Tierra envía por radio. Lo que se ve llegar no es lo que se mide.</li></ul>`
  };
})();
