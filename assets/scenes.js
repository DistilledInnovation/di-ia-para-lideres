/* Escenas 3D del curso · Three.js */
import * as THREE from 'three';

const C = { teal: 0x0F3B49, blue: 0x469DE6, cyan: 0xBCF8FF, mint: 0x00FFCC, yellow: 0xFECB28, white: 0xffffff };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function glOK() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } }

/* Round, soft sprite for points */
const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t; })();

/* Generic scene factory: resizes to its container, renders only when visible */
function stage(canvasId, { fov = 45, pos = [0, 4, 10], look = [0, 0, 0] } = {}) {
  const canvas = document.getElementById(canvasId); if (!canvas) return null;
  const host = canvas.parentElement;
  if (!glOK()) { host.insertAdjacentHTML('beforeend', '<div class="nogl">Tu navegador no tiene WebGL activo: la visualización 3D no está disponible, pero todo el contenido sigue aquí.</div>'); return null; }
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, .1, 200);
  camera.position.set(...pos); camera.lookAt(...look);
  scene.add(new THREE.AmbientLight(0xffffff, .55));
  const dl = new THREE.DirectionalLight(0xffffff, 1.1); dl.position.set(5, 10, 7); scene.add(dl);
  const pl = new THREE.PointLight(C.mint, 18, 30); pl.position.set(-4, 3, 2); scene.add(pl);
  const labels = [];
  const S = { scene, camera, renderer, host, labels, visible: false, update: null, mouse: { x: 0, y: 0 } };
  const base = new THREE.Vector3(...pos), tgt = new THREE.Vector3(...look);
  const resize = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h;
    const k = camera.aspect < 1.25 ? Math.pow(1.25 / camera.aspect, .8) : 1; camera.position.copy(tgt).add(base.clone().sub(tgt).multiplyScalar(k)); camera.lookAt(tgt); camera.updateProjectionMatrix(); };
  new ResizeObserver(resize).observe(host); resize();
  new IntersectionObserver(([e]) => { S.visible = e.isIntersecting; }, { threshold: .02 }).observe(host);
  host.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); S.mouse.x = (e.clientX - r.left) / r.width * 2 - 1; S.mouse.y = -((e.clientY - r.top) / r.height * 2 - 1); });
  S.label = (text, obj, cls = 'lbl tag') => { const el = document.createElement('div'); el.className = cls; el.innerHTML = text; host.appendChild(el); const L = { el, obj, v: new THREE.Vector3() }; labels.push(L); return L; };
  const clock = new THREE.Clock(); let t = 0;
  const loop = () => {
    requestAnimationFrame(loop);
    if (!S.visible) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), .05); t += reduce ? dt * .25 : dt;
    S.update && S.update(t, dt);
    renderer.render(scene, camera);
    const w = host.clientWidth, h = host.clientHeight;
    labels.forEach(L => { (L.obj.isVector3 ? L.v.copy(L.obj) : L.obj.getWorldPosition(L.v)); L.v.project(camera); L.el.style.left = ((L.v.x + 1) / 2 * w) + 'px'; L.el.style.top = ((1 - L.v.y) / 2 * h) + 'px'; L.el.style.opacity = L.v.z < 1 ? (L.hide ? 0 : 1) : 0; });
  };
  loop();
  return S;
}
const lerp = (a, b, k) => a + (b - a) * k;
const ICO_PLAY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>';
const ICO_PAUSE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>';

/* ============ HERO · partículas que se destilan ============ */
(() => {
  const S = stage('scene-hero', { fov: 50, pos: [0, 0, 14] }); if (!S) return;
  const N = innerWidth < 700 ? 2600 : 5200;
  const shapes = [new Float32Array(N * 3), new Float32Array(N * 3), new Float32Array(N * 3)];
  for (let i = 0; i < N; i++) {
    // 0 · caos: nube dispersa
    const r = 4 + Math.random() * 6, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    shapes[0].set([r * Math.sin(ph) * Math.cos(th) * 1.5, r * Math.cos(ph) * .8, r * Math.sin(ph) * Math.sin(th)], i * 3);
    // 1 · destilación: embudo en espiral
    const u = i / N, a = u * Math.PI * 26, rad = .25 + (1 - u) * 4.6;
    shapes[1].set([Math.cos(a) * rad + (Math.random() - .5) * .25, 5 - u * 10, Math.sin(a) * rad + (Math.random() - .5) * .25], i * 3);
    // 2 · loop: toro (sistema)
    const p = Math.random() * Math.PI * 2, q = Math.random() * Math.PI * 2, R = 4.2, rr = .55 + Math.random() * .35;
    shapes[2].set([(R + rr * Math.cos(q)) * Math.cos(p), rr * Math.sin(q), (R + rr * Math.cos(q)) * Math.sin(p)], i * 3);
  }
  const pos = new Float32Array(shapes[0]); const col = new Float32Array(N * 3);
  const ca = new THREE.Color(C.blue), cb = new THREE.Color(C.mint), cc = new THREE.Color(C.cyan);
  for (let i = 0; i < N; i++) { const k = Math.random(); const c = k < .5 ? ca.clone().lerp(cc, k * 2) : cc.clone().lerp(cb, (k - .5) * 2); col.set([c.r, c.g, c.b], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.PointsMaterial({ size: innerWidth < 700 ? .12 : .16, map: dotTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .95 });
  const pts = new THREE.Points(g, m); S.scene.add(pts);
  // gota central
  const drop = new THREE.Mesh(new THREE.SphereGeometry(.35, 32, 32), new THREE.MeshStandardMaterial({ color: C.yellow, emissive: C.yellow, emissiveIntensity: .8 }));
  S.scene.add(drop);
  const group = new THREE.Group(); group.add(pts); group.add(drop); S.scene.add(group);
  group.position.x = innerWidth > 980 ? 3.2 : 0;
  let target = 0, last = 0;
  S.update = (t) => {
    const cyc = t % 18, phase = cyc < 4 ? 0 : cyc < 11 ? 1 : 2; if (phase !== last) { target = phase; last = phase; }
    const A = shapes[target]; const k = .025;
    for (let i = 0; i < N * 3; i++) pos[i] += (A[i] - pos[i]) * k;
    g.attributes.position.needsUpdate = true;
    group.rotation.y = t * .08 + S.mouse.x * .35; group.rotation.x = .25 + S.mouse.y * .15;
    drop.position.y = target === 1 ? -5.4 + Math.sin(t * 2) * .1 : Math.sin(t) * .3;
    drop.scale.setScalar(target === 1 ? 1 : .6);
  };
  addEventListener('resize', () => { group.position.x = innerWidth > 980 ? 3.2 : 0; });
})();


/* ============ M1 · el costo de la inteligencia ============ */
(() => {
  const S = stage('scene-cost', { fov: 42, pos: [0, 3.4, 13.5], look: [0, 2.6, 0] }); if (!S) return;
  const grp = new THREE.Group(); S.scene.add(grp);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(7, 64), new THREE.MeshBasicMaterial({ color: C.cyan, transparent: true, opacity: .07 })); floor.rotation.x = -Math.PI / 2; grp.add(floor);
  // Columna 2022 (USD 20) y columna 2024 (USD 0,07) a la misma escala lineal: la segunda casi desaparece
  const H0 = 5.2, H1 = Math.max(H0 * 0.07 / 20, .03);
  const mk = (x, color, h) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1, 1.8), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: .25, metalness: .2, roughness: .35 })); m.position.set(x, .5, 0); m.scale.y = .01; grp.add(m); return m; };
  const a = mk(-2.6, C.blue, H0), b = mk(2.6, C.mint, H1);
  const ta = new THREE.Object3D(); grp.add(ta); const tb = new THREE.Object3D(); grp.add(tb);
  const la = S.label('<b>Nov. 2022</b> · USD 20,00', ta), lb = S.label('<b>Oct. 2024</b> · USD 0,07', tb);
  const big = new THREE.Object3D(); big.position.set(2.6, 2.4, 0); grp.add(big); const lbig = S.label('≈ 280× más barato', big, 'lbl big-lbl');
  // partículas que caen desde la columna alta
  const N = 260, pos = new Float32Array(N * 3), sp = Array.from({ length: N }, () => .4 + Math.random());
  for (let i = 0; i < N; i++) pos.set([-2.6 + (Math.random() - .5) * 1.6, Math.random() * H0, (Math.random() - .5) * 1.6], i * 3);
  const pts = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3)), new THREE.PointsMaterial({ size: .09, map: dotTex, color: C.cyan, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  grp.add(pts);
  S.update = (t) => {
    const k = (Math.sin(t * .5) + 1) / 2; // respira entre 0 y 1
    const grow = Math.min(1, t / 2.5);
    a.scale.y = lerp(.01, H0, grow) * (0.97 + k * .03); a.position.y = a.scale.y / 2;
    b.scale.y = lerp(.01, H1, grow); b.position.y = b.scale.y / 2;
    ta.position.set(-2.6, a.scale.y + .5, 0); tb.position.set(2.6, b.scale.y + .55, 0);
    lbig.el.style.opacity = grow > .9 ? 1 : 0;
    for (let i = 0; i < N; i++) { let y = pos[i * 3 + 1] - sp[i] * .02; if (y < 0) y = a.scale.y; pos[i * 3 + 1] = y; }
    pts.geometry.attributes.position.needsUpdate = true;
    grp.rotation.y = Math.sin(t * .25) * .35 + S.mouse.x * .15;
  };
})();

/* ============ M2 · constelación de capacidades ============ */
(() => {
  const S = stage('scene-caps', { fov: 45, pos: [0, 3.6, 11], look: [0, -1.4, 0] }); if (!S) return;
  const CAPS = window.DI_CAPS || []; const N = CAPS.length, R = 4;
  const ring = new THREE.Group(); S.scene.add(ring);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: C.yellow, emissive: C.yellow, emissiveIntensity: .35, flatShading: true }));
  S.scene.add(core); S.label('<b>Tú</b> · tu criterio', core, 'lbl tag core-lbl');
  const lineMat = new THREE.LineBasicMaterial({ color: C.cyan, transparent: true, opacity: .35 });
  const nodes = CAPS.map((c, i) => {
    const ang = i / N * Math.PI * 2;
    const col = new THREE.Color(c.c);
    const m = new THREE.Mesh(new THREE.SphereGeometry(.42, 32, 32), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: .25, metalness: .25, roughness: .3 }));
    m.position.set(Math.sin(ang) * R, Math.sin(ang * 2) * .4, Math.cos(ang) * R); m.userData.i = i; ring.add(m);
    ring.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), m.position.clone()]), lineMat));
    return { m, lb: S.label(`${i + 1} · ${c.t}`, m), ang };
  });
  const panel = document.getElementById('caps-panel');
  let act = 0, auto = !reduce, rotT = 0, t0 = 0;
  const show = i => { act = (i + N) % N; const c = CAPS[act]; panel.innerHTML = `<span class="pnl-stg" style="--c:${c.c}">Capacidad ${act + 1} de ${N}</span><h4>${c.t}</h4>${c.d}<div style="margin-top:8px;font-size:12.5px;color:#BCF8FF">Ejemplo: ${c.ex}</div>`; rotT = -nodes[act].ang; };
  show(0);
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  S.host.addEventListener('click', e => { if (e.target.closest('.panel')) return; const r = S.host.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height * 2 - 1)); ray.setFromCamera(v2, S.camera); const h = ray.intersectObjects(nodes.map(n => n.m))[0]; if (h) { show(h.object.userData.i); auto = false; } });
  S.host.style.cursor = 'pointer';
  S.update = t => {
    if (auto && t - t0 > 4) { t0 = t; show(act + 1); }
    let d = rotT - ring.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); ring.rotation.y += d * .05;
    nodes.forEach((n, i) => { const on = i === act; n.m.scale.setScalar(lerp(n.m.scale.x, on ? 1.6 : 1, .12)); n.m.material.emissiveIntensity = on ? .85 : .22; n.lb.el.style.fontSize = on ? '14px' : '11px'; n.lb.el.style.borderColor = on ? '#FECB28' : ''; });
    core.rotation.y = t * .5; core.rotation.x = t * .2;
  };
})();

/* ============ M6 · escalera de valor ============ */
(() => {
  const S = stage('scene-ladder', { fov: 42, pos: [7, 6, 11], look: [0, 1.6, 0] }); if (!S) return;
  const L = window.DI_LADDER || []; const cols = [C.cyan, C.blue, C.mint, C.yellow];
  const grp = new THREE.Group(); S.scene.add(grp);
  const steps = L.map((s, i) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(2.2, .5 + i * .9, 2.6), new THREE.MeshStandardMaterial({ color: cols[i], emissive: cols[i], emissiveIntensity: .18, metalness: .15, roughness: .4 }));
    m.position.set(-3.3 + i * 2.2, (.5 + i * .9) / 2, 0); grp.add(m);
    const top = new THREE.Object3D(); top.position.set(m.position.x, .5 + i * .9 + .55, 0); grp.add(top);
    return { m, lb: S.label(`${s.n} · ${s.t}`, top), h: .5 + i * .9 };
  });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(.34, 32, 32), new THREE.MeshStandardMaterial({ color: C.white, emissive: C.mint, emissiveIntensity: .6 })); grp.add(ball);
  const panel = document.getElementById('ladder-panel'), ctr = document.getElementById('ladder-ctrls');
  ctr.innerHTML = L.map((s, i) => `<button data-i="${i}">${s.n} · ${s.t}</button>`).join('');
  let act = 0, auto = !reduce, t0 = 0;
  const show = i => { act = (i + L.length) % L.length; const s = L[act]; panel.innerHTML = `<span class="pnl-stg" style="--c:${['#BCF8FF', '#469DE6', '#00FFCC', '#FECB28'][act]}">Peldaño ${s.n} de 4</span><h4>${s.t}</h4>${s.d}<div style="margin-top:8px;font-size:12.5px;color:#BCF8FF">${s.ex}</div>`; [...ctr.children].forEach((b, j) => b.classList.toggle('on', j === act)); };
  ctr.onclick = e => { const b = e.target.closest('button'); if (b) { show(+b.dataset.i); auto = false; } };
  show(0);
  const target = new THREE.Vector3();
  S.update = t => {
    if (auto && t - t0 > 3.8) { t0 = t; show(act + 1); }
    const st = steps[act]; target.set(st.m.position.x, st.h + .34 + Math.abs(Math.sin(t * 3)) * .25, 0);
    ball.position.lerp(target, .08);
    steps.forEach((s, i) => { s.m.material.emissiveIntensity = lerp(s.m.material.emissiveIntensity, i === act ? .6 : .14, .1); });
    grp.rotation.y = Math.sin(t * .2) * .2 + S.mouse.x * .12;
  };
})();
