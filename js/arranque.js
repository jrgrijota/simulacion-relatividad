// Arranque: parámetros del enlace para clase, eventos, teclado y bucle de animación.
(function () {
  'use strict';
  $('#defs').innerHTML = '<defs>' + DEFS + '</defs>';
  const m0 = P.get('modo'); if (MODOS[m0]) S.modo = m0;
  const vel = +P.get('vel'); if (VELS.some(v => v[0] == vel)) S.vel = vel;
  (P.get('ver') || '').split('-').filter(Boolean).forEach(id => vs(id).d = true);
  for (const k of ORDEN) if (MODOS[k].lee) MODOS[k].lee(P);

  document.addEventListener('click', ev => { const el = ev.target.closest('[data-a]'); if (el && !el.disabled) accion(el, ev); });
  document.addEventListener('input', ev => { const el = ev.target.closest('[data-i]'); if (el && M().entrada) M().entrada(el.dataset.i, +el.value, el); });
  document.addEventListener('keydown', ev => {
    if (ev.key == 'Escape' && S.amp) { S.amp = false; $('#amp').hidden = true; const b = $('.ampb'); b && b.focus(); return; }
    if (ev.target.closest('dialog') || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const m = M(), campo = ev.target.closest('input,button,a,select,textarea'), k = ev.key.toLowerCase();
    if (ev.key == ' ' && !campo) { ev.preventDefault(); m.accion('play', []); }
    else if (k == 'p') m.accion('paso', []);
    else if (k == 'r') m.accion('rei', []);
    else if (k == 'd') { const V = m.voto(); if (V.q) destapa(tap(V.id)); }
    else if ((ev.key == 'ArrowLeft' || ev.key == 'ArrowRight') && !ev.target.closest('input')) { ev.preventDefault(); m.flecha(ev.key == 'ArrowRight' ? 1 : -1, ev.shiftKey); }
    else if (m.tecla) m.tecla(k);
  });
  addEventListener('resize', ajusta);
  ajusta();
  cambiaModo(S.modo);
  let t0 = performance.now();
  function bucle(t) { const dt = Math.min(.05, (t - t0) / 1000); t0 = t; try { M().tick && M().tick(dt * S.vel, dt); } catch (e) { console.error(e); } requestAnimationFrame(bucle); }
  requestAnimationFrame(bucle);
  window.__rel = { S, MODOS, pinta, cambiaModo, refresca };
})();
