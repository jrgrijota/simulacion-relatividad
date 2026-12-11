// Modo 3 · Energía: un electrón o un protón acelerados por una diferencia de potencial.
(function () {
  'use strict';
  const E = {};
  const PART = { e: { n: 'electrón', de: 'del electrón', mc2: 510998.95, kg: '9,11 · 10⁻³¹ kg', s: 'e⁻' }, p: { n: 'protón', de: 'del protón', mc2: 938.272e6, kg: '1,67 · 10⁻²⁷ kg', s: 'p' } };
  const CASOS = [['e', 511e3, 'Electrón · 511 kV'], ['p', 511e3, 'Protón · 511 kV'], ['p', 500e6, 'Protón · 500 MV']];
  function ini() { Object.assign(E, { part: 'e', V: 511e3, f: 0, run: false, coc: false }); }
  ini();
  const sig3 = x => +x.toPrecision(3);
  function fE(eV, d) { const [k, u] = eV < 1e3 ? [1, 'eV'] : eV < 999.5e3 ? [1e3, 'keV'] : eV < 999.5e6 ? [1e6, 'MeV'] : [1e9, 'GeV'], x = eV / k; return nf(x, d !== undefined ? d : x >= 100 ? 0 : x >= 10 ? 1 : 2) + ' ' + u; }
  const fV = V => V < 999.5e3 ? nf(sig3(V / 1e3), V < 9.995e3 ? 2 : V < 99.95e3 ? 1 : 0) + ' kV' : nf(sig3(V / 1e6), V < 9.995e6 ? 2 : V < 99.95e6 ? 1 : 0) + ' MV';
  const fV0 = V => fV(V).replace(/,0+ /, ' ').replace(/(,\d*?)0+ /, '$1 ');
  function geo() {
    const P = PART[E.part], eps = E.V / P.mc2, g = 1 + eps, b = Math.sqrt(1 - 1 / (g * g)), bcl = Math.sqrt(2 * eps);
    return { P, eps, g, b, bcl, Treal: 1 / C * Math.sqrt(g * g - 1) / (g - 1) * 1e-9 };
  }
  // posición y velocidad a lo largo del tubo (campo uniforme): fracción de tiempo f → fracción de recorrido
  function vuelo(G, f) { const gf = Math.sqrt(1 + f * f * (G.g * G.g - 1)); return { x: (gf - 1) / (G.g - 1), b: Math.sqrt(1 - 1 / (gf * gf)) }; }
  const coin = G => G.eps < .01;

  function vivo(W, H) {
    const G = geo(), P = G.P, el = E.part == 'e', tp = tap('electron'), V = vuelo(G, E.f), o = 14;
    let v = T(14, 24, `Tubo de vacío de 1 m: un ${P.n} cae por ${fV0(E.V)}`, { f: CLA }).replace('<text', '<text textLength="372" lengthAdjust="spacingAndGlyphs"');
    // fuente de alta tensión
    v += `<g filter="url(#som)"><rect x="118" y="${232 + o}" width="164" height="84" rx="8" fill="#1c2a37" stroke="#51606c"/><rect x="118" y="${232 + o}" width="164" height="16" rx="8" fill="#2b3c4c"/>
      <circle cx="132" cy="${240 + o}" r="3" fill="#7dffb0"/><rect x="132" y="${256 + o}" width="136" height="36" rx="5" fill="#06202c" stroke="#0f5d78"/></g>${T(200, 282 + o, fV0(E.V), { a: 'middle', f: CIAN, w: 700, s: 22 })}
      ${T(200, 308 + o, 'diferencia de potencial ΔV', { a: 'middle', f: CLA }).replace('<text', '<text textLength="150" lengthAdjust="spacingAndGlyphs"')}
      <path d="M132 ${240 + o}C70 ${240 + o} 52 ${220 + o} 52 ${176 + o}" fill="none" stroke="${el ? '#3d7fd0' : '#d0523d'}" stroke-width="3.5"/><path d="M268 ${240 + o}C330 ${240 + o} 348 ${220 + o} 348 ${176 + o}" fill="none" stroke="${el ? '#d0523d' : '#3d7fd0'}" stroke-width="3.5"/>
      ${T(66, 236 + o, el ? '−' : '+', { f: el ? '#8fc0ff' : '#ff9d8c', w: 700, s: 22 })}${T(322, 236 + o, el ? '+' : '−', { f: el ? '#ff9d8c' : '#8fc0ff', w: 700, s: 21 })}`;
    // tubo de vidrio
    const ty = 84 + o, cy = 130 + o;
    v += `<g filter="url(#som)"><rect x="22" y="${ty}" width="356" height="92" rx="46" fill="url(#vidrio)" stroke="#9fc4dc" stroke-width="1.5"/></g>
      <path d="M60 ${ty + 8}h280" stroke="#e9f6ff" stroke-width="2" opacity=".45" stroke-linecap="round"/><path d="M70 ${ty + 84}h260" stroke="#e9f6ff" stroke-width="1.5" opacity=".18" stroke-linecap="round"/>
      <rect x="44" y="${cy - 26}" width="14" height="52" rx="3" fill="url(#acerov)"/><path d="M58 ${cy - 12}q10 12 0 24" fill="none" stroke="#ffb347" stroke-width="3"/><circle cx="62" cy="${cy}" r="14" fill="url(#glow)" opacity=".8"/>
      <rect x="330" y="${cy - 32}" width="12" height="26" rx="2" fill="url(#laton)"/><rect x="330" y="${cy + 6}" width="12" height="26" rx="2" fill="url(#laton)"/>`;
    [96, 150, 196, 236, 270, 298].forEach((x, i) => v += `<path d="M${x} ${cy - 18}l8 0M${x + 5} ${cy - 21}l4 3-4 3" stroke="#9fc4dc" stroke-opacity="${.3 + .1 * i}" fill="none" stroke-width="1.3"/>`);
    const px = 68 + 248 * V.x;
    if (E.f > 0) v += `<rect x="68" y="${cy - 3}" width="${f1(px - 68)}" height="6" rx="3" fill="url(#haz)" opacity=".55"/><rect x="68" y="${cy - 6}" width="${f1(px - 68)}" height="12" rx="6" fill="${AMB}" opacity=".12" filter="url(#blur2)"/>`;
    v += `<circle cx="${f1(px)}" cy="${cy}" r="${el ? 17 : 20}" fill="url(#${el ? 'glowc' : 'glowr'})"/><circle cx="${f1(px)}" cy="${cy}" r="${el ? 5 : 6.5}" fill="${el ? '#eaffff' : '#ffe3e8'}"/>`;
    if (E.f >= 1) v += `<line x1="330" y1="${cy}" x2="372" y2="${cy}" stroke="${el ? CIAN : '#ff9db0'}" stroke-width="2.5" marker-end="url(#${el ? 'fc' : 'fw'})"/>`;
    v += T(48, ty - 10, el ? 'cátodo' : 'ánodo', { a: 'middle', f: CLA }) + T(336, ty - 10, el ? 'ánodo' : 'cátodo', { a: 'middle', f: CLA });
    // velocidad: tapada hasta votar
    const col = el ? CIAN : '#ffb3c1';
    if (tp) v += tapadoSVG(96, 196 + o - 12, 208, 30, 'velocidad tapada');
    else {
      v += T(200, 198 + o, E.f <= 0 ? 'en reposo' : E.f < 1 ? `va a ${bc(V.b, V.b < .1 ? 3 : 2)}` : `sale a ${bc(G.b, G.b < .1 ? 3 : 2)}`, { a: 'middle', f: col, w: 700, s: 17 });
      v += `<rect x="70" y="${206 + o}" width="260" height="6" rx="3" fill="#22313f"/><rect x="70" y="${206 + o}" width="${f1(260 * (E.f <= 0 ? 0 : V.b))}" height="6" rx="3" fill="${col}"/><line x1="330" y1="${202 + o}" x2="330" y2="${216 + o}" stroke="${NAR}" stroke-width="2"/>` + T(336, 213 + o, 'c', { f: '#ffb38a', w: 700 }) + T(64, 213 + o, '0', { a: 'end', f: CLA });
    }
    v += T(200, 350, `la masa ${P.de} no cambia: ${P.kg}`, { a: 'middle', f: CLA }).replace('<text', '<text textLength="340" lengthAdjust="spacingAndGlyphs"');
    v += lenta(12, 36, `Cámara lenta: ${factorTxt(2.6 / G.Treal / S.vel)}`, !E.run);
    return v;
  }
  function diag(W, H) {
    const G = geo(), P = G.P, tp = tap('electron');
    const gx = x => 66 + x / 3 * 480, gy = y => 300 - y / 1.8 * 262; let d = '';
    d += T(22, 24, 'Velocidad a la salida', { w: 700 }) + ejes(66, 300, 552, 36);
    [[0, '0'], [.5, '0,5 · c'], [1, 'c'], [1.5, '1,5 · c']].forEach(([y, t]) => d += `<line x1="62" y1="${gy(y)}" x2="552" y2="${gy(y)}" stroke="#e3e9ee"/>${T(56, gy(y) + 5, t, { a: 'end', f: MUT })}`);
    const u = P.mc2 * 3 < 20e6 ? 1e6 : 1e6, etq = x => E.coc ? nf(x, x % 1 ? 1 : 0) : x == 0 ? '0' : nf(x * P.mc2 / u, x * P.mc2 / u < 10 ? 2 : 0);
    [0, .5, 1, 1.5, 2, 2.5, 3].forEach(x => d += `<line x1="${gx(x)}" y1="300" x2="${gx(x)}" y2="305" stroke="#7d8d9a"/>${T(gx(x), 322, etq(x), { a: 'middle', f: MUT })}`);
    d += T(552, 344, E.coc ? 'energía cinética / energía en reposo, E<tspan baseline-shift="sub" font-size="11">c</tspan> / (m · c²)' : `energía cinética ${P.de}, E<tspan baseline-shift="sub" font-size="11">c</tspan> (MeV)`, { a: 'end', f: MUT });
    d += `<rect x="66" y="36" width="486" height="${gy(1) - 36}" fill="#fdeedd" opacity=".55"/><line x1="66" y1="${gy(1)}" x2="552" y2="${gy(1)}" stroke="${NAR}" stroke-width="2" stroke-dasharray="7 5"/>${T(546, gy(1) - 8, 'más rápido que la luz: imposible', { a: 'end', f: NAR, w: 650 })}`;
    if (tp) d += tapadoClaro(74, 60, 470, 232, 'tapado hasta que se vote: las dos cuentas');
    else {
      let pc = '', pr = ''; for (let x = 0; x <= 3.001; x += .02) { if (Math.sqrt(2 * x) <= 1.78) pc += (pc ? 'L' : 'M') + gx(x).toFixed(1) + ' ' + gy(Math.sqrt(2 * x)).toFixed(1); const g = 1 + x; pr += (pr ? 'L' : 'M') + gx(x).toFixed(1) + ' ' + gy(Math.sqrt(1 - 1 / (g * g))).toFixed(1); }
      d += `<path d="${pc}" fill="none" stroke="${GR}" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/><path d="${pr}" fill="none" stroke="${AZ}" stroke-width="3.2"/>`;
      d += T(gx(1.28), gy(1.68), 'cuenta clásica', { f: MUT, w: 650, a: 'end' }) + T(gx(2.95), gy(.97) + 24, 'cuenta relativista', { f: AZ, w: 650, a: 'end' });
      // casos de referencia, al destapar el cociente
      if (E.coc) CASOS.forEach(([p, V, t]) => { if (p == E.part && Math.abs(V - E.V) / V < .02) return; const e = V / PART[p].mc2, g = 1 + e, b = Math.sqrt(1 - 1 / (g * g)); d += `<circle cx="${f1(gx(e) + (e < .01 ? 1 : 0))}" cy="${f1(gy(b))}" r="5" fill="#fff" stroke="${VER}" stroke-width="2.2"/>` + (e < .01 ? `<path d="M${gx(0) + 8} ${gy(b) - 5}L${gx(.2)} ${gy(.26)}" stroke="${VER}" stroke-width="1.2"/>` + T(gx(.22), gy(.24), `${PART[p].s} con ${fV0(V)}`, { f: VER, w: 600 }) : T(gx(e), gy(b) - 12, `${PART[p].s} con ${fV0(V)}`, { a: 'middle', f: VER, w: 600 })); });
      // el punto de ahora
      const ex = Math.min(G.eps, 3), fuera = G.eps > 3, x = gx(ex), yr = gy(G.b), yc = gy(Math.min(G.bcl, 1.78)), nom = P.n + ': ' + bc(G.b, G.b < .1 ? 3 : 2);
      if (coin(G) || G.eps < .08) {
        d += `<circle cx="${f1(x + 1)}" cy="${f1(yr)}" r="11" fill="${AZ}" opacity=".18"/><circle cx="${f1(x + 1)}" cy="${f1(yr)}" r="6" fill="${AZ}"/><path d="M${f1(x + 8)} ${f1(yr - 7)}L${gx(.32)} ${gy(.52)}" stroke="${AZ}" stroke-width="1.3"/>`
          + `<rect x="${gx(.32)}" y="${gy(.52) - 50}" width="232" height="52" rx="10" fill="#e2f0f6"/>` + T(gx(.32) + 12, gy(.52) - 29, nom, { f: AZ, w: 700 }) + T(gx(.32) + 12, gy(.52) - 9, coin(G) ? 'las dos cuentas coinciden' : `la clásica da ${bc(G.bcl, 3)}`, { f: AZ });
      } else {
        d += `<line x1="${x}" y1="300" x2="${x}" y2="${f1(Math.min(yr, yc))}" stroke="${AZ}" stroke-dasharray="4 3"/>`;
        const izq = x > gx(2.1), tc = G.bcl > 1.78 ? `${bc(G.bcl, G.bcl >= 10 ? 0 : 2)} ↑` : bc(G.bcl), wc = tc.length * 8.8 + 20, wr = nom.length * 8.6 + 22;
        d += `<circle cx="${x}" cy="${f1(yc)}" r="6" fill="#fff" stroke="${GR}" stroke-width="2.5"/><rect x="${f1(izq ? x - 12 - wc : x + 12)}" y="${f1(yc - 15)}" width="${f1(wc)}" height="28" rx="14" fill="#eef2f5"/>${T(f1(izq ? x - 12 - wc / 2 : x + 12 + wc / 2), f1(yc + 4), tc, { a: 'middle', f: MUT, w: 700 })}`;
        d += `<circle cx="${x}" cy="${f1(yr)}" r="12" fill="${AZ}" opacity=".18"/><circle cx="${x}" cy="${f1(yr)}" r="6.5" fill="${AZ}"/><rect x="${f1(izq ? x - 14 - wr : x + 14)}" y="${f1(yr + 6)}" width="${f1(wr)}" height="28" rx="14" fill="#e2f0f6"/>${T(f1(izq ? x - 14 - wr / 2 : x + 14 + wr / 2), f1(yr + 25), nom, { a: 'middle', f: AZ, w: 700 })}`;
        if (fuera) d += T(546, gy(.5), `E<tspan baseline-shift="sub" font-size="11">c</tspan> / (m · c²) = ${nf(G.eps, G.eps < 100 ? 1 : 0)}: se sale de la gráfica →`, { a: 'end', f: AZ, w: 600 });
      }
    }
    // las tres energías
    const by = 392, tot = P.mc2 + E.V, uu = tot < 999.5e3 ? [1e3, 'keV'] : tot < 999.5e6 ? [1e6, 'MeV'] : [1e9, 'GeV'], n3 = x => nf(sig3(x / uu[0]), x / uu[0] >= 100 ? 0 : x / uu[0] >= 10 ? 1 : x / uu[0] >= 1 ? 2 : 3);
    d += `<line x1="14" y1="362" x2="558" y2="362" stroke="#e3e9ee" stroke-width="1.5"/>` + T(22, by, `Las tres energías ${P.de}`, { w: 700 }) + T(552, by, uu[1], { a: 'end', f: MUT });
    d += T(22, by + 35, 'En reposo m · c²', {}) + T(22, by + 69, 'Cinética (γ − 1) · m · c²', {}) + T(22, by + 103, 'Total γ · m · c²', {}) + T(22, by + 141, 'Clásica ½ · m · v²', { f: MUT });
    if (tp) d += tapadoClaro(214, by + 12, 338, 140, 'tapado hasta que se vote');
    else {
      const bw = x => Math.max(2, x / tot * 262), cl = .5 * P.mc2 * G.b * G.b;
      d += `<rect x="214" y="${by + 16}" width="${f1(bw(P.mc2))}" height="26" rx="4" fill="#8c99a5"/>${T(214 + bw(P.mc2) + 8, by + 35, n3(P.mc2), { w: 700 })}`;
      d += `<rect x="214" y="${by + 50}" width="${f1(bw(E.V))}" height="26" rx="4" fill="${AZ}"/>${T(214 + bw(E.V) + 8, by + 69, n3(E.V), { w: 700 })}`;
      d += `<rect x="214" y="${by + 84}" width="${f1(bw(P.mc2))}" height="26" rx="4" fill="#8c99a5"/><rect x="${f1(214 + bw(P.mc2))}" y="${by + 84}" width="${f1(bw(E.V))}" height="26" rx="4" fill="${AZ}"/>${T(214 + bw(tot) + 8, by + 103, n3(tot), { w: 700 })}`;
      const tcl = coin(G) ? 'coincide con la cinética' : G.eps < .1 ? 'casi igual que la cinética' : 'con la v real se queda corta';
      d += `<rect x="214" y="${by + 122}" width="${f1(bw(cl))}" height="26" rx="4" fill="none" stroke="${GR}" stroke-width="2" stroke-dasharray="4 3"/>${T(Math.min(214 + bw(cl) + 8, 290), by + 141, `${n3(cl)} · ${tcl}`, { f: MUT, w: 600 })}`;
    }
    d += `<rect x="22" y="${by + 162}" width="530" height="42" rx="8" fill="#fdf6e3" stroke="#d9a441" stroke-dasharray="5 4"/>${T(36, by + 188, 'La energía la da el campo eléctrico (q · ΔV): no sale de la masa, que no cambia.', {}).replace('<text', '<text textLength="502" lengthAdjust="spacingAndGlyphs"')}`;
    return d;
  }
  function setV(V) { E.V = clamp(V, 1e3, 1e9); E.f = 0; E.run = false; }
  const lv = () => Math.log10(E.V);
  MODOS.energia = {
    nombre: 'Energía', votos: ['electron'], ini,
    lay: () => LAY_VISOR(368),
    lee(P) {
      if (P.get('part') == 'p') E.part = 'p';
      const V = +P.get('dv'); if (V >= 1e3 && V <= 1e9) E.V = V;
      if (P.get('coc') == '1') E.coc = true;
      if (!tap('electron')) E.f = 1;
    },
    enlace: () => ({ part: E.part, dv: E.V, coc: E.coc ? 1 : '' }),
    barra() {
      const G = geo();
      return `<span class="rot">Casos</span>` + CASOS.map(([p, V, t], i) => chip('caso:' + i, t, p == E.part && V == E.V)).join('') + chip('coc', '¿Cuándo basta la cuenta clásica?', E.coc, 'reto')
        + `<div class="ec">${E.coc ? `<span>Si E<sub>c</sub> / (m · c²) &lt; 0,01</span> <span class="dh ve">basta la cuenta clásica</span>` : `E = γ · m · c² <span class="dh az">E<sub>c</sub> = (γ − 1) · m · c²</span>`}</div>`;
    },
    fondo: (W, H) => `<rect width="${W}" height="${H}" fill="url(#visf)"/>`,
    vivo,
    desc() { const G = geo(); return `Tubo de vacío: un ${G.P.n} acelerado por ${fV0(E.V)}.` + (tap('electron') ? ' La velocidad está tapada.' : ` Sale a ${bc(G.b, 3)}.`); },
    titMan: () => 'Acelerador', notaMan: () => 'teclado: ← →',
    mandos() {
      const G = geo();
      return `<div class="fila" style="margin-top:0!important"><span class="mut">Partícula</span>${seg([['part:e', 'Electrón'], ['part:p', 'Protón']], 'part:' + E.part, '', 'Partícula')}<span class="mut" style="margin-left:auto" id="m-mc">m · c² = ${fE(G.P.mc2, 0)}</span></div>
        <div style="margin-top:8px"><span class="gran" id="m-v">ΔV = ${fV0(E.V)}</span></div>
        <input type="range" min="3" max="9" step="0.01" value="${lv().toFixed(2)}" data-i="lv" aria-label="Diferencia de potencial, escala logarítmica" aria-valuetext="${fV0(E.V)}">
        <div class="esc"><span>1 kV</span><span>1 MV</span><span>1000 MV</span></div>
        <div class="fila" style="gap:6px">${[50e3, 511e3, 2e6, 500e6].map(V => chip('dv:' + V, fV0(V), E.V == V)).join('')}</div>`
        + marcha(E.run, E.f > 0 && E.f < 1 ? 'Seguir' : 'Acelerar', 'Paso', E.f >= 1);
    },
    titDia: () => 'La luz pone el límite',
    notaDia() { const G = geo(); return tap('electron') ? 'tapado' : `${G.P.n} · γ = ${nf(G.g, G.g < 10 ? (G.g < 1.01 ? 5 : 2) : 0)}`; },
    diag,
    cuenta() {
      const G = geo(), P = G.P, J = E.V * 1.602176634e-19;
      let h = kv(`E<sub>c</sub> = q · ΔV = ${fE(E.V)}`, sci(J, 2) + ' J') + kv('Energía en reposo m · c²', fE(P.mc2, P.mc2 < 1e6 ? 0 : undefined))
        + kv('E<sub>c</sub> / (m · c²)', E.coc ? nf(G.eps, G.eps < .1 ? 5 : G.eps < 10 ? 2 : 0) : `<button type="button" class="tapa" data-a="coc" title="Destapar el cociente">tapado</button>`);
      if (tap('electron')) return h + `<div class="tapa gr">Tapado: las dos cuentas y la velocidad de salida</div>`;
      const gt = nf(G.g, G.g < 1.01 ? 5 : G.g < 10 ? 2 : 0), cl = bc(G.bcl, G.bcl < .1 ? 3 : 2);
      return h + `<div class="caja"><h3 class="baja">Cuenta relativista</h3>${kv('γ = 1 + E<sub>c</sub> / (m · c²)', gt)}${kv('v = c · √(1 − 1 / γ²)', bc(G.b, G.b < .1 ? 3 : G.b < .995 ? 3 : 2))}</div>
        <div class="caja gris"><h3>Cuenta clásica</h3>${kv('v = √(2 · E<sub>c</sub> / m)', G.bcl >= 1 ? cl + ', imposible' : cl + (coin(G) ? ', igual' : ''))}</div>
        <div class="res azul"><span>Sale a</span><span>${sci(G.b * 299792458, G.b > .9995 ? 4 : 2)} m/s</span></div>`;
    },
    notaCu: () => 'de eV a julios',
    voto: () => ({ id: 'electron', nota: 'antes de acelerar', q: 'Aceleramos un electrón con 511 kV. ¿A qué velocidad sale?', o: ['1,41 · c: es lo que da la fórmula', 'Justo a c: es el tope', 'A menos de c, aunque empujes más'], ok: 2, btn: 'Destapar la velocidad',
      p: ['½ · m · v² solo vale a velocidades pequeñas.', 'A c no llega nunca: haría falta energía infinita.'],
      e: 'Sale a 0,87 · c. La energía cinética no tiene tope; la velocidad, sí: con 5 MV iría a 0,996 · c, y nunca a c.', sig: ['modo:gemelos', '¿A la vez? ›'] }),
    alDestapar() { E.part = 'e'; E.V = 511e3; E.f = 0; E.run = true; },
    alTapar() { E.f = 0; E.run = false; },
    accion(a, r) {
      if (a == 'caso') { const c = CASOS[+r[0]]; E.part = c[0]; setV(c[1]); if (!tap('electron')) E.run = true; pinta(); return; }
      if (a == 'coc') { E.coc = !E.coc; pinta(); const b = $('#barra [data-a="coc"]'); b && b.focus(); return; }
      if (a == 'part') { E.part = r[0]; E.f = 0; E.run = false; pinta(); return; }
      if (a == 'dv') { setV(+r[0]); pinta(); return; }
      if (a == 'play') { if (E.f >= 1) E.f = 0; E.run = !E.run; }
      if (a == 'paso') { if (E.f >= 1) E.f = 0; E.run = false; E.f = Math.min(1, Math.round((E.f + .2) * 5) / 5); }
      if (a == 'rei') { E.f = 0; E.run = false; }
      pinta('vm');
    },
    entrada(id, val) { if (id == 'lv') { setV(sig3(10 ** val)); pon('m-v', 'ΔV = ' + fV0(E.V)); pinta('bvdc'); } },
    flecha(s, may) { setV(sig3(10 ** (Math.round(lv() * 100) / 100 + s * (may ? .1 : .01)))); pinta('bvmdc'); },
    tick(dt) { if (E.run) { E.f = Math.min(1, E.f + dt / 2.6); if (E.f >= 1) { E.run = false; pinta('m'); if (!tap('electron')) di(`El ${geo().P.n} sale a ${bc(geo().b, 3)}.`); } pinta('v'); } },
    ayuda: () => `<ul><li>Una diferencia de potencial ΔV acelera una partícula de carga e y le da una energía cinética E<sub>c</sub> = q · ΔV: tantos electronvoltios como voltios. Elige <b>electrón o protón</b> y los voltios, como en los problemas.</li>
      <li><b>Vota</b> a qué velocidad sale el electrón con 511 kV antes de destapar. La gráfica compara la cuenta clásica, v = √(2 · E<sub>c</sub> / m), con la relativista: la clásica cruza la línea de c; la relativista se acerca sin tocarla.</li>
      <li>Prueba el <b>protón con los mismos 511 kV</b>: las dos cuentas coinciden. Cuando la clase tenga una regla para saber cuándo basta la cuenta clásica, pulsa <b>¿Cuándo basta la cuenta clásica?</b> para destapar el cociente E<sub>c</sub> / (m · c²), y compruébala con el protón de 500 MV.</li>
      <li>Abajo, las tres energías: en reposo m · c², cinética (γ − 1) · m · c² y total γ · m · c², con ½ · m · v² en gris para comparar.</li></ul>
      <p class="fino">La masa de la partícula es siempre la misma: no aumenta con la velocidad. La energía que gana se la da el campo eléctrico. m<sub>e</sub> · c² = 511 keV; m<sub>p</sub> · c² = 938,3 MeV; e = 1,602 · 10⁻¹⁹ C.</p>`
  };
})();
