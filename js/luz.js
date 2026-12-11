// Modo 1 · ¿La luz suma?: la carrera de destellos (Michelson-Morley), los postulados, el reloj de luz y las franjas.
(function () {
  'use strict';
  const L = {};
  const X0 = 96, YR = 326, YT = 98, YB = 238, PX = 140, DT0 = 2 / C;      // reloj de 1 m: 140 px; Δt₀ = 2·L/c en ns
  const LA = 1.2, LB = 1.0, CX = 214, CY = 202;                          // interferómetro: brazos en m y centro en px
  const FR = { L: 11, lam: 590e-9, v: 3e4 };                             // Michelson y Morley, 1887
  const DN = 2 * FR.L * (FR.v / 299792458) ** 2 / FR.lam;                // 0,37 franjas
  function ini() {
    Object.assign(L, { paso: 'carrera', v: .6, med: 'anden', t: 0, run: false, fin: false,
      vc: .4, ang: 0, angA: 0, gir: 0, hip: 'eter', tc: 0, runc: false, finc: false,
      tp: 0, runp: false, finp: false, sum: true, af: 0, runf: false });
  }
  ini();
  const PASOS = [['carrera', '1 · La carrera de destellos'], ['post', '2 · Los postulados'], ['reloj', '3 · El reloj de luz'], ['franjas', 'Las franjas']];

  /* ================= paso 1: la carrera de destellos ================= */
  // velocidad de la luz respecto al aparato (en unidades de c) en la dirección u, con viento de éter hacia −x
  const sEter = (ux, uy, b) => -b * ux + Math.sqrt(1 - b * b * uy * uy);
  function brazo(Lm, ux, uy, hip, b) {
    const s1 = hip == 'eter' ? sEter(ux, uy, b) : 1, s2 = hip == 'eter' ? sEter(-ux, -uy, b) : 1;
    const t1 = Lm / (C * s1), t2 = Lm / (C * s2);
    return { t1, t: t1 + t2, pos: t => t < t1 ? t * C * s1 : Math.max(0, Lm - (t - t1) * C * s2) };
  }
  function carrera(ang = L.ang, hip = L.hip) {
    const a = ang * Math.PI / 180, uA = [Math.cos(a), -Math.sin(a)], uB = [-Math.sin(a), -Math.cos(a)];
    const A = brazo(LA, uA[0], uA[1], hip, L.vc), B = brazo(LB, uB[0], uB[1], hip, L.vc);
    return { A, B, uA, uB, vent: A.t - B.t, max: Math.max(A.t, B.t) };
  }
  function aparato(ang, haces) {
    // losa de piedra sobre mercurio, vista desde arriba; el aparato gira con ella
    let s = `<circle cx="${CX}" cy="${CY}" r="152" fill="url(#mercurio)" opacity=".5"/><circle cx="${CX}" cy="${CY}" r="146" fill="#1b232b"/><g filter="url(#som)"><circle cx="${CX}" cy="${CY}" r="140" fill="url(#piedra)" stroke="#8c99a5" stroke-width="1.2"/></g>
    <circle cx="${CX}" cy="${CY}" r="140" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="5"/>`;
    s += `<g transform="rotate(${-ang} ${CX} ${CY})">`;
    // brazos y haces
    s += `<line x1="${CX - 108}" y1="${CY}" x2="${CX}" y2="${CY}" stroke="${AMB}" stroke-opacity=".35" stroke-width="2"/>
    <line x1="${CX}" y1="${CY}" x2="${CX + LA * 100}" y2="${CY}" stroke="${AMB}" stroke-opacity="${haces ? .9 : .22}" stroke-width="${haces ? 2.6 : 2}" stroke-dasharray="${haces ? '' : '3 5'}"/>
    <line x1="${CX}" y1="${CY}" x2="${CX}" y2="${CY - LB * 100}" stroke="${CIAN}" stroke-opacity="${haces ? .9 : .22}" stroke-width="${haces ? 2.6 : 2}" stroke-dasharray="${haces ? '' : '3 5'}"/>
    <line x1="${CX}" y1="${CY}" x2="${CX}" y2="${CY + 92}" stroke="#fff3c4" stroke-opacity="${haces ? .8 : .18}" stroke-width="2"/>`;
    // fuente
    s += `<g filter="url(#som1)"><rect x="${CX - 132}" y="${CY - 13}" width="26" height="26" rx="4" fill="#2a3640" stroke="#6c7f90"/><rect x="${CX - 106}" y="${CY - 6}" width="7" height="12" fill="url(#laton)"/></g><circle cx="${CX - 119}" cy="${CY}" r="6" fill="url(#glow)"/>`;
    // lámina semiplateada
    s += `<g transform="rotate(-45 ${CX} ${CY})"><rect x="${CX - 21}" y="${CY - 3}" width="42" height="6" rx="1.5" fill="url(#vidrio)" stroke="#bfe6ff" stroke-width="1.2"/><rect x="${CX - 21}" y="${CY - 3}" width="42" height="2" fill="#eaf6fd" opacity=".7"/></g>`;
    // espejos
    s += `<g filter="url(#som1)"><rect x="${CX + LA * 100}" y="${CY - 20}" width="6" height="40" rx="1" fill="url(#espejo)"/><rect x="${CX + LA * 100 + 6}" y="${CY - 23}" width="8" height="46" rx="2" fill="#2a3640" stroke="#51606c" stroke-width=".8"/>
    <rect x="${CX - 20}" y="${CY - LB * 100 - 6}" width="40" height="6" rx="1" fill="url(#espejo)"/><rect x="${CX - 23}" y="${CY - LB * 100 - 14}" width="46" height="8" rx="2" fill="#2a3640" stroke="#51606c" stroke-width=".8"/></g>`;
    // anteojo
    s += `<g filter="url(#som1)"><rect x="${CX - 9}" y="${CY + 92}" width="18" height="34" rx="3" fill="url(#latonv)"/><rect x="${CX - 12}" y="${CY + 122}" width="24" height="9" rx="2" fill="#2a3640" stroke="#6c7f90" stroke-width=".8"/></g>`;
    s += `</g>`;
    return s;
  }
  function rotulosAparato(ang) {
    const a = ang * Math.PI / 180, uA = [Math.cos(a), -Math.sin(a)], uB = [-Math.sin(a), -Math.cos(a)], uF = [-uA[0], -uA[1]], uD = [-uB[0], -uB[1]];
    const p = (u, d, ox = 0, oy = 0) => [CX + u[0] * d + ox, CY + u[1] * d + oy];
    const [ax, ay] = p(uA, 96, -uB[0] * -20, -uB[1] * -20), [bx, by] = p(uB, 70, uA[0] * 22, uA[1] * 22);
    return T(ax, ay + 5, 'A', { a: 'middle', f: AMB, w: 700, s: 18 }) + T(bx, by + 5, 'B', { a: 'middle', f: CIAN, w: 700, s: 18 });
  }
  function fondoCarrera(W, H) {
    return `<rect width="${W}" height="${H}" fill="#070d16"/>` + estrellas(W, H, 70, 11);
  }
  function vientoSVG(W, H, t) {
    const r = rng(7); let s = '';
    for (let i = 0; i < 16; i++) { const y = 14 + r() * (H - 28), len = 40 + r() * 50, x = ((r() * W - t * (60 + L.vc * 260)) % (W + 120) + W + 120) % (W + 120) - 60; s += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + len)}" y2="${f1(y)}" stroke="#9fc4dc" stroke-opacity=".28" stroke-width="1.6" stroke-linecap="round"/><path d="M${f1(x)} ${f1(y)}l7 -3.5v7z" fill="#9fc4dc" fill-opacity=".4"/>`; }
    return s;
  }
  let reloj = 0;                                   // segundos de pantalla, para el viento
  function vivoCarrera(W, H) {
    const eter = L.hip == 'eter', R = carrera(L.angA), t = L.tc;
    let s = eter ? vientoSVG(W, H, reloj) : '';
    s += aparato(L.angA, false) + rotulosAparato(L.angA);
    // destellos
    if (!L.gir) {
      const dA = R.A.pos(Math.min(t, R.A.t)) * 100, dB = R.B.pos(Math.min(t, R.B.t)) * 100;
      const pa = [CX + R.uA[0] * dA, CY + R.uA[1] * dA], pb = [CX + R.uB[0] * dB, CY + R.uB[1] * dB];
      const fl = (p, g, c, fin) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${fin ? 11 : 17}" fill="url(#${g})"/><circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="4" fill="${c}"/>`;
      s += fl(pa, 'glow', '#fffbe6', t >= R.A.t) + fl(pb, 'glowc', '#eaffff', t >= R.B.t);
    }
    // rótulos de la izquierda
    s += T(16, 28, eter ? 'Hipótesis del éter' : 'Lo que se midió', { f: eter ? '#bcd6e6' : '#9df0bd', w: 700, s: 16 });
    if (eter) s += `<line x1="226" y1="23" x2="176" y2="23" stroke="#9fc4dc" stroke-width="2.4" marker-end="url(#fb)"/>` + T(236, 28, `viento de éter: ${bc(L.vc)}`, { f: '#bcd6e6', w: 600 });
    else s += T(150, 28, '· sin viento: la luz va a c por los dos brazos', { f: '#9df0bd', w: 600 });
    // cronómetros
    const xa = 560, xb = 806, tA = Math.min(t, R.A.t), tB = Math.min(t, R.B.t), fin = t >= R.max && t > 0;
    s += `<rect x="414" y="56" width="556" height="216" rx="10" fill="#0a131c" fill-opacity=".88" stroke="#4d6477"/>`;
    s += T(432, 82, 'Cuánto tarda cada destello en ir y volver', { f: BLA, w: 700, s: 16 }) + T(952, 82, L.angA == 0 ? 'aparato a 0°' : L.angA == 90 ? 'aparato girado 90°' : 'girando…', { a: 'end', f: CLA });
    s += lectura(xa, 132, 200, nf(tA, 2) + ' ns', AMB, 'Destello A · brazo de 1,2 m', { h: 44, s: 24 }) + lectura(xb, 132, 200, nf(tB, 2) + ' ns', CIAN, 'Destello B · brazo de 1,0 m', { h: 44, s: 24 });
    s += T(432, 221, 'Ventaja de B al volver', { f: BLA, w: 600 });
    s += `<rect x="630" y="198" width="150" height="36" rx="6" fill="#06202c" stroke="${BLA}" stroke-width="1.2"/>` + T(705, 223, fin ? nf(R.vent, 2) + ' ns' : '· · ·', { a: 'middle', f: '#fff', w: 700, s: 20 });
    const otra = L.reg[L.hip + (L.ang ? 0 : 90)];
    if (fin) s += T(796, 221, otra === undefined ? (L.ang ? '' : 'Ahora gira el aparato.') : Math.abs(otra - R.vent) > .005 ? `antes de girar: ${nf(otra, 2)} ns` : `igual que antes: ${nf(otra, 2)} ns`, { f: otra !== undefined && Math.abs(otra - R.vent) <= .005 ? '#9df0bd' : AMB, w: 650 });
    s += T(432, 258, 'B sale con ventaja porque su brazo es más corto. La pregunta es si cambia al girar.', { f: CLA }).replace('<text', '<text textLength="520" lengthAdjust="spacingAndGlyphs"');
    // aviso de exageración
    s += `<rect x="414" y="284" width="556" height="38" rx="8" fill="#2a2110" stroke="${AMB}" stroke-opacity=".7" stroke-dasharray="5 4"/>` + T(428, 308, 'Velocidad exagerada para que se vea: la real de la Tierra es 30 km/s (v / c = 0,0001).', { f: '#ffe2a8' }).replace('<text', '<text textLength="528" lengthAdjust="spacingAndGlyphs"');
    s += lenta(414, 334, `Cámara lenta: ${factorTxt(4 / (R.max * 1e-9) / S.vel)}`, !L.runc);
    return s;
  }
  function diagCarrera(W, H) {
    const e0 = carrera(0, 'eter'), e9 = carrera(90, 'eter'), r0 = carrera(0, 'real'), tm = Math.max(e0.max, e9.max), x0 = 172, bw = W - x0 - 190;
    const X = t => x0 + t / tm * bw;
    let d = '';
    const grupo = (y, tit, sub, R, col) => `${T(16, y + 18, tit, { w: 700 })}${T(16, y + 38, sub, { f: MUT })}
      <rect x="${x0}" y="${y + 4}" width="${f1(X(R.A.t) - x0)}" height="15" rx="3" fill="#d39a2a"/>${T(X(R.A.t) + 6, y + 17, 'A ' + nf(R.A.t, 2), { f: ORO, w: 650 })}
      <rect x="${x0}" y="${y + 25}" width="${f1(X(R.B.t) - x0)}" height="15" rx="3" fill="#1fa6c9"/>${T(X(R.B.t) + 6, y + 38, 'B ' + nf(R.B.t, 2), { f: '#0b6f8c', w: 650 })}
      ${T(W - 14, y + 18, 'ventaja de B', { a: 'end', f: MUT })}${T(W - 14, y + 39, nf(R.vent, 2) + ' ns', { a: 'end', f: col, w: 700, s: 17 })}`;
    d += grupo(8, 'Con éter, a 0°', 'A, contra el viento', e0, NAR) + `<line x1="14" y1="64" x2="${W - 14}" y2="64" stroke="#e3e9ee"/>`;
    d += grupo(72, 'Con éter, a 90°', 'B, contra el viento', e9, NAR) + `<line x1="14" y1="128" x2="${W - 14}" y2="128" stroke="#e3e9ee"/>`;
    if (tap('destellos')) d += T(16, 154, 'Lo que se midió', { w: 700 }) + T(16, 174, 'a 0° y a 90°', { f: MUT }) + tapadoClaro(x0, 140, W - x0 - 14, 44, 'tapado hasta que se vote');
    else d += grupo(136, 'Lo que se midió', 'a 0° y a 90°', r0, VER);
    d += T(16, H - 10, `Con éter la ventaja cambia ${nf(Math.abs(e0.vent - e9.vent), 2)} ns al girar. Tiempos en ns.`, { f: MUT });
    return d;
  }
  function cuentaCarrera() {
    const e0 = carrera(0, 'eter'), e9 = carrera(90, 'eter'), g = gam(L.vc), r0 = carrera(0, 'real');
    return `<div class="caja"><h3 class="sube">Con éter (lo esperado)</h3>
      <div class="kv"><span>brazo paralelo al viento</span><b>(2 · L / c) · γ²</b></div>
      <div class="kv"><span>brazo perpendicular</span><b>(2 · L / c) · γ</b></div>
      ${kv(`γ con v = ${bc(L.vc)}`, nf(g, 3))}</div>
      <div class="res nar"><span>Con éter, al girar cambia</span><span>${nf(Math.abs(e0.vent - e9.vent), 2)} ns</span></div>`
      + (tap('destellos') ? `<div class="tapa gr">Tapado: lo que se midió al girar</div>` : `<div class="res ver" style="margin-top:6px"><span>Medido: no cambia</span><span>${nf(r0.vent, 2)} ns</span></div>
      <div class="nota"><b>Para el examen:</b> se esperaba un desplazamiento de las franjas al girar el aparato y no se observó.</div>`);
  }

  /* ================= las franjas ================= */
  const dEsp = a => DN * Math.sin(a * Math.PI / 180) ** 2, dMed = a => .008 * Math.sin((2 * a + 40) * Math.PI / 180);
  function ocular(cx, cy, r, des, tit, col, pie, tapado) {
    const id = 'oc' + cx, p = 30; let s = `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${r + 9}" fill="url(#latonv)" filter="url(#som)"/><circle cx="${cx}" cy="${cy}" r="${r + 2}" fill="#0a0a05"/>`;
    if (tapado) s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#raya)"/>` + T(cx, cy + 6, 'tapado', { a: 'middle', f: CLA, w: 700, s: 17 });
    else {
      s += `<g clip-path="url(#${id})"><rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="#3b2a05"/>`;
      for (let k = -5; k <= 5; k++) { const x = cx + (k + des) * p; s += `<rect x="${f1(x - p * .27)}" y="${cy - r}" width="${p * .54}" height="${2 * r}" fill="#ffcf5a"/><rect x="${f1(x - p * .12)}" y="${cy - r}" width="${p * .24}" height="${2 * r}" fill="#fff0bd"/>`; }
      s += `</g><line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="#0a131c" stroke-width="1.6"/><path d="M${cx - 6} ${cy - r - 1}h12l-6 9zM${cx - 6} ${cy + r + 1}h12l-6 -9z" fill="#e8f0f6"/>`;
    }
    return s + T(cx, cy - r - 24, tit, { a: 'middle', f: col, w: 700, s: 16 }) + T(cx, cy + r + 34, pie, { a: 'middle', f: BLA, w: 600 });
  }
  function vivoFranjas(W, H) {
    let s = aparato(L.af, true) + rotulosAparato(L.af);
    s += T(16, 28, 'El aparato de 1887, sin exagerar', { f: BLA, w: 700, s: 16 }) + T(290, 28, `· losa girada ${nf(L.af % 360, 0)}°`, { f: CLA, w: 600 });
    s += ocular(560, 178, 82, dEsp(L.af), 'Esperado con éter', AMB, `desplazadas ${nf(dEsp(L.af), 2)} de franja`);
    s += ocular(806, 178, 82, dMed(L.af), 'Lo que se midió', '#9df0bd', tap('destellos') ? 'tapado hasta que se vote' : 'menos de 0,02 de franja', tap('destellos'));
    s += T(683, 36, 'Las franjas en el anteojo: la marca del centro no se mueve', { a: 'middle', f: CLA });
    s += lenta(414, 334, 'Giro acelerado: la losa real daba una vuelta cada 6 minutos', !L.runf);
    return s;
  }
  function diagFranjas(W, H) {
    const x0 = 62, x1 = W - 34, y0 = H - 38, y1 = 14, X = a => x0 + a / 360 * (x1 - x0), Y = d => y0 - (d + .05) / .5 * (y0 - y1);
    let d = ejes(x0, y0, x1, y1);
    [0, .2, .4].forEach(v => d += `<line x1="${x0 - 4}" y1="${Y(v)}" x2="${x1}" y2="${Y(v)}" stroke="#e3e9ee"/>${T(x0 - 8, Y(v) + 5, nf(v, 1), { a: 'end', f: MUT })}`);
    [0, 90, 180, 270, 360].forEach(a => d += `<line x1="${X(a)}" y1="${y0}" x2="${X(a)}" y2="${y0 + 5}" stroke="#7d8d9a"/>${T(X(a), y0 + 21, a + '°', { a: 'middle', f: MUT })}`);
    let p = '', q = ''; for (let a = 0; a <= 360; a += 3) { p += (p ? 'L' : 'M') + f1(X(a)) + ' ' + f1(Y(dEsp(a))); q += (q ? 'L' : 'M') + f1(X(a)) + ' ' + f1(Y(dMed(a))); }
    d += `<path d="${p}" fill="none" stroke="${NAR}" stroke-width="3"/>` + T(X(180), Y(DN) + 6, `esperado: ${nf(DN, 2)}`, { a: 'middle', f: NAR, w: 650 });
    if (tap('destellos')) d += tapadoClaro(x0 + 4, Y(.06), x1 - x0 - 8, Y(-.045) - Y(.06), 'lo medido: tapado hasta que se vote');
    else d += `<path d="${q}" fill="none" stroke="${VER}" stroke-width="3"/>` + T(X(180), Y(0) - 22, 'medido: menos de 0,02', { a: 'middle', f: VER, w: 650 });
    const a = L.af % 360;
    d += `<line x1="${X(a)}" y1="${y0}" x2="${X(a)}" y2="${Y(dEsp(a))}" stroke="${NAR}" stroke-dasharray="4 3"/><circle cx="${X(a)}" cy="${Y(dEsp(a))}" r="6" fill="${NAR}"/>`;
    return d;
  }
  function cuentaFranjas() {
    return `<div class="caja">${kv('camino de la luz en cada brazo, L', '11 m')}${kv('longitud de onda, λ', '590 nm')}${kv('velocidad de la Tierra, v', '30 km/s')}</div>
      <div class="caja"><h3 class="sube">Con éter se esperaba</h3><div class="fo">Δn = 2 · L · v² / (λ · c²)</div>
      ${kv('2 · 11 · (10⁻⁴)² / (5,9 · 10⁻⁷)', nf(DN, 2))}</div>
      <div class="res nar"><span>Esperado al girar 90°</span><span>${nf(DN, 2)} franjas</span></div>`
      + (tap('destellos') ? `<div class="tapa gr">Tapado: lo que se midió</div>` : `<div class="res ver" style="margin-top:6px"><span>Medido</span><span>menos de 0,02</span></div>`);
  }

  /* ================= paso 2: los postulados ================= */
  const SC = 40;                                    // px por metro
  const postGeo = () => { const nave = L.med == 'nave', xe = nave ? 330 : 150, dist = (940 - xe) / SC; return { nave, xe, dist, tFin: dist / C }; };
  function suelo(W, off = 0) {
    let s = `<rect x="0" y="282" width="${W}" height="60" fill="#0c1823"/><path d="M0 300h${W}" stroke="#1d2e3d" stroke-width="1"/>`;
    for (let i = -1; i < 21; i++) s += `<rect x="${f1(i * 52 - 10 + ((off % 52) + 52) % 52)}" y="330" width="30" height="3" fill="#2c3c4a"/>`;
    return s + `<rect x="0" y="326" width="${W}" height="3" fill="#6c7f90"/><rect x="0" y="342" width="${W}" height="30" fill="url(#anden)"/><rect x="0" y="342" width="${W}" height="2.5" fill="${AMB}" opacity=".85"/>` + T(16, 364, 'ANDÉN', { f: '#9fb2c2', w: 700, x: 'letter-spacing="1.5"' });
  }
  const postulados = () => `<g><rect x="12" y="8" width="700" height="56" rx="8" fill="#0a131c" fill-opacity=".82" stroke="${AMB}" stroke-opacity=".7"/>
    ${T(24, 29, 'EINSTEIN POSTULA', { f: AMB, w: 700, x: 'letter-spacing="1.2"' })}
    ${T(206, 29, '1. Las leyes de la física son las mismas en todo sistema inercial.', { f: BLA })}
    ${T(206, 52, '2. La luz va a c en todo sistema inercial, se mueva o no la fuente.', { f: BLA })}</g>`;
  // nave transparente; k = longitud medida / longitud propia (solo se contrae a lo largo)
  function nave(xc, k, dentro = '') {
    const nx = xc - 62, nw = 327, ny = 70, nh = 196;
    return `<g transform="translate(${f1(xc)} 0) scale(${k.toFixed(4)} 1) translate(${f1(-xc)} 0)"><g filter="url(#som)"><path d="M${nx + 26} ${ny}h${nw - 80}q54 0 54 ${nh / 2}q0 ${nh / 2}-54 ${nh / 2}h-${nw - 80}q-26 0-26-26v-${nh - 52}q0-26 26-26z" fill="url(#vidrio)" stroke="#9fc4dc" stroke-width="1.6"/></g>
    <path d="M${nx + 26} ${ny}h${nw - 80}q54 0 54 ${nh / 2}" fill="none" stroke="#e9f6ff" stroke-width="1.2" opacity=".6"/>
    <path d="M${nx + 40} ${ny + 14}h${nw - 150}" stroke="#e9f6ff" stroke-width="3" opacity=".18" stroke-linecap="round"/>
    <rect x="${nx + 4}" y="${ny + nh - 8}" width="${nw - 50}" height="12" rx="6" fill="url(#casco)"/>
    <rect x="${nx - 12}" y="${ny + 60}" width="14" height="${nh - 120}" rx="4" fill="url(#casco)"/>
    <ellipse cx="${nx - 22}" cy="${ny + nh / 2}" rx="16" ry="34" fill="url(#glowc)" opacity=".55"/>${dentro}</g>`;
  }
  function fondoPost(W, H) { return `<rect width="${W}" height="${H}" fill="#070d16"/>` + estrellas(W, 300, 90, 11) + postulados(); }
  function farola(x) {
    return `<g><rect x="${f1(x - 3)}" y="176" width="6" height="150" fill="url(#acerov)"/><rect x="${f1(x - 12)}" y="322" width="24" height="5" rx="2" fill="#51606c"/><rect x="${f1(x - 11)}" y="160" width="22" height="18" rx="4" fill="#2a3640" stroke="#6c7f90"/><circle cx="${f1(x)}" cy="169" r="5" fill="#bff3ff"/></g>`;
  }
  function vivoPost(W, H) {
    const G = postGeo(), t = L.tp, v = L.v, g = gam(v), d = C * t, k = .5;
    let s = suelo(W, G.nave ? -v * d * SC : 0);
    // regla del sistema en el que se mide
    for (let m = 0; m <= G.dist + .01; m += 5) { const x = G.xe + m * SC; s += `<line x1="${x}" y1="268" x2="${x}" y2="280" stroke="${CLA}" stroke-width="1.5"/>` + T(x, 262, m ? m + ' m' : '0', { a: 'middle', f: CLA }); }
    s += `<line x1="${G.xe}" y1="280" x2="940" y2="280" stroke="${CLA}" stroke-width="1.5"/>` + T(940, 300, G.nave ? 'regla de la nave' : 'regla del andén', { a: 'end', f: CLA });
    const xn = G.nave ? G.xe : G.xe + v * d * SC, xf = G.nave ? G.xe - v * d * SC : G.xe;        // morro de la nave y farola
    s += farola(xf);
    // nave pequeña: su foco está en el morro
    const kk = G.nave ? 1 : 1 / g;
    s += `<g transform="translate(${f1(xn - k * (76 + 265 * kk))} 106) scale(${k})">${nave(76, kk, '')}</g>`;
    s += `<circle cx="${f1(xn)}" cy="189" r="5" fill="#fff3c4"/>`;
    // destellos: el de la nave (ámbar) y el de la farola (cian) van juntos
    const xl = G.xe + d * SC;
    if (t > 0) {
      s += `<line x1="${G.xe}" y1="189" x2="${f1(xl)}" y2="189" stroke="${AMB}" stroke-width="2.2" opacity=".5"/><line x1="${G.xe}" y1="169" x2="${f1(xl)}" y2="169" stroke="${CIAN}" stroke-width="2.2" opacity=".5"/>`;
      s += `<circle cx="${f1(xl)}" cy="189" r="15" fill="url(#glow)"/><circle cx="${f1(xl)}" cy="189" r="4" fill="#fffbe6"/><circle cx="${f1(xl)}" cy="169" r="15" fill="url(#glowc)"/><circle cx="${f1(xl)}" cy="169" r="4" fill="#eaffff"/>`;
      if (L.sum) { const xs = G.xe + d * SC * (G.nave ? 1 - v : 1 + v), yy = G.nave ? 169 : 189; if (xs < 960 && v > 0) s += `<circle cx="${f1(xs)}" cy="${yy}" r="9" fill="none" stroke="${CLA}" stroke-width="1.8" stroke-dasharray="3 3"/>` + T(xs, yy + (G.nave ? -16 : 30), 'si sumara', { a: 'middle', f: CLA }); }
    }
    s += T(G.xe, 140, t > 0 ? 'aquí se encendieron' : 'aquí se encienden los dos', { a: 'middle', f: CLA });
    s += `<line x1="${G.xe}" y1="146" x2="${G.xe}" y2="280" stroke="${BLA}" stroke-opacity=".3" stroke-dasharray="3 5"/>`;
    // lecturas
    const bx = 724;
    s += `<rect x="${bx}" y="8" width="248" height="${L.sum && v > 0 ? 122 : 100}" rx="8" fill="#0a131c" fill-opacity=".9" stroke="#4d6477"/>` + T(bx + 12, 30, `Medido en ${G.nave ? 'la nave' : 'el andén'}`, { f: BLA, w: 700 }) + T(bx + 236, 30, nf(t, 1) + ' ns', { a: 'end', f: BLA, w: 700 });
    s += T(bx + 12, 54, 'de la nave:', { f: AMB, w: 600 }) + T(bx + 236, 54, `${nf(d, 2)} m → c`, { a: 'end', f: AMB, w: 700 });
    s += T(bx + 12, 76, 'de la farola:', { f: CIAN, w: 600 }) + T(bx + 236, 76, `${nf(d, 2)} m → c`, { a: 'end', f: CIAN, w: 700 });
    s += T(bx + 12, 95, 'distancia / tiempo, con su regla y sus relojes', { f: CLA }).replace('<text', '<text textLength="224" lengthAdjust="spacingAndGlyphs"');
    if (L.sum && v > 0) s += T(bx + 12, 118, 'si sumara:', { f: CLA }) + T(bx + 236, 118, bc(G.nave ? 1 - v : 1 + v) + ' (no pasa)', { a: 'end', f: CLA, w: 600 });
    s += `<line x1="${f1(xn + 14)}" y1="214" x2="${f1(xn + 14 + (G.nave ? 0 : 34))}" y2="214" stroke="${BLA}" stroke-width="3" ${G.nave ? '' : 'marker-end="url(#fw)"'}/>`;
    if (!G.nave && v > 0) s += T(xn + 12, 236, bc(v), { f: BLA, w: 700 });
    if (G.nave && v > 0) s += `<line x1="${f1(xf + 16)}" y1="214" x2="${f1(xf - 18)}" y2="214" stroke="${BLA}" stroke-width="3" marker-end="url(#fw)"/>` + T(xf + 16, 236, bc(v), { a: 'middle', f: BLA, w: 700 });
    s += lenta(596, 339, `Cámara lenta: ${factorTxt(4 / (G.tFin * 1e-9) / S.vel)}`, !L.runp);
    return s;
  }
  function diagPost(W, H) {
    const x0 = 66, x1 = W - 24, y0 = H - 36, y1 = 16, X = v => x0 + v * (x1 - x0), Y = u => y0 - u / 2 * (y0 - y1);
    let d = ejes(x0, y0, x1, y1);
    [[0, '0'], [1, 'c'], [2, '2 · c']].forEach(([u, t]) => d += `<line x1="${x0 - 4}" y1="${Y(u)}" x2="${x1}" y2="${Y(u)}" stroke="#e3e9ee"/>${T(x0 - 8, Y(u) + 5, t, { a: 'end', f: MUT })}`);
    [0, .2, .4, .6, .8, 1].forEach(v => d += `<line x1="${X(v)}" y1="${y0}" x2="${X(v)}" y2="${y0 + 5}" stroke="#7d8d9a"/>${T(X(v), y0 + 21, v == 0 ? '0' : v == 1 ? 'c' : nf(v, 1) + ' · c', { a: 'middle', f: MUT })}`);
    d += `<line x1="${X(0)}" y1="${Y(1)}" x2="${X(1)}" y2="${Y(2)}" stroke="${GR}" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/><line x1="${X(0)}" y1="${Y(1)}" x2="${X(1)}" y2="${Y(1)}" stroke="${AZ}" stroke-width="3.2"/>`;
    d += T(X(.3), Y(1.3) - 16, 'si la luz sumara: c + v', { a: 'end', f: MUT, w: 650 }) + T(X(.98), Y(1) + 22, 'lo que se mide: c', { a: 'end', f: AZ, w: 650 });
    d += `<line x1="${X(L.v)}" y1="${y0}" x2="${X(L.v)}" y2="${Y(1 + L.v)}" stroke="${AZ}" stroke-dasharray="4 3"/><circle cx="${X(L.v)}" cy="${Y(1 + L.v)}" r="6" fill="#fff" stroke="${GR}" stroke-width="2.5"/><circle cx="${X(L.v)}" cy="${Y(1)}" r="11" fill="${AZ}" opacity=".18"/><circle cx="${X(L.v)}" cy="${Y(1)}" r="6" fill="${AZ}"/>`;
    d += T(x0 + 14, Y(.52), 'Velocidad medida del destello', { w: 700 }) + T(x0 + 14, Y(.52) + 20, 'según la velocidad de la fuente', { f: MUT });
    return d;
  }
  function cuentaPost() {
    const v = L.v;
    return `<div class="caja gris"><h3>Si la luz sumara, como una pelota</h3>${kv('destello de la nave, en el andén', bc(1 + v))}${kv('destello de la farola, en la nave', bc(1 - v))}</div>
      <div class="caja"><h3 class="baja">Postulado 2</h3>${kv('medido en el andén', 'c')}${kv('medido en la nave', 'c')}</div>
      <div class="res azul"><span>Se mide siempre</span><span>299 792 km/s</span></div>
      <div class="nota">CERN, 1964: la luz de partículas que iban a 0,99975 · c se midió a c.</div>`;
  }

  /* ================= paso 3: el reloj de luz ================= */
  function geo() {
    const v = L.v, g = gam(v), nav = L.med == 'nave', D = v * g * 2 * PX, rec = nav ? 444 : 524, z = clamp(rec / (D || 1), .5, 1), dt = DT0 * g;
    const tics = v > 0 ? clamp(Math.floor(2 * rec / (D * z) + 1e-6) / 2, .5, 4) : 4;
    return { v, g, nav, D, z, dt, tFin: tics * dt, dir: nav ? -1 : 1, xs: nav ? 540 : X0, xf: nav ? 640 : 706 };
  }
  // fase de un reloj de luz: n tics transcurridos → altura del fotón y medios tics completos
  function fase(n) { const k = Math.floor(2 * n + 1e-9), fr = 2 * n - k; return { k, y: k % 2 ? lerp(YT, YB, fr) : lerp(YB, YT, fr), fr }; }
  const YZ = 290, zoom = (ax, z) => `translate(${ax} ${YZ}) scale(${z.toFixed(4)}) translate(${-ax} ${-YZ})`;
  function poste(x, txt) {
    return `<g><rect x="${f1(x - 2.5)}" y="314" width="5" height="28" fill="url(#acerov)"/><rect x="${f1(x - 40)}" y="286" width="80" height="30" rx="5" fill="#0a131c" stroke="#5d7286" stroke-width="1.2"/><rect x="${f1(x - 36)}" y="290" width="72" height="22" rx="3" fill="#06202c"/>${T(f1(x), 307, txt, { a: 'middle', f: CIAN, w: 700, s: 16 })}</g>`;
  }
  function fondoReloj(W, H) { return `<rect width="${W}" height="${H}" fill="#070d16"/>` + estrellas(W, 300, 90, 11) + postulados(); }
  function corazonNave(xc, n) {
    const hx = xc + 140, hy = 140;
    if (tap('corazon')) return `<rect x="${hx - 37}" y="${hy - 46}" width="74" height="92" rx="10" fill="url(#raya)" stroke="#8fa3b3" stroke-width="1.4" stroke-dasharray="6 4"/><g opacity=".2">${corazon(hx, hy - 2, 2.1)}</g>`;
    const fr = n - Math.floor(n + 1e-9), p = 1 + .22 * Math.exp(-9 * fr) + .1 * Math.exp(-60 * (fr - .16) ** 2);
    return `<circle cx="${hx}" cy="${hy - 2}" r="${f1(30 * p)}" fill="url(#glowr)" opacity="${f1(.5 * p)}"/>` + corazon(hx, hy - 2, 2.1 * p);
  }
  function vivoReloj(W, H) {
    const G = geo(), t = L.t, { v, g, z, D, dir, xs } = G;
    const nMov = t / G.dt, nFij = t / DT0, fm = fase(nMov), ff = fase(nFij);        // el reloj móvil va γ veces más despacio
    const xw = xs + dir * nMov * D;                                                 // x del reloj móvil (sin zoom)
    const scr = (wx, wy, ax) => [ax + (wx - ax) * z, YZ + (wy - YZ) * z];
    let s = suelo(W, G.nav ? -v * C * t * PX * z : 0), w = '';
    // --- lo que se mueve: estelas, zigzag y reloj
    const col = G.nav ? CIAN : AMB;
    for (let j = Math.max(0, fm.k - 3); j <= fm.k; j++) if (v > 0 && j < fm.k + (fm.fr > .02 ? 1 : 0)) w += relojLuz(xs + dir * j * D / 2, YT, YB, { op: .14 + .06 * (3 - (fm.k - j)), w: 46 / g });
    const pts = []; for (let j = 0; j <= fm.k; j++) pts.push([xs + dir * j * D / 2, j % 2 ? YT : YB]); pts.push([xw, fm.y]);
    w += `<polyline points="${pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ')}" fill="none" stroke="${G.nav ? '#35c3e6' : '#ffb347'}" stroke-width="${9 / z}" opacity=".16" stroke-linejoin="round"/><polyline points="${pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ')}" fill="none" stroke="${col}" stroke-width="${2.6 / z}" opacity=".85" stroke-linejoin="round" stroke-linecap="round"/>`;
    const foton = (x, y, c2) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${20 / Math.sqrt(z)}" fill="url(#${c2 ? 'glowc' : 'glow'})"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${4.2 / Math.sqrt(z)}" fill="${c2 ? '#eaffff' : '#fffbe6'}"/>`;
    if (!G.nav) w += nave(xw, 1 / g, relojLuz(xw, YT, YB) + corazonNave(xw, nMov)) + foton(xw, fm.y);
    else w += `<g transform="translate(${f1(xw)} 0) scale(${(1 / g).toFixed(4)} 1) translate(${f1(-xw)} 0)">${relojLuz(xw, YT, YB, { w: 40 })}</g>` + foton(xw, fm.y, true);
    const pie = x => { const y = scr(0, YB + 13, 0)[1]; return `<rect x="${f1(x - 3)}" y="${f1(y)}" width="6" height="${f1(YR - y)}" fill="url(#acerov)"/><rect x="${f1(x - 18)}" y="${YR - 4}" width="36" height="5" rx="2" fill="#51606c"/>`; };
    if (G.nav) s += pie(scr(xw, 0, xs)[0]); else s += pie(G.xf);
    s += `<g transform="${zoom(xs, z)}">${w}</g>`;
    // --- lo que está quieto en este sistema
    let q = '';
    if (!G.nav) q += relojLuz(G.xf, YT, YB, { w: 40 }) + `<line x1="${G.xf}" y1="${YT + 3}" x2="${G.xf}" y2="${YB - 3}" stroke="${CIAN}" stroke-width="2" opacity=".35"/>` + foton(G.xf, ff.y, true);
    else q += nave(G.xf, 1, relojLuz(G.xf, YT, YB) + `<line x1="${G.xf}" y1="${YT + 3}" x2="${G.xf}" y2="${YB - 3}" stroke="${AMB}" stroke-width="2" opacity=".35"/>` + corazonNave(G.xf, nFij)) + foton(G.xf, ff.y);
    s += `<g transform="${zoom(G.xf, z)}">${q}</g>`;
    // --- triángulo de Pitágoras sobre el primer medio tic
    if (v > 0 && D / 2 * z >= 34 && fm.k >= 1) {
      const [ax, ay] = scr(xs, YB, xs), [bx] = scr(xs + dir * D / 2, YB, xs), [, ty] = scr(xs, YT, xs), yy = ay + 20, ang = Math.atan2(ay - ty, (bx - ax)) * 180 / Math.PI;
      const cm = G.nav ? AMB : CIAN, mk = G.nav ? 'fy' : 'fc';
      s += `<line x1="${f1(ax)}" y1="${f1(yy)}" x2="${f1(bx)}" y2="${f1(yy)}" stroke="${cm}" stroke-width="2" marker-end="url(#${mk})"/><line x1="${f1(ax)}" y1="${f1(yy - 7)}" x2="${f1(ax)}" y2="${f1(yy + 7)}" stroke="${cm}" stroke-width="2"/>`
        + T(bx + dir * 10, yy + 5, 'v · Δt / 2', { f: cm, w: 650, a: dir > 0 ? 'start' : 'end' })
        + `<line x1="${f1(bx + dir * 30 * z)}" y1="${f1(ty + 4)}" x2="${f1(bx + dir * 30 * z)}" y2="${f1(ay - 4)}" stroke="${BLA}" stroke-width="1.6" marker-end="url(#fw)" marker-start="url(#fw)" stroke-dasharray="4 3"/>` + T(bx + dir * (30 * z + 10), (ty + ay) / 2 + 6, 'L', { f: BLA, w: 700, s: 17, a: dir > 0 ? 'start' : 'end', x: 'font-style="italic"' });
      const mx = (ax + bx) / 2 - dir * 12 * Math.sin(ang * Math.PI / 180), my = (ay + ty) / 2 - 12 * Math.abs(Math.cos(ang * Math.PI / 180)), rot = dir > 0 ? -ang : 180 - ang;
      if (Math.hypot(bx - ax, ay - ty) > 100) s += T(f1(mx), f1(my), 'c · Δt / 2', { a: 'middle', f: col, w: 650, x: `transform="rotate(${f1(rot)} ${f1(mx)} ${f1(my)})"` });
    }
    // --- lecturas
    const tMov = t / g, [hx] = scr(xw + (G.nav ? 0 : 140 / g), 0, xs), yTop = scr(0, 70, 0)[1];
    if (!G.nav) {
      const dentro = z == 1 && g < 1.6, ly = dentro ? 216 : Math.max(100, yTop - 46), lx = dentro ? hx : clamp(scr(xw + 100 / g, 0, xs)[0], 70, 640);
      s += lectura(lx, ly, 104, nf(tMov, 1) + ' ns', AMB, 'reloj de la nave', { h: 34, s: 19 });
      const [cx2, cy2] = scr(xw + 140 / g, 138, xs);
      if (dentro) {
        if (tap('corazon')) s += `<circle cx="${f1(cx2)}" cy="${f1(cy2)}" r="15" fill="#0a131c" stroke="${CLA}" stroke-width="1.4"/>` + T(f1(cx2), f1(cy2 + 6), '?', { a: 'middle', f: BLA, w: 700, s: 18 }) + T(f1(cx2), 176, 'tapado', { a: 'middle', f: CLA, w: 600 });
        else s += T(f1(cx2), 184, `tics ${Math.floor(nMov + 1e-9)} · latidos ${Math.floor(nMov + 1e-9)}`, { a: 'middle', f: '#ffb3c1', w: 600 }).replace('<text', '<text textLength="118" lengthAdjust="spacingAndGlyphs"');
        s += `<line x1="${f1(xw + 270 / g)}" y1="252" x2="${f1(xw + 270 / g + 34)}" y2="252" stroke="${BLA}" stroke-width="3" marker-end="url(#fw)"/>` + T(xw + 270 / g - 2, 240, bc(v), { f: BLA, w: 700 });
      } else {
        s += `<line x1="${f1(lx + 60)}" y1="${ly + 22}" x2="${f1(lx + 94)}" y2="${ly + 22}" stroke="${BLA}" stroke-width="3" marker-end="url(#fw)"/>` + T(lx + 60, ly + 8, bc(v), { f: BLA, w: 700 });
        s += T(lx, ly - 30, tap('corazon') ? 'corazón tapado' : `tics ${Math.floor(nMov + 1e-9)} · latidos ${Math.floor(nMov + 1e-9)}`, { a: 'middle', f: tap('corazon') ? CLA : '#ffb3c1', w: 600 });
      }
      if (v > 0 && dentro) s += T(clamp(scr(xw + 100 / g, 0, xs)[0], 160, 520), 283, `medida en el andén: ${nf(1 / g, 2)} de su longitud propia`, { a: 'middle', f: CLA }).replace('<text', '<text textLength="300" lengthAdjust="spacingAndGlyphs"');
      // relojes del andén, sincronizados y colocados donde el fotón vuelve al espejo de abajo
      const paso = v > 0 ? D * z * Math.max(1, Math.ceil(104 / (D * z))) : 210, xsP = [];
      for (let x = X0; x <= 652; x += paso) xsP.push(x);
      xsP.forEach(x => s += poste(x, nf(t, 1) + ' ns')); s += poste(820, nf(t, 1) + ' ns') + T(868, 307, 'sincronizados', { f: CIAN, w: 600 });
      const yl = scr(0, YT, 0)[1];
      s += T(G.xf - 34, yl + 60, 'reloj igual', { a: 'end', f: CIAN, w: 600 }) + T(G.xf - 34, yl + 77, 'en el andén', { a: 'end', f: CIAN, w: 600 });
    } else {
      const [mx] = scr(xw, 0, xs), yl = scr(0, YT, 0)[1];
      s += lectura(clamp(mx, 70, 560), Math.max(92, yl - 52), 104, nf(tMov, 1) + ' ns', CIAN, 'reloj del andén', { h: 34, s: 19 });
      const dentro = z == 1, nx = scr(G.xf + 140, 0, G.xf)[0];
      s += lectura(dentro ? nx : G.xf + 100 * z, dentro ? 216 : Math.max(92, yl - 52), 104, nf(t, 1) + ' ns', AMB, 'relojes de la nave', { h: 34, s: 19 });
      if (tap('corazon')) { const [cx2, cy2] = scr(G.xf + 140, 138, G.xf); s += `<circle cx="${f1(cx2)}" cy="${f1(cy2)}" r="${Math.max(9, 15 * z)}" fill="#0a131c" stroke="${CLA}" stroke-width="1.4"/>` + T(f1(cx2), f1(cy2 + 6), '?', { a: 'middle', f: BLA, w: 700, s: 18 }) + (dentro ? T(f1(cx2), 176, 'tapado', { a: 'middle', f: CLA, w: 600 }) : ''); }
      else if (dentro) s += T(nx, 184, `tics ${Math.floor(nFij + 1e-9)} · latidos ${Math.floor(nFij + 1e-9)}`, { a: 'middle', f: '#ffb3c1', w: 600 });
      { const lx = clamp(mx, 70, 560), ly = Math.max(92, yl - 52); if (v > 0) s += `<line x1="${f1(lx - 60)}" y1="${ly + 22}" x2="${f1(lx - 94)}" y2="${ly + 22}" stroke="${BLA}" stroke-width="3" marker-end="url(#fw)"/>` + T(lx - 60, ly + 8, bc(v), { a: 'end', f: BLA, w: 700 }); }
      s += `<rect x="724" y="8" width="248" height="52" rx="8" fill="#0a131c" fill-opacity=".9" stroke="#4d6477"/>` + T(736, 30, 'Medido en la nave', { f: BLA, w: 700 }) + T(736, 50, 'la nave está quieta: se mueve el andén', { f: CLA }).replace('<text', '<text textLength="224" lengthAdjust="spacingAndGlyphs"');
    }
    // --- recuadro de reciprocidad (medido en la nave), solo con sitio
    if (!G.nav) {
      const ix = 758, iy = 70, iw = 216, ih = 204;
      s += `<g><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="10" fill="#0a131c" fill-opacity=".94" stroke="#4d6477"/>${T(ix + 12, iy + 22, 'Medido en la nave', { f: BLA, w: 700 })}
      ${relojLuz(ix + 40, iy + 58, iy + 128, { w: 34 })}<line x1="${ix + 40}" y1="${iy + 61}" x2="${ix + 40}" y2="${iy + 125}" stroke="${AMB}" stroke-width="2.4" marker-end="url(#fy)" marker-start="url(#fy)"/>
      ${T(ix + 40, iy + 158, 'el suyo', { a: 'middle', f: AMB, w: 600 })}${T(ix + 40, iy + 177, nf(DT0, 2) + ' ns', { a: 'middle', f: AMB, w: 700 })}
      ${relojLuz(ix + 200, iy + 58, iy + 128, { w: 24, op: .3 })}${relojLuz(ix + 120, iy + 58, iy + 128, { w: 24 })}
      <polyline points="${ix + 200},${iy + 128} ${ix + 160},${iy + 58} ${ix + 120},${iy + 128}" fill="none" stroke="${CIAN}" stroke-width="2.4" stroke-linejoin="round"/>
      <line x1="${ix + 196}" y1="${iy + 42}" x2="${ix + 130}" y2="${iy + 42}" stroke="${BLA}" stroke-width="2" marker-end="url(#fw)"/>
      ${T(ix + 160, iy + 158, 'el del andén', { a: 'middle', f: CIAN, w: 600 })}${T(ix + 160, iy + 177, nf(G.dt, 2) + ' ns', { a: 'middle', f: CIAN, w: 700 })}
      ${T(ix + 12, iy + 197, v > 0 ? 'cada uno mide más en el otro' : 'en reposo miden lo mismo', { f: BLA, w: 600 }).replace('<text', '<text textLength="192" lengthAdjust="spacingAndGlyphs"')}</g>`;
    }
    s += lenta(0, 339, `Cámara lenta: ${factorTxt(3.6 / (G.dt * 1e-9) / S.vel)} (tiempo de${G.nav ? ' la nave' : 'l andén'})`, !L.run, 974);
    return s;
  }
  function gammaSVG(W, H) {
    const x0 = 58, x1 = W - 22, y0 = H - 34, y1 = 18, gx = v => x0 + v * (x1 - x0), gy = g => y0 - (g - 1) / 7 * (y0 - y1 - 6);
    let d = ejes(x0, y0, x1, y1);
    [1, 2, 4, 6, 8].forEach(g => d += `<line x1="${x0 - 4}" y1="${gy(g)}" x2="${x1}" y2="${gy(g)}" stroke="#e3e9ee"/>${T(x0 - 10, gy(g) + 5, g, { a: 'end', f: MUT })}`);
    [0, .2, .4, .6, .8, 1].forEach(v => d += `<line x1="${gx(v)}" y1="${y0}" x2="${gx(v)}" y2="${y0 + 5}" stroke="#7d8d9a"/>${T(gx(v), y0 + 22, v == 0 ? '0' : v == 1 ? 'c' : nf(v, 1) + ' · c', { a: 'middle', f: MUT })}`);
    d += `<line x1="${gx(1)}" y1="${y1}" x2="${gx(1)}" y2="${y0}" stroke="${NAR}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    let p = ''; for (let v = 0; v <= .9922; v += .004) p += (p ? 'L' : 'M') + gx(v).toFixed(1) + ' ' + gy(gam(v)).toFixed(1);
    d += `<path d="${p}" fill="none" stroke="${AZ}" stroke-width="3"/>`;
    [[.8, '1,67'], [.99, '7,09']].forEach(([v, t]) => { const g = gam(v); if (Math.abs(v - L.v) > .045) d += `<circle cx="${gx(v)}" cy="${gy(g)}" r="5" fill="#fff" stroke="${AZ}" stroke-width="2"/>${T(gx(v) - 10, gy(g) - (v > .9 ? -5 : 9), t, { a: 'end', f: MUT, w: 600 })}`; });
    const v = L.v, g = gam(v), px = gx(v), py = gy(g), izq = px > x0 + 150, txt = 'ahora: ' + nf(g, 2), tw = txt.length * 8.6 + 22;
    d += `<line x1="${px}" y1="${y0}" x2="${px}" y2="${py}" stroke="${AZ}" stroke-dasharray="4 3"/><circle cx="${px}" cy="${py}" r="11" fill="${AZ}" opacity=".18"/><circle cx="${px}" cy="${py}" r="6" fill="${AZ}"/>`;
    const bx = izq ? px - tw - 10 : px + 12, by = clamp(py - 44, y1, y0 - 60);
    d += `<rect x="${f1(bx)}" y="${f1(by)}" width="${tw}" height="28" rx="14" fill="#e2f0f6"/>${T(f1(bx + tw / 2), f1(by + 19), txt, { a: 'middle', f: AZ, w: 700 })}`;
    if (v < .55 || v > .9) d += T(x0 + 16, y1 + 16, 'γ = Δt / Δt₀', { w: 700 }) + (v > .9 ? T(x0 + 16, y1 + 38, 'No crece a ritmo constante:', { f: MUT }) + T(x0 + 16, y1 + 58, 'se dispara al acercarse a c.', { f: MUT }) : T(x0 + 16, y1 + 38, 'Hasta 0,5 · c apenas pasa de 1.', { f: MUT }));
    else d += T(x0 + 16, y1 + 16, 'γ = Δt / Δt₀', { w: 700 }) + T(x0 + 16, y1 + 38, 'No crece a ritmo constante:', { f: MUT }) + T(x0 + 16, y1 + 58, 'se dispara al acercarse a c.', { f: MUT });
    return d;
  }
  function cuentaReloj() {
    const G = geo(), a = G.nav ? ['En el andén', 'la nave', 'del andén'] : ['En la nave', 'el andén', 'de la nave'];
    return `<div class="caja"><h3 class="${G.nav ? 'baja' : 'oro'}">${a[0]} <span>· un solo reloj</span></h3>
      ${kv('Δt₀ = 2 · L / c <span class="mut">(L = 1 m)</span>', nf(DT0, 2) + ' ns')}<div class="prop">Es el tiempo propio de ese reloj.</div></div>
      <div class="caja"><h3 class="${G.nav ? 'oro' : 'baja'}">Medido en ${a[1]} <span>· dos relojes</span></h3>
      <div class="fo">(c · Δt / 2)² = L² + (v · Δt / 2)²</div>
      <div class="kv"><span>Δt = Δt₀ / √(1 − ${nf(G.v, 2)}²) = ${nf(DT0, 2)} / ${nf(1 / G.g, 3)}</span></div></div>
      <div class="res azul"><span>Δt = ${nf(G.g, 2)} · Δt₀</span><span>${nf(G.dt, 2)} ns</span></div>
      <div class="nota"><b>Vale en los dos sentidos:</b> ${G.nav ? 'el andén' : 'la nave'} mide ${nf(G.dt, 2)} ns en el reloj ${G.nav ? 'de la nave' : 'del andén'}. La altura L no se contrae.</div>`;
  }

  /* ================= el modo ================= */
  const VOTO1 = { id: 'destellos', nota: 'antes de girar', q: 'Giramos el aparato 90°. ¿Cambia la ventaja de un destello sobre el otro?',
    o: ['Sí: el viento frena más a uno', 'No: es la misma en cualquier giro', 'Sí, pero no se pudo medir'], ok: 1, btn: 'Destapar lo que se midió',
    p: ['Es lo que se esperaba con el éter.', , 'El aparato podía medir un efecto veinte veces menor que el esperado.'],
    e: 'En 1887 no cambió nada al girar: se esperaban 0,37 franjas y se midió menos de 0,02. No demuestra la relatividad: descarta este éter.', sig: ['ir:post', 'Los postulados ›'] };
  const VOTO2 = { id: 'corazon', nota: 'antes de arrancar', q: 'Junto al reloj de luz late un corazón. Medido en el andén, ¿seguirá su ritmo?',
    o: ['Sí: van siempre acompasados', 'No: late como siempre, no tiene luz', 'En la nave sí; en el andén, no'], ok: 0, btn: 'Destapar el corazón',
    p: ['', 'Así el viajero sabría que se mueve sin mirar fuera.', 'Lo que coincide en la nave coincide para todos.'],
    e: 'Lo exige el primer postulado. El reloj de luz no «se estropea»: todo lo que pasa en la nave dura γ veces más medido en el andén.', sig: ['modo:muones', 'Muones ›'] };
  function setV(v) { L.v = clamp(Math.round(v * 100) / 100, 0, .99); L.t = 0; L.run = false; L.fin = false; L.tp = 0; L.runp = false; L.finp = false; }
  function setVc(v) { L.vc = clamp(Math.round(v * 100) / 100, .1, .6); L.tc = 0; L.runc = false; L.finc = false; L.reg = {}; }
  const vPanel = () => `<div style="display:flex;align-items:baseline;gap:12px"><span class="gran" id="m-v">v = ${bc(L.v)}</span><span class="gam" id="m-g">γ = ${nf(gam(L.v), 2)}</span></div>
    <input type="range" min="0" max="0.99" step="0.01" value="${L.v}" data-i="v" aria-label="Velocidad de la nave, en fracción de c" aria-valuetext="${bc(L.v)}">
    <div class="esc"><span>0</span><span>0,5 · c</span><span>0,99 · c</span></div>`;
  const medir = () => `<div class="fila" style="margin-top:9px"><span class="mut">Medir en</span>${seg([['med:anden', 'el andén'], ['med:nave', 'la nave']], 'med:' + L.med, '', 'Sistema en el que se mide')}`;
  MODOS.luz = {
    nombre: '¿La luz suma?', votos: ['destellos', 'corazon'], ini,
    lay: () => LAY_ANCHA(364),
    lee(P) {
      const p = P.get('paso'); if (PASOS.some(x => x[0] == p)) L.paso = p;
      if (P.has('v')) L.v = clamp(+P.get('v') || 0, 0, .99);
      if (P.has('eter')) L.vc = clamp(+P.get('eter') || .4, .1, .6);
      if (P.get('med') == 'nave') L.med = 'nave';
      if (P.get('giro') == '90') L.ang = L.angA = 90;
      if (P.get('hip') == 'real' && !tap('destellos')) L.hip = 'real';
      if (P.get('suma') == '0') L.sum = false;
    },
    enlace: () => ({ paso: L.paso, v: L.paso == 'reloj' || L.paso == 'post' ? L.v : '', med: L.med == 'nave' && (L.paso == 'reloj' || L.paso == 'post') ? 'nave' : '', eter: L.paso == 'carrera' && L.vc != .4 ? L.vc : '', giro: L.paso == 'carrera' && L.ang ? 90 : '', hip: L.paso == 'carrera' && L.hip == 'real' ? 'real' : '', suma: L.paso == 'post' && !L.sum ? 0 : '' }),
    barra() {
      const e = { carrera: `Michelson y Morley, 1887 <span class="dh na">¿cambia la ventaja al girar?</span>`, post: `La luz no suma <span class="dh az">va a c, se mueva o no la fuente</span>`, reloj: `Δt = γ · Δt₀ <span class="dh az">γ = 1 / √(1 − v² / c²)</span>`, franjas: `Δn = 2 · L · v² / (λ · c²) <span class="dh na">esperado: ${nf(DN, 2)} franjas</span>` }[L.paso];
      return `<span class="rot">Paso</span>` + PASOS.map(([k, t]) => chip('ir:' + k, t, L.paso == k, k == 'franjas' ? 'reto' : '')).join('') + `<div class="ec">${e}</div>`;
    },
    fondo: (W, H) => L.paso == 'reloj' ? fondoReloj(W, H) : L.paso == 'post' ? fondoPost(W, H) : fondoCarrera(W, H),
    vivo: (W, H) => L.paso == 'reloj' ? vivoReloj(W, H) : L.paso == 'post' ? vivoPost(W, H) : L.paso == 'franjas' ? vivoFranjas(W, H) : vivoCarrera(W, H),
    desc: () => L.paso == 'reloj' ? `Reloj de luz en una nave a ${bc(L.v)}. Un tic dura ${nf(DT0, 2)} nanosegundos en su sistema y ${nf(DT0 * gam(L.v), 2)} medido en el otro.` : L.paso == 'post' ? 'Dos destellos, uno de la nave y otro de la farola del andén, avanzan juntos a c.' : L.paso == 'franjas' ? 'Interferómetro de Michelson y Morley sobre una losa giratoria y franjas en el anteojo.' : 'Interferómetro visto desde arriba: dos destellos recorren dos brazos perpendiculares y vuelven.',
    titMan: () => ({ carrera: 'El aparato', post: 'Velocidad de la nave', reloj: 'Velocidad de la nave', franjas: 'Girar la losa' }[L.paso]),
    notaMan: () => 'teclado: ← →',
    mandos() {
      if (L.paso == 'carrera') return `<div style="display:flex;align-items:baseline;gap:10px"><span class="gran" id="m-v" style="font-size:22px">viento de éter: ${bc(L.vc)}</span></div>
        <input type="range" min="0.1" max="0.6" step="0.01" value="${L.vc}" data-i="vc" aria-label="Velocidad del viento de éter, en fracción de c" aria-valuetext="${bc(L.vc)}"${L.hip == 'real' ? ' disabled' : ''}>
        <div class="esc"><span>0,1 · c</span><span>exagerada</span><span>0,6 · c</span></div>
        <div class="fila" style="margin-top:8px"><button type="button" class="btn pri f1" data-a="play" title="Tecla: espacio">${L.runc ? I_PAUSA + ' Pausa' : I_PLAY + ' ' + (L.finc ? 'Repetir' : 'Lanzar los destellos')}</button><button type="button" class="btn" data-a="gira" title="Tecla: G">${I_REI} Girar 90°</button></div>
        <div class="fila" style="margin-top:9px"><span class="mut">Ver</span>${seg([['hip:eter', 'lo esperado con éter'], ['hip:real', 'lo que se midió', tap('destellos'), tap('destellos') ? 'Tapado hasta que se vote' : '']], 'hip:' + L.hip, '', 'Qué se ve')}</div>
        <div class="fila" style="margin-top:9px;justify-content:space-between">${sw('swtap', 'Lo medido, tapado', tap('destellos'))}<button type="button" class="btn peq" data-a="paso" title="Tecla: P">${I_PASO} Paso</button></div>`;
      if (L.paso == 'post') return vPanel() + marcha(L.runp, 'Encender los destellos', 'Paso', L.finp) + medir() + `</div><div class="fila" style="margin-top:9px">${sw('sum', 'Comparar con «si la luz sumara»', L.sum)}</div>`;
      if (L.paso == 'franjas') return `<div style="display:flex;align-items:baseline;gap:10px"><span class="gran" id="m-v">girada ${nf(L.af % 360, 0)}°</span><span class="gam" id="m-g">${nf(dEsp(L.af), 2)} de franja</span></div>
        <input type="range" min="0" max="360" step="1" value="${L.af % 360}" data-i="af" aria-label="Giro de la losa en grados" style="--pista:linear-gradient(90deg,#cfe3ee,#005a80 25%,#cfe3ee 50%,#005a80 75%,#cfe3ee)">
        <div class="esc"><span>0°</span><span>90°</span><span>180°</span><span>270°</span><span>360°</span></div>` + marcha(L.runf, 'Girar', '+ 22,5°', false) + `<div class="fila" style="margin-top:9px">${sw('swtap', 'Lo medido, tapado', tap('destellos'))}</div><div class="mut" style="margin-top:6px">Tomaban una lectura cada 22,5°: 16 por vuelta.</div>`;
      return vPanel() + marcha(L.run, L.t > 0 ? 'Seguir' : 'Arrancar', 'Medio tic', L.fin) + medir() + `<span class="f1"></span></div><div class="fila" style="margin-top:9px;justify-content:space-between">${sw('swtap', 'Corazón tapado', tap('corazon'))}</div>`;
    },
    titDia: () => ({ carrera: 'La ventaja al girar', post: '¿Suma la luz?', reloj: 'Cuánto más mide el otro', franjas: 'Desplazamiento de las franjas' }[L.paso]),
    notaDia: () => ({ carrera: 'ida y vuelta', post: 'medido en cualquier sistema', reloj: 'factor γ', franjas: 'según el giro de la losa' }[L.paso]),
    diag: (W, H) => L.paso == 'reloj' ? gammaSVG(W, H) : L.paso == 'post' ? diagPost(W, H) : L.paso == 'franjas' ? diagFranjas(W, H) : diagCarrera(W, H),
    cuenta: () => L.paso == 'reloj' ? cuentaReloj() : L.paso == 'post' ? cuentaPost() : L.paso == 'franjas' ? cuentaFranjas() : cuentaCarrera(),
    notaCu: () => ({ carrera: 'con éter', post: 'no suma', reloj: 'Pitágoras', franjas: '1887, sin exagerar' }[L.paso]),
    voto() {
      if (L.paso == 'reloj') return VOTO2;
      if (L.paso == 'post') return { tit: 'Antes de seguir', nota: 'son postulados', html: `<p class="n"><b>Son postulados:</b> una decisión de Einstein en 1905, no una conclusión del experimento de Michelson y Morley.</p><p class="n">Si la luz va a c para los dos, lo que tiene que cambiar es el tiempo y el espacio que mide cada uno.</p><div class="pnav"><span class="f1"></span><button type="button" class="btn pri" data-a="ir:reloj">El reloj de luz ›</button></div>` };
      return VOTO1;
    },
    alDestapar(id) { if (id == 'destellos' && L.paso == 'carrera') { L.hip = 'real'; L.tc = 0; L.runc = true; L.finc = false; } },
    alTapar() { if (tap('destellos')) { L.hip = 'eter'; L.tc = 0; L.runc = false; L.finc = false; } },
    accion(a, r) {
      const p = L.paso;
      if (a == 'ir') { L.paso = r[0]; L.run = L.runc = L.runp = L.runf = false; refresca(); const b = $(`#barra [data-a="ir:${r[0]}"]`); b && b.focus(); return; }
      if (a == 'med') { L.med = r[0]; L.t = 0; L.run = false; L.fin = false; L.tp = 0; L.runp = false; L.finp = false; pinta(); return; }
      if (a == 'swtap') { destapa(tap(p == 'reloj' ? 'corazon' : 'destellos')); return; }
      if (a == 'sum') { L.sum = !L.sum; pinta('vm'); return; }
      if (a == 'hip') { L.hip = r[0]; L.tc = 0; L.runc = false; L.finc = false; pinta(); return; }
      if (a == 'gira') { if (p == 'franjas') { L.af = (Math.round(L.af / 90) * 90 + 90) % 360; pinta(); return; } if (p != 'carrera' || L.gir) return; L.gir = L.ang ? -1 : 1; L.tc = 0; L.runc = false; L.finc = false; pinta('m'); return; }
      if (p == 'carrera') {
        const R = carrera();
        if (a == 'play') { if (L.gir) return; if (L.finc) { L.tc = 0; L.finc = false; } L.runc = !L.runc; }
        if (a == 'paso') { if (L.gir) return; if (L.finc) { L.tc = 0; L.finc = false; } L.runc = false; avanzaC(R.max / 8); }
        if (a == 'rei') { L.tc = 0; L.runc = false; L.finc = false; }
      } else if (p == 'post') {
        const G = postGeo();
        if (a == 'play') { if (L.finp) { L.tp = 0; L.finp = false; } L.runp = !L.runp; }
        if (a == 'paso') { if (L.finp) { L.tp = 0; L.finp = false; } L.runp = false; L.tp = Math.min(G.tFin, L.tp + G.tFin / 5); if (L.tp >= G.tFin - 1e-9) L.finp = true; }
        if (a == 'rei') { L.tp = 0; L.runp = false; L.finp = false; }
      } else if (p == 'franjas') {
        if (a == 'play') L.runf = !L.runf;
        if (a == 'paso') { L.runf = false; L.af = (Math.round(L.af / 22.5) * 22.5 + 22.5) % 360; }
        if (a == 'rei') { L.af = 0; L.runf = false; }
      } else {
        const G = geo();
        if (a == 'play') { if (L.fin) { L.t = 0; L.fin = false; } L.run = !L.run; }
        if (a == 'paso') { if (L.fin) { L.t = 0; L.fin = false; } L.run = false; L.t = Math.min(G.tFin, (Math.floor(L.t / (G.dt / 2) + 1e-6) + 1) * G.dt / 2); if (L.t >= G.tFin - 1e-9) L.fin = true; di(`Medio tic. Reloj ${G.nav ? 'del andén' : 'de la nave'}: ${nf(L.t / G.g, 1)} nanosegundos. Relojes ${G.nav ? 'de la nave' : 'del andén'}: ${nf(L.t, 1)}.`); }
        if (a == 'rei') { L.t = 0; L.run = false; L.fin = false; }
      }
      pinta('vmdc');
    },
    entrada(id, val) {
      if (id == 'v') { setV(val); pon('m-v', 'v = ' + bc(L.v)); pon('m-g', 'γ = ' + nf(gam(L.v), 2)); pinta('vdc'); }
      if (id == 'vc') { setVc(val); pon('m-v', 'viento de éter: ' + bc(L.vc)); pinta('vdc'); }
      if (id == 'af') { L.af = val; L.runf = false; pon('m-v', `girada ${nf(L.af, 0)}°`); pon('m-g', nf(dEsp(L.af), 2) + ' de franja'); pinta('vd'); }
    },
    flecha(s, may) {
      if (L.paso == 'carrera') { if (L.hip == 'real') return; setVc(L.vc + s * (may ? .1 : .01)); }
      else if (L.paso == 'franjas') { L.af = ((L.af + s * (may ? 22.5 : 1)) % 360 + 360) % 360; L.runf = false; }
      else setV(L.v + s * (may ? .1 : .01));
      pinta('vmdc');
    },
    tecla(k) { if (k == 'g') this.accion('gira', []); },
    tick(dt, real) {
      reloj += real;
      if (L.paso == 'carrera') {
        if (L.gir) { L.angA = clamp(L.angA + L.gir * real * 110, 0, 90); if (L.angA == 0 || L.angA == 90) { L.ang = L.angA; L.gir = 0; pinta('m'); di(`Aparato ${L.ang ? 'girado 90 grados' : 'a 0 grados'}.`); } }
        if (L.runc) avanzaC(carrera().max / 4 * dt);
        pinta('v');
      } else if (L.paso == 'post') {
        if (L.runp) { const G = postGeo(); L.tp = Math.min(G.tFin, L.tp + G.tFin / 4 * dt); if (L.tp >= G.tFin) { L.runp = false; L.finp = true; pinta('m'); } pinta('v'); }
      } else if (L.paso == 'franjas') {
        if (L.runf) { L.af = (L.af + 45 * dt) % 360; pinta('vd'); const i = $('#man [data-i="af"]'); if (i) i.value = L.af; pon('m-v', `girada ${nf(L.af, 0)}°`); pon('m-g', nf(dEsp(L.af), 2) + ' de franja'); }
      } else if (L.run) {
        const G = geo(); L.t = Math.min(G.tFin, L.t + G.dt / 3.6 * dt);
        if (L.t >= G.tFin) { L.run = false; L.fin = true; pinta('m'); }
        pinta('v');
      }
    },
    ayuda: () => `<ul><li><b>1 · La carrera de destellos.</b> El interferómetro de Michelson y Morley, dibujado desde arriba. Dos destellos salen a la vez de la lámina del centro, van hasta un espejo y vuelven. Con la hipótesis del éter, el que va contra el viento y a favor tarda más que el que lo cruza, así que al <b>girar 90°</b> la ventaja debería cambiar. Vota antes de destapar lo que se midió.</li>
      <li><b>2 · Los postulados.</b> La nave y la farola encienden un destello en el mismo sitio y en el mismo instante. Mide en el andén y en la nave: siempre c.</li>
      <li><b>3 · El reloj de luz.</b> Mueve la velocidad y avanza de medio tic en medio tic. El zigzag es el camino de la luz medido en el andén; el triángulo da Δt = γ · Δt₀. Cambia «Medir en» para ver lo mismo desde la nave. Vota qué hará el corazón antes de destaparlo.</li>
      <li><b>Las franjas.</b> El aparato real, sin exagerar la velocidad: lo que se esperaba ver en el anteojo y lo que se vio.</li></ul>
      <p class="fino">La nave se dibuja más corta porque su longitud, medida en el andén, se contrae en la dirección del movimiento. Cuando va muy deprisa, la escena se aleja para que quepa un tic entero.</p>`
  };
  function avanzaC(d) {
    const R = carrera(); L.tc = Math.min(R.max, L.tc + d);
    if (L.tc >= R.max - 1e-9 && !L.finc) { L.runc = false; L.finc = true; L.reg[L.hip + L.ang] = R.vent; pinta('m'); di(`Destello A: ${nf(R.A.t, 2)} nanosegundos. Destello B: ${nf(R.B.t, 2)}. Ventaja de B: ${nf(R.vent, 2)}.`); }
  }
  L.reg = {};
  const ini0 = MODOS.luz.ini; MODOS.luz.ini = () => { ini0(); L.reg = {}; };
})();
