// Modo 2 · Muones: dilatación del tiempo y contracción de la longitud, la misma física contada en dos sistemas.
(function () {
  'use strict';
  const U = {}, TAU = 2.2, W0 = 648, YT = 64, YG = 588, XA = 70, XB = 452;   // vida media en μs; C vale también en km/μs
  function sortea(seed) { const r = rng(seed * 13 + 7), r2 = rng(seed + 99); U.tl = []; U.jx = []; for (let i = 0; i < 100; i++) { U.tl.push(-Math.log(1 - r()) * TAU); U.jx.push([(r2() - .5) * 1.6, r2()]); } }
  function ini() {
    Object.assign(U, { h: 10, v: .995, rel: true, sis: 'tierra', f: 0, run: false, fin: false, seed: 1 });
    for (let s = 1; s < 80; s++) { sortea(s); if (geo().llegan == 23) { U.seed = s; break; } }
    sortea(U.seed);
  }
  function geo() {
    const g = gam(U.v), ge = U.rel ? g : 1, T = U.h / (U.v * C), lam = U.v * C * TAU * ge, fi = U.tl.map(t => t * ge * U.v * C / U.h);
    return { g, ge, T, Tm: T / ge, lam, frac: Math.exp(-U.h / lam), fracC: Math.exp(-U.h / (U.v * C * TAU)), fi, llegan: fi.filter(x => x >= 1).length, k: (YG - YT) / U.h };
  }
  ini();
  function unoDe(fr) {
    if (fr * 100 >= .5) return Math.round(fr * 100) + ' de 100';
    const x = 1 / fr; let t;
    if (x < 1e4) t = miles(+x.toPrecision(2)); else if (x < 1e6) t = miles(+(x / 1000).toPrecision(2)) + ' mil'; else if (x < 1e9) t = nf(+(x / 1e6).toPrecision(2), 0) + ' millones'; else t = sci(x, 0).replace(/^1 · /, '');
    return '1 de cada ' + t;
  }
  const km = (x, d = 1) => nf(x, d) + ' km', mus = (x, d = 1) => nf(x, x >= 100 ? 0 : x < 10 ? 2 : d) + ' μs';
  const montes = (x, y, w) => `<path d="M${x} ${y}l${w * .06} -22l${w * .08} 14l${w * .09} -32l${w * .085} 28l${w * .09} -16l${w * .105} 22l${w * .1} -28l${w * .09} 24l${w * .105} -16l${w * .108} 18l${w * .088} -12V${y + 60}H${x}z" fill="url(#monte)"/>`;

  /* ---------- sistema de la Tierra ---------- */
  let ROT = '';
  function fondoTierra(W, H, G) {
    const k = G.k; let s = `<rect width="${W}" height="${H}" fill="url(#cielo)"/>` + estrellas(W, 300, 110, 5);
    for (let a = 2; a < U.h; a += 2) s += `<line x1="${XA}" y1="${YG - a * k}" x2="${XB}" y2="${YG - a * k}" stroke="#9fc4dc" stroke-opacity=".12"/>`;
    s += montes(0, YG, W) + `<rect x="0" y="${YG}" width="${W}" height="${H - YG}" fill="#0b131b"/>`;
    s += `<line x1="58" y1="${YT}" x2="58" y2="${YG}" stroke="${CLA}" stroke-width="1.5"/>`;
    const pt = U.h <= 5 ? 1 : U.h <= 10 ? 2 : 3;
    for (let a = 0; a <= U.h; a += pt) { const y = YG - a * k; s += `<line x1="52" y1="${y}" x2="58" y2="${y}" stroke="${CLA}" stroke-width="1.5"/>${T(46, y + 5, a, { a: 'end', f: CLA })}`; }
    s += T(14, 36, 'altura (km)', { f: CLA });
    s += `<rect x="${XA}" y="${YT - 3}" width="${XB - XA}" height="6" rx="3" fill="${AMB}" opacity=".35" filter="url(#blur2)"/><line x1="${XA}" y1="${YT}" x2="${XB}" y2="${YT}" stroke="${AMB}" stroke-width="1.5" stroke-dasharray="2 5"/>`;
    s += `<line x1="296" y1="4" x2="268" y2="${YT - 2}" stroke="#fff3c4" stroke-width="2"/><circle cx="268" cy="${YT}" r="13" fill="url(#glow)"/>` + T(304, 22, 'rayo cósmico', { f: CLA }) + T(76, 52, 'aquí nacen 100 muones', { f: AMB, w: 650 });
    // marcas de distancia típica
    const d1 = U.v * C * TAU, d2 = d1 * G.g, rot = (y, c, a, b) => `<g><rect x="96" y="${y + 7}" width="${Math.max(a.length, b.length) * 7.9 + 20}" height="46" rx="7" fill="#0a131c" fill-opacity=".86" stroke="${c}" stroke-opacity=".7"/>${T(106, y + 26, a, { f: c, w: 700 })}${T(106, y + 45, b, { f: BLA })}</g>`;
    const y1 = YT + d1 * k, y2 = YT + d2 * k, cab2 = U.rel && d2 < U.h - .2, bajo1 = cab2 && y2 - y1 < 62;
    ROT = ''; if (cab2) s += `<line x1="62" y1="${y2}" x2="${XB}" y2="${y2}" stroke="#7dffb0" stroke-width="1.6" stroke-dasharray="7 5"/>`;
    s += `<line x1="62" y1="${y1}" x2="${XB}" y2="${y1}" stroke="#ff9db0" stroke-width="1.6" stroke-dasharray="7 5"/>`; ROT += (bajo1 ? '' : rot(Math.min(y1, YG - 130), '#ff9db0', `v · τ = ${km(d1, 2)}`, 'distancia típica sin relatividad'));
    if (cab2) ROT += rot(Math.min(y2, YG - 70), '#7dffb0', `γ · v · τ = ${km(d2)}`, 'distancia típica en una vida media');
    else if (U.rel) ROT += `<g><rect x="96" y="${YG - 74}" width="336" height="46" rx="7" fill="#0a131c" fill-opacity=".86" stroke="#7dffb0" stroke-opacity=".7"/>${T(106, YG - 55, `γ · v · τ = ${km(d2)}`, { f: '#7dffb0', w: 700 })}${T(106, YG - 36, 'más que toda la altura: llega la mayoría', { f: BLA })}</g>`;
    if (bajo1) ROT += rot(y1 - 66 < YT ? y2 + 52 : y1 - 62, '#ff9db0', `v · τ = ${km(d1, 2)}`, 'distancia típica sin relatividad');
    // detector
    s += `<rect x="${XA}" y="${YG - 2}" width="${XB - XA}" height="9" rx="2" fill="url(#acero)"/><rect x="${XA}" y="${YG + 7}" width="${XB - XA}" height="4" fill="#0f5d78"/>`;
    for (let i = 0; i < 12; i++) s += `<line x1="${XA + i * 34.7}" y1="${YG - 2}" x2="${XA + i * 34.7}" y2="${YG + 7}" stroke="#2c3944" stroke-width="1"/>`;
    return s;
  }
  const xi = i => 78 + i * 3.72 + U.jx[i][0];
  function trazas(G, yT, yG) {
    let s = '', hits = '', vivos = 0; const f = U.f;
    G.fi.forEach((fi, i) => {
      const x = xi(i).toFixed(1), lleg = fi >= 1, fe = Math.min(f, fi, 1), ye = (yT + fe * (yG - yT) - (lleg && f >= 1 ? 4 + U.jx[i][1] * 4 : 0)).toFixed(1), muerto = f >= fi && !lleg;
      if (f > 0) s += `<line x1="${x}" y1="${yT}" x2="${x}" y2="${ye}" stroke="#bdefff" stroke-width="${lleg ? 1.7 : 1.2}" opacity="${muerto ? .32 : lleg ? .8 : .6}"/>`;
      if (muerto) s += `<circle cx="${x}" cy="${ye}" r="4.5" fill="url(#glow)" opacity=".9"/><circle cx="${x}" cy="${ye}" r="1.4" fill="#fff3c4"/>`;
      else { vivos++; if (f < 1) s += `<circle cx="${x}" cy="${ye}" r="2.2" fill="#eaffff"/>`; else hits += `<circle cx="${x}" cy="${yG - 4}" r="8" fill="url(#glowc)"/><circle cx="${x}" cy="${yG - 4}" r="2.2" fill="#eaffff"/>`; }
    });
    return { s, hits, vivos };
  }
  function contador(x, y, w, G, fin) {
    return tap('muones') ? tapadoSVG(x, y, w, 34, 'contador tapado') : `<g><rect x="${x}" y="${y}" width="${w}" height="34" rx="8" fill="#06202c" stroke="${CIAN}" stroke-width="1.4"/>${T(x + 14, y + 23, 'DETECTOR', { f: CIAN, w: 700, x: 'letter-spacing="1"' })}${T(x + w - 10, y + 24, fin ? `${G.llegan} de 100` : '· · ·', { a: 'end', f: '#eaffff', w: 700, s: 19 })}</g>`;
  }
  function vivoTierra(W, H, G) {
    const tr = trazas(G, YT, YG), f = U.f, yf = YT + Math.min(f, 1) * (YG - YT);
    let s = tr.s + ROT;
    if (!tap('muones')) s += tr.hits; else s += tapadoSVG(XA - 6, YG - 18, XB - XA + 12, 32, '');
    if (f > 0 && f < 1 && !tap('muones')) s += `<rect x="${XB - 104}" y="${f1(clamp(yf - 12, YT + 6, YG - 50))}" width="98" height="24" rx="12" fill="#0a131c" fill-opacity=".85" stroke="#4d6477"/>` + T(XB - 55, clamp(yf - 12, YT + 6, YG - 50) + 17, `quedan ${tr.vivos}`, { a: 'middle', f: '#eaffff', w: 650 });
    s += contador(XA, YG + 18, 250, G, f >= 1);
    s += lectura(208, 4, 164, `Tierra: ${mus(f * G.T)}`, CIAN, '', { h: 26, s: 16 });
    s += T(336, YG + 41, U.rel ? 'no cambia al cambiar de sistema →' : 'sin relatividad: cuenta clásica', { f: CLA }).replace('<text', `<text textLength="${U.rel ? 290 : 240}" lengthAdjust="spacingAndGlyphs"`);
    // recuadro: el otro sistema, a la misma escala
    const ix = 466, iy = 64, iw = 170, ih = 524;
    s += `<g><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="10" fill="#070d16" fill-opacity=".93" stroke="#4d6477"/>${T(ix + 12, iy + 24, 'Sistema del muón', { f: BLA, w: 700, s: 16 })}${T(ix + 12, iy + 44, 'misma escala', { f: CLA })}`;
    if (!U.rel) s += ['Sin relatividad,', 'en el sistema del', 'muón todo mide', 'igual: 10 km y', 'la misma duración.'].map((t, i) => T(ix + 85, iy + 200 + i * 22, t.replace('10 km', nf(U.h, 0) + ' km'), { a: 'middle', f: CLA })).join('');
    else {
      const my = iy + 92, sh = (YG - YT) / G.g, gy = my + (1 - Math.min(f, 1)) * sh, cid = 'cl-mu';
      s += `<clipPath id="${cid}"><rect x="${ix + 2}" y="${iy + 52}" width="${iw - 4}" height="${iy + 352 - iy - 52}"/></clipPath><g clip-path="url(#${cid})">
        <rect x="${ix + 14}" y="${f1(gy - sh)}" width="${iw - 28}" height="${f1(sh)}" fill="url(#cielo)" stroke="#9fc4dc" stroke-opacity=".5"/>
        <path d="M${ix + 14} ${f1(gy)}l16-5 18 3 22-8 20 6 22-5 22 4 22-6V${f1(gy + 10)}H${ix + 14}z" fill="#16222e"/><rect x="${ix + 14}" y="${f1(gy + 10)}" width="${iw - 28}" height="5" fill="url(#acero)"/>
        <line x1="${ix + 150}" y1="${f1(gy - sh + 2)}" x2="${ix + 150}" y2="${f1(gy - 2)}" stroke="${AMB}" stroke-width="2" marker-start="url(#fy)" marker-end="url(#fy)"/>
        <line x1="${ix + 30}" y1="${f1(gy + 46)}" x2="${ix + 30}" y2="${f1(gy + 22)}" stroke="${BLA}" stroke-width="3" marker-end="url(#fw)"/>${T(ix + 42, f1(gy + 40), bc(U.v, 3), { f: BLA, w: 700 })}</g>
        <circle cx="${ix + 85}" cy="${my}" r="18" fill="url(#glowc)"/><circle cx="${ix + 85}" cy="${my}" r="5" fill="#eaffff"/>`;
      s += T(ix + 85, iy + 376, 'el muón, quieto', { a: 'middle', f: CIAN, w: 600 }) + T(ix + 85, iy + 396, `su reloj: ${mus(f * G.Tm)}`, { a: 'middle', f: CIAN });
      s += T(ix + 85, iy + 422, `${nf(U.h, 0)} km / γ = ${km(U.h / G.g, U.h / G.g < 10 ? 2 : 1)}`, { a: 'middle', f: AMB, w: 700 }) + T(ix + 85, iy + 441, 'más corta, no más estrecha', { a: 'middle', f: CLA }).replace('<text', '<text textLength="150" lengthAdjust="spacingAndGlyphs"');
    }
    s += tap('muones') ? tapadoSVG(ix + 12, iy + ih - 68, iw - 24, 56, 'tapado') : `<rect x="${ix + 12}" y="${iy + ih - 68}" width="${iw - 24}" height="56" rx="8" fill="#06202c" stroke="${CIAN}"/>${T(ix + 85, iy + ih - 45, 'el detector cuenta', { a: 'middle', f: CIAN })}${T(ix + 85, iy + ih - 22, f >= 1 ? `${G.llegan} de 100` : '· · ·', { a: 'middle', f: '#eaffff', w: 700, s: 19 })}`;
    s += '</g>' + lenta(0, 22, `Cámara lenta: ${factorTxt(1.08e5 / S.vel)}`, !U.run, 636);
    return s;
  }

  /* ---------- sistema del muón ---------- */
  function vivoMuon(W, H, G) {
    const f = Math.min(U.f, 1), yM = 150, sh = (YG - YT) / G.g, gy = yM + (1 - f) * sh;
    let s = `<rect width="${W}" height="${H}" fill="#04070d"/>` + estrellas(W, H, 150, 5);
    // la atmósfera, contraída, sube hacia los muones
    s += `<clipPath id="cl-at"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath><g clip-path="url(#cl-at)"><rect x="${XA - 8}" y="${f1(gy - sh)}" width="${XB - XA + 16}" height="${f1(sh)}" fill="url(#cielo)" stroke="#9fc4dc" stroke-opacity=".45"/>
      <line x1="${XA}" y1="${f1(gy - sh)}" x2="${XB}" y2="${f1(gy - sh)}" stroke="${AMB}" stroke-width="1.5" stroke-dasharray="2 5"/>
      <path d="M${XA - 8} ${f1(gy)}l30-9 34 6 40-14 38 11 42-9 40 7 42-11 38 9 42-8 12 4V${f1(gy + 12)}H${XA - 8}z" fill="#16222e"/>
      <rect x="${XA}" y="${f1(gy - 2)}" width="${XB - XA}" height="9" rx="2" fill="url(#acero)"/><rect x="${XA}" y="${f1(gy + 7)}" width="${XB - XA}" height="4" fill="#0f5d78"/>
      <rect x="${XA - 8}" y="${f1(gy + 11)}" width="${XB - XA + 16}" height="${H}" fill="url(#monte)"/>${[60, 130, 210, 300, 400].map(d => `<path d="M${XA - 8} ${f1(gy + 11 + d)}q${(XB - XA) / 4} ${d % 20 ? 8 : -8} ${(XB - XA) / 2 + 8} 0t${(XB - XA) / 2 + 8} 0" fill="none" stroke="#3a4d5f" stroke-opacity=".5"/>`).join('')}</g>`;
    s += `<line x1="30" y1="${f1(gy - sh)}" x2="30" y2="${f1(gy)}" stroke="${AMB}" stroke-width="2" marker-start="url(#fy)" marker-end="url(#fy)"/>`;
    const ty = Math.min(YG - 60, gy + 44);
    s += T(XA + 8, ty, `toda la atmósfera: ${nf(U.h, 0)} km / γ = ${km(U.h / G.g, U.h / G.g < 10 ? 2 : 1)}`, { f: AMB, w: 700 }) + T(XA + 8, ty + 20, 'más corta, no más estrecha', { f: CLA });
    if (f < 1) s += `<line x1="${XB - 30}" y1="${f1(ty + 22)}" x2="${XB - 30}" y2="${f1(ty - 22)}" stroke="${BLA}" stroke-width="3" marker-end="url(#fw)"/>` + T(XB - 42, ty + 46, `la Tierra sube a ${bc(U.v, 3)}`, { a: 'end', f: BLA, w: 700 });
    // los muones, quietos
    let vivos = 0;
    G.fi.forEach((fi, i) => {
      const x = xi(i).toFixed(1), y = (yM - 10 + U.jx[i][1] * 20).toFixed(1), muerto = U.f >= fi && fi < 1;
      if (muerto) s += `<circle cx="${x}" cy="${y}" r="4.5" fill="url(#glow)" opacity=".55"/><circle cx="${x}" cy="${y}" r="1.2" fill="#fff3c4" opacity=".7"/>`;
      else { vivos++; s += `<circle cx="${x}" cy="${y}" r="${U.f >= 1 ? 8 : 6}" fill="url(#glowc)"/><circle cx="${x}" cy="${y}" r="2.2" fill="#eaffff"/>`; }
    });
    s += T(XA, yM - 34, '100 muones, quietos en su sistema', { f: CIAN, w: 650 }) + (tap('muones') || U.f <= 0 || U.f >= 1 ? '' : T(XB, yM - 34, `quedan ${vivos}`, { a: 'end', f: '#eaffff', w: 650 }));
    s += lectura(96, 20, 164, `muón: ${mus(U.f * G.Tm)}`, CIAN, '', { h: 28, s: 16 });
    s += `<rect x="0" y="${H - 44}" width="${W}" height="44" fill="#04070d" fill-opacity=".8"/>` + contador(XA, YG + 18, 250, G, U.f >= 1) + T(336, YG + 41, '← no cambia al cambiar de sistema', { f: CLA }).replace('<text', '<text textLength="290" lengthAdjust="spacingAndGlyphs"');
    // recuadro: sistema de la Tierra en pequeño
    const ix = 466, iy = 64, iw = 170, ih = 524, y0 = iy + 70, y1 = iy + 330, yy = y0 + f * (y1 - y0);
    s += `<g><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="10" fill="#070d16" fill-opacity=".93" stroke="#4d6477"/>${T(ix + 12, iy + 24, 'Sistema de la Tierra', { f: BLA, w: 700, s: 16 }).replace('<text', '<text textLength="146" lengthAdjust="spacingAndGlyphs"')}${T(ix + 12, iy + 44, 'a otra escala', { f: CLA })}
      <rect x="${ix + 50}" y="${y0}" width="70" height="${y1 - y0}" fill="url(#cielo)" stroke="#9fc4dc" stroke-opacity=".5"/><rect x="${ix + 50}" y="${y1}" width="70" height="5" fill="url(#acero)"/>
      <line x1="${ix + 85}" y1="${y0}" x2="${ix + 85}" y2="${f1(yy)}" stroke="#bdefff" stroke-width="1.6" opacity=".7"/><circle cx="${ix + 85}" cy="${f1(yy)}" r="9" fill="url(#glowc)"/><circle cx="${ix + 85}" cy="${f1(yy)}" r="2.6" fill="#eaffff"/>
      <line x1="${ix + 136}" y1="${y0 + 2}" x2="${ix + 136}" y2="${y1 - 2}" stroke="${AMB}" stroke-width="2" marker-start="url(#fy)" marker-end="url(#fy)"/>
      ${T(ix + 85, iy + 376, `atmósfera: ${nf(U.h, 0)} km`, { a: 'middle', f: AMB, w: 700 })}${T(ix + 85, iy + 396, 'es su longitud propia', { a: 'middle', f: CLA })}
      ${T(ix + 85, iy + 422, `relojes: ${mus(U.f * G.T)}`, { a: 'middle', f: CIAN, w: 600 })}${T(ix + 85, iy + 441, 'vida media: ' + mus(TAU * G.g, 0), { a: 'middle', f: CIAN })}`;
    s += tap('muones') ? tapadoSVG(ix + 12, iy + ih - 68, iw - 24, 56, 'tapado') : `<rect x="${ix + 12}" y="${iy + ih - 68}" width="${iw - 24}" height="56" rx="8" fill="#06202c" stroke="${CIAN}"/>${T(ix + 85, iy + ih - 45, 'el detector cuenta', { a: 'middle', f: CIAN })}${T(ix + 85, iy + ih - 22, U.f >= 1 ? `${G.llegan} de 100` : '· · ·', { a: 'middle', f: '#eaffff', w: 700, s: 19 })}`;
    s += '</g>' + lenta(0, 22, `Cámara lenta: ${factorTxt(1.08e5 * G.g / S.vel)} (tiempo del muón)`, !U.run, 636);
    return s;
  }

  function lanza() { U.seed++; sortea(U.seed); U.f = 0; U.fin = false; }
  function setV(v) { U.v = clamp(Math.round(v * 1000) / 1000, .9, .999); U.f = 0; U.run = false; U.fin = false; }
  MODOS.muones = {
    nombre: 'Muones', votos: ['muones'], ini,
    lay: () => ({ vis: [12, 108, 648, 648], man: [672, 108, 324, 312], ext: [672, 432, 324, 324], cu: [1008, 108, 346, 368], pi: [1008, 488, 346, 268] }),
    lee(P) {
      const h = +P.get('h'); if ([2, 5, 10, 15].includes(h)) U.h = h;
      if (P.has('v')) U.v = clamp(+P.get('v') || .995, .9, .999);
      if (P.get('rel') == '0') U.rel = false;
      if (P.get('sis') == 'muon' && U.rel) U.sis = 'muon';
    },
    enlace: () => ({ h: U.h, v: U.v, rel: U.rel ? '' : 0, sis: U.sis == 'muon' ? 'muon' : '' }),
    barra: () => `<span class="rot">Altura</span>` + [2, 5, 10, 15].map(h => chip('h:' + h, h + ' km', U.h == h)).join('') + `<div class="ec">Un muón típico se desintegra antes, <span class="dh ve">pero llega una fracción</span></div>`,
    fondo: (W, H) => U.sis == 'muon' ? '' : fondoTierra(W, H, geo()),
    vivo: (W, H) => U.sis == 'muon' ? vivoMuon(W, H, geo()) : vivoTierra(W, H, geo()),
    desc() { const G = geo(); return `Atmósfera de ${U.h} kilómetros. Cien muones a ${bc(U.v, 3)} en el sistema ${U.sis == 'muon' ? 'del muón' : 'de la Tierra'}.` + (U.f >= 1 && !tap('muones') ? ` Llegan ${G.llegan}.` : ''); },
    titMan: () => 'Lanzamiento', notaMan: () => 'teclado: ← →',
    mandos() {
      const g = gam(U.v);
      return `<div style="display:flex;align-items:baseline;gap:10px"><span class="gran" id="m-v" style="font-size:24px">v = ${bc(U.v, 3)}</span><span class="gam" id="m-g" style="font-size:18px">γ = ${nf(g, 1)}</span></div>
        <input type="range" min="0.9" max="0.999" step="0.001" value="${U.v}" data-i="v" aria-label="Velocidad de los muones, en fracción de c" aria-valuetext="${bc(U.v, 3)}">
        <div class="esc"><span>0,9 · c</span><span>0,999 · c</span></div>`
        + marcha(U.run, U.f > 0 && !U.fin ? 'Seguir' : 'Lanzar 100', 'Paso', false)
        + `<div class="fila" style="margin-top:9px"><span class="mut">Sistema</span>${seg([['sis:tierra', 'de la Tierra'], ['sis:muon', 'del muón', !U.rel, U.rel ? '' : 'Activa «Con relatividad» para cambiar de sistema']], 'sis:' + U.sis, 'f1 ancho', 'Sistema de referencia')}</div>
        <div class="fila" style="margin-top:9px;justify-content:space-between">${sw('rel', 'Con relatividad', U.rel)}</div>
        <div class="fila" style="margin-top:6px;justify-content:space-between">${sw('swtap', 'Contador tapado', tap('muones'))}</div>`;
    },
    titExt: () => '¿Quién mide qué?', notaExt: () => 'propio en verde',
    ext() {
      const G = geo();
      if (!U.rel) return `<div class="caja"><h3>¿Cuánto dura el viaje?</h3>${kv('Para todos, lo mismo', mus(G.T))}<div class="mut">La cuenta clásica supone un tiempo único.</div></div>
        <div class="caja"><h3>¿Cuánto mide la atmósfera?</h3>${kv('Para todos, lo mismo', km(U.h, 0))}<div class="mut">Y una longitud única.</div></div>
        <div class="nota">Así casi ningún muón llegaría al suelo. Pero llegan: se miden cada día.</div>`;
      return `<div class="caja"><h3>¿Cuánto dura el viaje?</h3>
        ${kv('Reloj del muón <span class="mut">· uno solo</span>', mus(G.Tm), 'prop')}${kv('Relojes de la Tierra <span class="mut">· dos</span>', mus(G.T))}
        <div class="mut">Propio: lo mide un solo reloj, presente en la salida y en la llegada.</div></div>
        <div class="caja"><h3>¿Cuánto mide la atmósfera?</h3>
        ${kv('En la Tierra <span class="mut">· en reposo</span>', km(U.h, 0), 'prop')}${kv('En el sistema del muón', km(U.h / G.g, U.h / G.g < 10 ? 2 : 1))}
        <div class="mut">Propia: donde la atmósfera está quieta.</div></div>`;
    },
    cuenta() {
      const G = geo(), n = G.Tm / TAU;
      let h = U.rel ? `<div class="caja"><h3 class="baja">En la Tierra: la vida media se dilata</h3>${kv('vida media γ · τ', mus(G.g * TAU, 0))}${kv('distancia típica γ · v · τ', km(G.lam))}</div>
        <div class="caja"><h3 class="oro">En el muón: la atmósfera mide menos</h3>${kv(`atmósfera ${nf(U.h, 0)} km / γ`, km(U.h / G.g, U.h / G.g < 10 ? 2 : 1))}${kv(`la cruza en ${mus(G.Tm)}`, nf(n, 2) + ' vidas medias')}</div>`
        : `<div class="caja gris"><h3>Cuenta clásica</h3>${kv('vida media τ', mus(TAU))}${kv('distancia típica v · τ', km(G.lam, 2))}${kv(`viaje de ${mus(G.T)}`, nf(n, 1) + ' vidas medias')}</div>`;
      if (tap('muones')) return h + `<div class="tapa gr">Tapado: cuántos predice la ley y cuántos llegan</div>`;
      h += `<div class="res azul"><span>La ley: e<sup>−${nf(n, 2)}</sup></span><span>${unoDe(G.frac)}</span></div><div class="res ver" style="margin-top:6px"><span>En este lanzamiento</span><span>${U.f >= 1 ? G.llegan + ' de 100' : '· · ·'}</span></div>`;
      if (U.rel) h += `<div class="kv mut" style="margin-top:5px"><span>Sin relatividad llegaría</span><b>${unoDe(G.fracC)}</b></div>`;
      return h;
    },
    notaCu: () => 'N / N₀ = e<sup>−t / τ</sup>, τ = 2,2 μs',
    voto() {
      const G = { g: gam(.995) };
      return { id: 'muones', nota: 'antes de lanzar', q: `De 100 muones que nacen a ${U.h} km, ¿cuántos llegan al suelo?`, o: ['Todos: van casi a c', 'Ninguno: no les da tiempo', 'Una parte, y se puede calcular'], ok: 2, btn: 'Destapar el contador',
        p: ['A casi c tardan muchas vidas medias de 2,2 μs.', 'La vida media no es el instante en que se desintegra cada uno.'],
        e: `Llega una fracción: la misma, se cuente con la vida media dilatada o con la atmósfera contraída.`, sig: ['modo:energia', 'Energía ›'] };
    },
    alDestapar() { if (U.f == 0) { U.run = true; } },
    accion(a, r) {
      if (a == 'h') { U.h = +r[0]; U.f = 0; U.run = false; U.fin = false; pinta(); return; }
      if (a == 'sis') { U.sis = r[0]; pinta(); return; }
      if (a == 'rel') { U.rel = !U.rel; if (!U.rel) U.sis = 'tierra'; U.f = 0; U.run = false; U.fin = false; pinta(); return; }
      if (a == 'swtap') { destapa(tap('muones')); return; }
      if (a == 'play') { if (U.fin || U.f == 0) { lanza(); U.run = true; } else U.run = !U.run; }
      if (a == 'paso') { if (U.fin) lanza(); U.run = false; avanza(Math.round((U.f + .1) * 10) / 10 - U.f); }
      if (a == 'rei') { U.f = 0; U.run = false; U.fin = false; }
      pinta('fvmxc');
    },
    entrada(id, val) { if (id == 'v') { setV(val); pon('m-v', 'v = ' + bc(U.v, 3)); pon('m-g', 'γ = ' + nf(gam(U.v), 1)); pinta('fvxc'); } },
    flecha(s, may) { setV(U.v + s * (may ? .01 : .001)); pinta('fvmxc'); },
    tick(dt) { if (U.run) { avanza(9.27 / geo().T * dt); pinta('vc'); } },
    ayuda: () => `<ul><li>Los rayos cósmicos crean muones en lo alto de la atmósfera. Su vida media es de 2,2 μs: a casi c, un muón típico recorre unos 0,66 km antes de desintegrarse. Aun así, en el suelo se detectan muchos.</li>
      <li><b>Vota</b> cuántos llegan antes de destapar el contador y pulsa <b>Lanzar 100</b>. Cada muón vive un tiempo distinto, sorteado: 2,2 μs es la vida media, no el momento en que se desintegra cada uno.</li>
      <li><b>Cambia de sistema.</b> En el de la Tierra, la vida media del muón se dilata. En el del muón, su vida media es la de siempre, pero la atmósfera que se le viene encima mide γ veces menos. El contador marca lo mismo.</li>
      <li>Quita <b>Con relatividad</b> para ver qué pasaría con la cuenta clásica, y cambia la altura o la velocidad.</li></ul>
      <p class="fino">Los 100 muones se dibujan repartidos a lo ancho para distinguirlos. La contracción solo afecta a la dirección del movimiento: la atmósfera es más corta, no más estrecha.</p>`
  };
  function avanza(d) {
    U.f = Math.min(1, U.f + d);
    if (U.f >= 1 && !U.fin) { U.run = false; U.fin = true; pinta('m'); if (!tap('muones')) di(`Llegan al suelo ${geo().llegan} de 100 muones.`); }
  }
})();
