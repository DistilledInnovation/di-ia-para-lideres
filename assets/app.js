/* Gestión de la innovación con IA · Distilled Innovation — lógica del curso */
(function () {
  const GH = 'https://github.com/DistilledInnovation/di-ia-para-lideres';
  const ghUrl = p => !p ? GH : (p.endsWith('.md') || p.includes('.') ? `${GH}/blob/main/${p}` : `${GH}/tree/main/${p}`);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const P = window.DI_PROMPTS || {};
  const I = (n, c = '') => `<i data-lucide="${n}" class="li${c ? ' ' + c : ''}"></i>`;
  const icons = () => window.lucide && window.lucide.createIcons();
  window.DI_ICONS = icons;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* IA para líderes: claves propias; solo migra las que no compartía con el otro curso */
  const PFX = 'dil.';
  ['plan', 'pol', 'week', 'uc'].forEach(k => { try { if (localStorage.getItem(PFX + k) == null && localStorage.getItem('di.' + k) != null) localStorage.setItem(PFX + k, localStorage.getItem('di.' + k)); } catch {} });
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(PFX + k)) ?? d; } catch { return d; } }, set: (k, v) => localStorage.setItem(PFX + k, JSON.stringify(v)) };

  /* ---------- Datos compartidos con scenes.js ---------- */
  window.DI_CAPS = [
    { k: 'investigar', t: 'Investigar y sintetizar', ic: 'book-open', d: 'Lee por ti informes, contratos y propuestas, y te devuelve lo esencial, los vacíos y las preguntas que deberías hacer.', ex: 'Un informe de 40 páginas en un resumen de una página antes del comité.', p: 'cap-investigar', c: '#00FFCC' },
    { k: 'analizar', t: 'Analizar datos', ic: 'chart-column', d: 'Encuentra tendencias, variaciones y datos raros en tablas que le compartes, y te propone cómo presentarlos.', ex: 'Las ventas del trimestre por región: qué cambió y qué preocupa.', p: 'cap-analizar', c: '#469DE6' },
    { k: 'comunicar', t: 'Redactar y comunicar', ic: 'pen-tool', d: 'Escribe borradores por audiencia y te avisa qué podría malinterpretarse.', ex: 'El anuncio de un cambio difícil, en dos versiones.', p: 'cap-comunicar', c: '#FECB28' },
    { k: 'pensar', t: 'Pensar con un sparring', ic: 'brain-circuit', d: 'Discute tus ideas, te da el mejor argumento en contra y las opciones que no estás viendo.', ex: 'Probar una idea estratégica antes de llevarla a la junta.', p: 'cap-pensar', c: '#BCF8FF' },
    { k: 'automatizar', t: 'Automatizar con agentes', ic: 'bot', d: 'Ejecuta tareas repetitivas de varios pasos con supervisión humana en los puntos críticos.', ex: 'El informe semanal que hoy arma alguien a mano cada lunes.', p: 'cap-automatizar', c: '#00FFCC' },
    { k: 'crear', t: 'Crear prototipos', ic: 'sparkles', d: 'Convierte una idea en algo que se puede mostrar en minutos: una página, un guion, una maqueta.', ex: 'Una propuesta de servicio nuevo para mostrar a 5 clientes esta semana.', p: 'cap-crear', c: '#FECB28' }
  ];
  window.DI_LADDER = [
    { n: 1, t: 'Eficiencia', d: 'Hacer lo mismo con menos tiempo o costo. Es el primer peldaño y financia los siguientes.', ex: 'Bancolombia: asistentes de programación en un equipo de unas 4.000 personas.' },
    { n: 2, t: 'Calidad de decisión', d: 'Decidir mejor y más rápido: más opciones, supuestos explícitos, escenarios.', ex: 'Pre-mortem y comité asesor virtual antes de cada decisión grande.' },
    { n: 3, t: 'Nuevas ofertas', d: 'Productos, servicios o experiencias que antes no eran posibles.', ex: 'Magalu: comprar todo dentro de WhatsApp con su asistente Lu.' },
    { n: 4, t: 'Nuevo modelo', d: 'Cambiar cómo se crea, entrega y captura valor.', ex: 'NotCo empezó a licenciar a otras marcas el algoritmo con el que crea sus productos.' }
  ];

  const SKILLS = {
    'di-lider-copiloto': ['compass', 'Copiloto de liderazgo: entiende qué necesitas y aplica el método adecuado, con respuestas en formato ejecutivo.'],
    'di-lider-briefing': ['file-text', 'Resúmenes ejecutivos de una página, preparación de reuniones, revisión de números y actas con compromisos.'],
    'di-lider-decision': ['scale', 'Pre-mortem, abogado del diablo, escenarios, steelman, matriz ponderada y comité asesor virtual.'],
    'di-lider-personas': ['users', 'Prepara 1:1, feedback difícil con el modelo SCI y la comunicación de cambios.'],
    'di-lider-adopcion': ['rocket', 'Casos de uso priorizados, plan de adopción de 90 días, sesiones prácticas y tablero de adopción.'],
    'di-lider-valor': ['trending-up', 'Escalera de valor, crear-entregar-capturar valor, business case en una página y ofertas nuevas.'],
    'di-lider-gobierno': ['shield-check', 'Política de IA en una página, revisión de riesgos, verificación de respuestas y anonimización.']
  };

  /* ---------- Toast ---------- */
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2200); };
  const copy = async txt => { try { await navigator.clipboard.writeText(txt); } catch { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); } };

  /* ---------- Ficha de contexto ---------- */
  const FICHA_TPL = `FICHA DE LIDERAZGO
Rol:
Empresa y sector: [nombre o descripción anonimizada]
Equipo que lidero:
Resultados clave de este año (3):
Decisiones recurrentes (y frecuencia):
En qué se me va el tiempo:
Stakeholders principales:
Restricciones (datos, regulación, cultura):
Nivel actual de uso de IA y herramientas disponibles:
Lo que quiero delegar o hacer mejor:`;
  const ficha = () => store.get('ficha', '');
  const withFicha = txt => {
    const f = ficha().trim();
    if (!f) return txt;
    return txt.replace(/\[PEGA AQUÍ TU FICHA DE LIDERAZGO\]/g, f);
  };
  const sb = $('.sidebar'), mb = $('#menu-btn');
  const closeMenu = () => { sb.classList.remove('open'); document.body.classList.remove('menu-open'); mb.setAttribute('aria-expanded', 'false'); };
  mb.onclick = () => { const o = !sb.classList.contains('open'); sb.classList.toggle('open', o); document.body.classList.toggle('menu-open', o); mb.setAttribute('aria-expanded', String(o)); };
  $('#scrim').onclick = closeMenu;
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  const drawer = $('#drawer');
  $$('.ficha-open').forEach(b => b.onclick = () => { $('#ficha-txt').value = ficha(); drawer.classList.add('open'); closeMenu(); });
  $('#drawer-x').onclick = () => drawer.classList.remove('open');
  $('#ficha-save').onclick = () => { store.set('ficha', $('#ficha-txt').value); toast('Ficha guardada en este navegador'); updateFab(); };
  $('#ficha-tpl').onclick = () => { if (!$('#ficha-txt').value.trim()) $('#ficha-txt').value = FICHA_TPL; };
  $('#ficha-del').onclick = () => { store.set('ficha', ''); $('#ficha-txt').value = ''; toast('Ficha borrada'); updateFab(); };
  const updateFab = () => { const on = !!ficha().trim(); $('#ficha-side').classList.toggle('on', on); $('.tb-ficha').classList.toggle('on', on); $('#ficha-side span').textContent = on ? 'Ficha de liderazgo activa' : 'Mi ficha de liderazgo'; };
  updateFab();

  /* ---------- Prompt cards ---------- */
  function promptCard(id, openFirst) {
    const p = P[id]; if (!p) return '';
    const kind = p.tipo === 'agente' ? `${I('bot')} Agente` : `${I('message-square')} Prompt`;
    const needsFicha = /FICHA DE LIDERAZGO\]/.test(p.texto);
    return `<details class="prompt ${p.tipo}" data-id="${id}" ${openFirst ? 'open' : ''}>
      <summary><span class="chev">${I('chevron-right')}</span><span class="t">${esc(p.titulo)}</span><span class="k">${kind}</span></summary>
      <div class="body">${p.nota ? `<div class="note">${esc(p.nota)}${needsFicha ? ' · <b>Inserta tu ficha automáticamente.</b>' : ''}</div>` : ''}
      <pre>${esc(p.texto)}</pre>
      <div class="acts"><button class="btn blue sm" data-copy="${id}">Copiar ${p.tipo === 'agente' ? 'system prompt' : 'prompt'}</button>
      <a class="btn line sm" href="https://claude.ai/new" target="_blank" rel="noopener">Abrir Claude ↗</a>
      <a class="btn line sm" href="${ghUrl(p.archivo)}" target="_blank" rel="noopener">Ver en GitHub</a><span class="ok">¡Copiado!</span></div></div>
    </details>`;
  }
  $$('.prompts').forEach(el => { el.innerHTML = el.dataset.ids.split(',').map(s => promptCard(s.trim())).join(''); });
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    await copy(withFicha(P[b.dataset.copy].texto));
    const ok = b.parentElement.querySelector('.ok'); ok.classList.add('show'); setTimeout(() => ok.classList.remove('show'), 1600);
    toast(ficha().trim() && /FICHA DE LIDERAZGO\]/.test(P[b.dataset.copy].texto) ? 'Copiado con tu ficha de liderazgo' : 'Copiado al portapapeles');
  });

  /* ---------- Skills ---------- */
  const skillCard = n => { const [ic, d] = SKILLS[n]; return `<div class="skill"><div class="ic">${I(ic)}</div><div><div class="pill m" style="margin-bottom:6px">${I('puzzle')} Skill de Claude</div><h4>${n}</h4><p>${d}</p>
    <div class="acts"><a class="btn yellow sm" href="${ghUrl('skills/' + n + '/SKILL.md')}" target="_blank" rel="noopener">Ver SKILL.md en GitHub</a><a class="btn ghost sm" href="${GH}/tree/main/skills/${n}" target="_blank" rel="noopener">Carpeta</a></div></div></div>`; };
  $$('.skill-slot').forEach(el => el.innerHTML = skillCard(el.dataset.skill));
  $('#skills-all').innerHTML = `<div class="grid g2">${Object.keys(SKILLS).map(skillCard).join('')}</div>`;
  $$('[data-gh]').forEach(a => { a.href = ghUrl(a.dataset.gh); a.target = '_blank'; a.rel = 'noopener'; });

  /* ---------- Toolkit ---------- */
  const MODS = { '00-sistema': 'Sistema', '01-urgencia': 'Urgencia', '02-capacidades': 'Capacidades', '03-mi-rol': 'Mi rol', '04-decidir': 'Decidir', '05-adopcion': 'Equipo', '06-valor': 'Valor', '07-gobierno': 'Gobierno', '08-plan': 'Plan' };
  let filt = 'all';
  $('#kit-filters').innerHTML = `<button class="on" data-f="all">Todos</button><button data-f="agente">Solo agentes</button>` + Object.entries(MODS).map(([k, v]) => `<button data-f="${k}">${v}</button>`).join('');
  const renderKit = () => {
    const q = $('#kit-search').value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
    const ids = Object.keys(P).filter(id => {
      const p = P[id]; const hay = (p.titulo + ' ' + p.texto + ' ' + id).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
      return (!q || hay.includes(q)) && (filt === 'all' || p.modulo === filt || p.tipo === filt);
    });
    $('#kit-list').innerHTML = ids.length ? ids.map(id => promptCard(id)).join('') : '<p class="muted">Sin resultados.</p>';
  };
  $('#kit-search').oninput = renderKit;
  $('#kit-filters').onclick = e => { const b = e.target.closest('button'); if (!b) return; filt = b.dataset.f; $$('#kit-filters button').forEach(x => x.classList.toggle('on', x === b)); renderKit(); };
  renderKit();
  $('#nprompts').textContent = Object.keys(P).length;
  const FILES = [
    ['file-spreadsheet', 'Tablero de adopción (Excel)', 'herramientas/tablero-adopcion-ia.xlsx', 'Casos de uso, adopción del equipo y tablero', true],
    ['printer', 'Canvas imprimibles (PDF)', 'plantillas/canvas-imprimibles.html', 'Auditoría de la semana, capacidades, pre-mortem, casos de uso, política y plan', true],
    ['clipboard-list', 'Ficha de liderazgo', 'plantillas/01-ficha-de-liderazgo.md'], ['calendar-clock', 'Auditoría de mi semana', 'plantillas/02-auditoria-de-mi-semana.md'],
    ['layout-grid', 'Mapa de capacidades', 'plantillas/03-mapa-de-capacidades.md'], ['skull', 'Pre-mortem', 'plantillas/04-pre-mortem.md'],
    ['list-checks', 'Casos de uso del equipo', 'plantillas/05-casos-de-uso-del-equipo.md'], ['circle-dollar-sign', 'Business case de IA', 'plantillas/06-business-case-ia.md'],
    ['shield-check', 'Política de IA en una página', 'plantillas/07-politica-ia-una-pagina.md'], ['map', 'Plan 30 · 60 · 90', 'plantillas/08-plan-30-60-90.md']
  ];
  $('#kit-files').innerHTML = FILES.map(([ic, t, p, d, local]) => `<a href="${local ? p : ghUrl(p)}" target="_blank" rel="noopener" ${p.endsWith('.xlsx') ? 'download' : ''}><span class="file-ic">${I(ic)}</span><span>${t}<small>${d || 'Plantilla en Markdown · GitHub'}</small></span></a>`).join('');

  /* ---------- Progress & nav ---------- */
  const done = new Set(store.get('done', []));
  const total = $$('.mark').length;
  const paint = () => {
    $('#pfill').style.width = (done.size / total * 100) + '%';
    $('#ptext').textContent = `${done.size} de ${total} módulos completados`;
    $$('#nav a[data-mod]').forEach(a => a.classList.toggle('done', done.has(a.dataset.mod)));
    $$('.mark').forEach(b => { const d = done.has(b.dataset.mod); b.classList.toggle('done', d); b.textContent = d ? 'Módulo completado ✓' : 'Marcar módulo como completado ✓'; });
  };
  $$('.mark').forEach(b => b.onclick = () => { done.has(b.dataset.mod) ? done.delete(b.dataset.mod) : done.add(b.dataset.mod); store.set('done', [...done]); paint(); if (done.has(b.dataset.mod)) toast('¡Bien! Módulo completado'); });
  paint();
  /* ---------- Casos: análisis del método en la práctica ---------- */
  const CASES = window.DI_CASES || [];
  const GROUPS = window.DI_GROUPS || [];
  const grp = k => GROUPS.find(g => g.k === k);
  const caseCard = (c, withId) => `<article class="case ${c.origen}" ${withId ? `id="caso-${c.id}"` : ''} style="--c:${grp(c.etapa).c}">
    <header><span class="case-orig">${c.origen === 'distilled' ? '<img src="assets/brand/monogram-navy.png" alt="">Distilled Innovation' : 'Caso público · con fuentes'}</span>
    <h4>${esc(c.org)} <small>${esc(c.anio)}</small></h4><span class="case-pasos">${esc(c.pasos)}</span></header>
    <div class="case-b"><h5>${c.origen === 'distilled' ? 'Qué hicimos' : 'Qué hicieron'}</h5><p>${esc(c.hicimos)}</p>
    <h5>Evidencia</h5><ul>${c.evidencia.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="case-so"><h5>Qué sustenta del método</h5><p>${esc(c.demuestra)}</p>
    <div class="case-tools">${c.herramientas.map(([t, h]) => `<a href="${h}">${I('arrow-right')}${esc(t)}</a>`).join('')}</div>
    ${c.fuentes ? `<div class="case-src">Fuentes: ${c.fuentes.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</div>` : ''}</div>
  </article>`;
  $('#case-groups').innerHTML = GROUPS.map(g => { const cs = CASES.filter(c => c.etapa === g.k); return cs.length ? `<section class="case-group" style="--c:${g.c}">
    <div class="cg-head"><span class="cg-bar"></span><div><h3>${g.t}</h3><p>${g.q}</p></div></div>
    <div class="grid g2">${cs.map(c => caseCard(c, true)).join('')}</div></section>` : ''; }).join('');
  if ($('#ncasos')) $('#ncasos').textContent = CASES.length;
  $$('.rel-cases').forEach(el => { const cs = el.dataset.cases.split(',').map(id => CASES.find(c => c.id === id)).filter(Boolean); el.innerHTML = `<h3>${I('briefcase', 'h')}${el.dataset.title || 'En la práctica'}</h3><div class="grid g2">${cs.map(c => caseCard(c)).join('')}</div><a class="more" href="#casos">Ver todos los casos →</a>`; });
  if ($('#m8-proof')) $('#m8-proof').innerHTML = `<h3 style="margin-top:10px">Experiencia que respalda el curso</h3><div class="grid g3 proof-grid">${['argos', 'summa', 'madera'].map(id => CASES.find(c => c.id === id)).filter(Boolean).map(c => `<a class="proof-card" href="#caso-${c.id}"><b>${esc(c.org)}</b><span>${esc(c.evidencia[0])}</span><small>${esc(c.pasos)}</small></a>`).join('')}</div>`;

  /* ---------- Navegación por secciones ---------- */
  const pages = $$('main > section, main > header');
  const order = $$('#nav a').map(a => a.getAttribute('href').slice(1)).filter(id => document.getElementById(id));
  const label = id => { const a = $(`#nav a[href="#${id}"]`); return a ? a.lastChild.textContent.trim() : id; };
  const shortLabel = label;
  pages.forEach(pg => {
    const i = order.indexOf(pg.id); if (i < 0) return;
    const prev = order[i - 1], next = order[i + 1];
    const nav = document.createElement('nav'); nav.className = 'pager'; nav.setAttribute('aria-label', 'Navegación entre secciones');
    nav.innerHTML = `${prev ? `<a class="pv" href="#${prev}"><small>← Anterior</small><b>${shortLabel(prev)}</b></a>` : '<span></span>'}<span class="pg-n">${i + 1} / ${order.length}</span>${next ? `<a class="nx" href="#${next}"><small>Siguiente →</small><b>${shortLabel(next)}</b></a>` : '<span></span>'}`;
    if (pg.id === 'inicio') return;
    (pg.querySelector('.wrap') || pg).appendChild(nav);
  });
  let lastPage = 'inicio';
  const route = () => {
    let id = decodeURIComponent(location.hash.slice(1)) || 'inicio';
    const el = document.getElementById(id) || document.getElementById('inicio');
    const pg = el.closest('main > section, main > header') || pages[0];
    showPage(pg.id);
    if (el !== pg) setTimeout(() => el.scrollIntoView({ block: 'start' }), 30);
  };
  const showPage = id => {
    const changed = lastPage !== id || !document.body.classList.contains('paged');
    document.body.classList.add('paged');
    pages.forEach(p => { p.hidden = p.id !== id; });
    lastPage = id;
    $$('#nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    $$(`#${id} .reveal`).forEach(r => r.classList.add('in'));
    document.title = (id === 'inicio' ? '' : label(id) + ' · ') + 'IA para líderes · Distilled Innovation';
    $('#tb-title').textContent = id === 'inicio' ? 'IA para líderes' : label(id);
    if (changed) { scrollTo({ top: 0, behavior: 'instant' }); dispatchEvent(new Event('resize')); }
  };
  addEventListener('hashchange', route);
  $$('#nav a').forEach(a => a.addEventListener('click', closeMenu));
  addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, select, [contenteditable], dialog') || e.metaKey || e.ctrlKey || e.altKey) return;
    const i = order.indexOf(lastPage);
    if (e.key === 'ArrowRight' && order[i + 1]) location.hash = order[i + 1];
    if (e.key === 'ArrowLeft' && order[i - 1]) location.hash = order[i - 1];
  });
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .12 });
  $$('.card, .svc').forEach(el => { el.classList.add('reveal'); rv.observe(el); });
  route();
  icons();
  let iconT; new MutationObserver(() => { clearTimeout(iconT); iconT = setTimeout(() => { if (document.querySelector('i[data-lucide]')) icons(); }, 0); }).observe(document.body, { childList: true, subtree: true });

  /* ---------- Diagnóstico ---------- */
  const DQ = [
    ['Frecuencia', '¿Cada cuánto usas IA en tu trabajo?', ['Casi nunca', 'Algunas veces al mes', 'Cada semana', 'Todos los días']],
    ['Contexto', '¿Le das contexto de tu rol y tu empresa cuando la usas?', ['No', 'A veces', 'Casi siempre', 'Tengo una ficha o un agente']],
    ['Decisiones', '¿Usas IA para preparar o cuestionar decisiones?', ['Nunca', 'Rara vez', 'En decisiones importantes', 'Es parte de mi método']],
    ['Verificación', '¿Verificas cifras, nombres y citas antes de usarlos?', ['No', 'A veces', 'Casi siempre', 'Siempre, con un método']],
    ['Ejemplo', '¿Tu equipo te ve usando IA y compartiendo cómo lo haces?', ['No', 'Rara vez', 'A veces', 'Sí, de forma habitual']],
    ['Equipo', '¿Cuántas personas de tu equipo usan IA cada semana?', ['No lo sé', 'Pocas', 'La mitad', 'Casi todas']],
    ['Reglas', '¿Hay reglas claras sobre datos y herramientas de IA en tu área?', ['No', 'Informales', 'Escritas', 'Escritas y aplicadas']],
    ['Valor', '¿Tienes casos de uso de IA con resultados medidos?', ['Ninguno', 'Ideas', '1 o 2 pilotos', 'Varios en operación']]
  ];
  const ans = store.get('diag', {});
  $('#diag-qs').innerHTML = DQ.map(([k, q, o], i) => `<div class="q-item"><p>${i + 1}. ${q}</p><div class="opts" data-q="${i}">${o.map((t, j) => `<button data-v="${j}" class="${ans[i] === j ? 'sel' : ''}">${t}</button>`).join('')}</div></div>`).join('');
  $('#diag-qs').onclick = e => { const b = e.target.closest('button'); if (!b) return; const q = +b.parentElement.dataset.q; ans[q] = +b.dataset.v; store.set('diag', ans); $$('button', b.parentElement).forEach(x => x.classList.toggle('sel', x === b)); diagResult(); };
  const LV = [
    ['1 · Curioso', 'Has probado la IA pero no forma parte de tu trabajo. El primer paso es crear el hábito con tareas reales de tu rol.', 'Empieza por el módulo 3: un ejercicio de 10 minutos al día durante dos semanas (prompt "Construye el hábito").'],
    ['2 · Usuario', 'La usas para tareas puntuales. El salto está en darle contexto y usarla para pensar, no solo para escribir.', 'Construye tu ficha de liderazgo y practica el módulo 4 con una decisión real de esta semana.'],
    ['3 · Practicante', 'La usas con método. Ahora tu equipo necesita verte, tener permiso y reglas claras.', 'Módulo 5: comparte tus prompts, prioriza 3 casos de uso y escribe la política en una página.'],
    ['4 · Multiplicador', 'Tu equipo la adopta. El reto es convertir la adopción en valor medible.', 'Módulo 6: ubica tus casos en la escalera de valor y arma un business case con criterio de fracaso.'],
    ['5 · Transformador', 'Lideras con IA y la conviertes en valor. Cuida el gobierno y la exploración de nuevos modelos.', 'Módulo 7 y conversación con Distilled sobre agentes, skills y gobierno a la medida.']
  ];
  function diagResult() {
    const n = Object.keys(ans).length; if (n < DQ.length) { $('#diag-res').hidden = true; return; }
    const vals = DQ.map((_, i) => ans[i]); const avg = vals.reduce((a, b) => a + b, 0) / vals.length; // 0..3
    const lvl = Math.min(4, Math.round(avg / 3 * 4));
    $('#diag-res').hidden = false; $('#diag-level').textContent = 'Nivel ' + LV[lvl][0];
    $('#diag-text').textContent = LV[lvl][1]; $('#diag-reco').textContent = LV[lvl][2];
    drawRadar($('#diag-radar'), DQ.map(d => d[0]), vals.map(v => v / 3));
  }
  function drawRadar(c, labels, vals) {
    const x = c.getContext('2d'), W = c.width, H = c.height, cx = W / 2, cy = H / 2, R = W * .34, N = labels.length;
    x.clearRect(0, 0, W, H); x.font = '600 11px Montserrat, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const pt = (i, r) => [cx + Math.cos(-Math.PI / 2 + i * 2 * Math.PI / N) * r, cy + Math.sin(-Math.PI / 2 + i * 2 * Math.PI / N) * r];
    for (let k = 1; k <= 4; k++) { x.beginPath(); for (let i = 0; i <= N; i++) { const [a, b] = pt(i % N, R * k / 4); i ? x.lineTo(a, b) : x.moveTo(a, b); } x.strokeStyle = '#d8e3e7'; x.stroke(); }
    for (let i = 0; i < N; i++) { const [a, b] = pt(i, R); x.beginPath(); x.moveTo(cx, cy); x.lineTo(a, b); x.strokeStyle = '#e6edf0'; x.stroke(); const [la, lb] = pt(i, R + 26); x.fillStyle = '#0F3B49'; x.fillText(labels[i], la, lb); }
    x.beginPath(); vals.forEach((v, i) => { const [a, b] = pt(i, R * Math.max(.04, v)); i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.closePath();
    x.fillStyle = 'rgba(70,157,230,.28)'; x.fill(); x.strokeStyle = '#469DE6'; x.lineWidth = 2.5; x.stroke(); x.lineWidth = 1;
    vals.forEach((v, i) => { const [a, b] = pt(i, R * Math.max(.04, v)); x.beginPath(); x.arc(a, b, 4, 0, 7); x.fillStyle = '#0F3B49'; x.fill(); });
  }
  diagResult();

  /* ---------- Generic matrix ---------- */
  function matrix(cfg) {
    const items = store.get(cfg.key, cfg.seed);
    const draw = () => {
      $$('.dot', $(cfg.m)).forEach(d => d.remove());
      items.forEach((it, i) => {
        const d = document.createElement('div'); d.className = 'dot ' + cfg.cls(it);
        d.style.left = ((it.x - 1) / 4 * 86 + 7) + '%'; d.style.top = (100 - ((it.y - 1) / 4 * 82 + 9)) + '%';
        d.textContent = it.n; d.title = `${it.n} (${it.x}, ${it.y})`; $(cfg.m).appendChild(d);
      });
      if (cfg.list) $(cfg.list).innerHTML = items.map((it, i) => `<li><span><b>${esc(it.n)}</b> · ${cfg.lx} ${it.y} · ${cfg.ly} ${it.x} · ${cfg.q(it)}</span><button data-i="${i}" title="Quitar" aria-label="Quitar">${I('x')}</button></li>`).join('');
      if (cfg.after) cfg.after(items);
      store.set(cfg.key, items);
    };
    [[cfg.ix, cfg.ixv], [cfg.iy, cfg.iyv]].forEach(([a, b]) => $(a).oninput = () => $(b).textContent = $(a).value);
    $(cfg.add).onclick = () => { const n = $(cfg.name).value.trim(); if (!n) { toast('Escribe un nombre'); return; } items.push({ n, x: +$(cfg.ix).value, y: +$(cfg.iy).value }); $(cfg.name).value = ''; draw(); };
    $(cfg.name).onkeydown = e => { if (e.key === 'Enter') $(cfg.add).click(); };
    $(cfg.clear).onclick = () => { items.length = 0; draw(); };
    if (cfg.list) $(cfg.list).onclick = e => { const b = e.target.closest('button'); if (b) { items.splice(+b.dataset.i, 1); draw(); } };
    draw(); return items;
  }
  const ucq = it => it.y >= 3.5 && it.x >= 3.5 ? 'Ganador rápido' : it.y >= 3.5 ? 'Apuesta' : it.x >= 3.5 ? 'Mejora menor' : 'Descartar';
  const ucItems = matrix({ key: 'uc', m: '#uc-m', name: '#uc-name', ix: '#uc-f', ixv: '#uc-fv', iy: '#uc-v', iyv: '#uc-vv', add: '#uc-add', clear: '#uc-clear', list: '#uc-list', lx: 'valor', ly: 'factibilidad', q: ucq, cls: it => ucq(it) === 'Ganador rápido' ? 'win' : '',
    seed: [{ n: 'Ejemplo: resumen semanal de ventas', x: 4.5, y: 4 }, { n: 'Ejemplo: agente de atención a clientes', x: 2, y: 4.5 }] });
  $('#uc-export').onclick = async () => { await copy('Caso de uso | Valor | Factibilidad | Cuadrante\n' + ucItems.map(i => `${i.n} | ${i.y} | ${i.x} | ${ucq(i)}`).join('\n')); toast('Tabla copiada'); };

  /* ---------- Capacidades (tarjetas) ---------- */
  $('#caps-grid').innerHTML = window.DI_CAPS.map((c, i) => `<div class="card cap" style="--c:${c.c}"><div class="ic">${I(c.ic)}</div><span class="cap-n">Capacidad ${i + 1}</span><h4>${c.t}</h4><p>${c.d}</p><small><b>Ejemplo:</b> ${c.ex}</small><button class="btn line sm" data-copy="${c.p}">Copiar el ejercicio</button></div>`).join('');

  /* ---------- Auditoría de mi semana ---------- */
  const WK = [
    ['reuniones', 'Reuniones', 25], ['correo', 'Correo y mensajes', 40], ['docs', 'Documentos e informes', 40], ['datos', 'Análisis de datos', 35],
    ['decisiones', 'Decisiones y estrategia', 15], ['personas', 'Personas y 1:1', 10], ['clientes', 'Clientes y externos', 15]
  ];
  const wk = store.get('week', Object.fromEntries(WK.map(([k, , pct]) => [k, { h: { reuniones: 14, correo: 8, docs: 6, datos: 3, decisiones: 4, personas: 5, clientes: 5 }[k], p: pct }])));
  $('#week-rows').innerHTML = `<div class="wk-head"><span>Actividad</span><span>Horas por semana</span><span>% que la IA podría acelerar</span></div>` + WK.map(([k, t]) => `<div class="wk-row" data-k="${k}"><span class="wk-t">${t}</span>
    <div class="range"><input type="range" min="0" max="30" step="1" data-f="h" value="${wk[k].h}" aria-label="Horas de ${t}"><b data-o="h">${wk[k].h}</b></div>
    <div class="range"><input type="range" min="0" max="80" step="5" data-f="p" value="${wk[k].p}" aria-label="Porcentaje de ${t}"><b data-o="p">${wk[k].p}%</b></div></div>`).join('');
  const drawWeek = () => {
    const c = $('#week-chart'), x = c.getContext('2d'), W = c.width, H = c.height;
    const rows = WK.map(([k, t]) => ({ t, h: wk[k].h, f: wk[k].h * wk[k].p / 100 }));
    const tot = rows.reduce((a, r) => a + r.h, 0), free = rows.reduce((a, r) => a + r.f, 0);
    $('#week-total').textContent = tot; $('#week-free').textContent = free.toFixed(1); $('#week-year').textContent = Math.round(free * 46);
    x.clearRect(0, 0, W, H); const max = Math.max(10, ...rows.map(r => r.h)); const bh = (H - 20) / rows.length;
    x.font = '600 12px Montserrat, sans-serif'; x.textBaseline = 'middle';
    rows.forEach((r, i) => {
      const y = 10 + i * bh, w = (W - 190) * r.h / max, wf = (W - 190) * r.f / max;
      x.fillStyle = '#0F3B49'; x.textAlign = 'right'; x.fillText(r.t, 160, y + bh / 2);
      x.fillStyle = '#d8e3e7'; x.fillRect(170, y + 4, w, bh - 8);
      x.fillStyle = '#00b894'; x.fillRect(170, y + 4, wf, bh - 8);
      x.fillStyle = '#0F3B49'; x.textAlign = 'left'; x.fillText(`${r.h} h`, 176 + w, y + bh / 2);
    });
  };
  $('#week-rows').oninput = e => { const r = e.target.closest('.wk-row'); if (!r) return; const f = e.target.dataset.f; wk[r.dataset.k][f] = +e.target.value; $(`[data-o="${f}"]`, r).textContent = e.target.value + (f === 'p' ? '%' : ''); store.set('week', wk); drawWeek(); };
  drawWeek();
  $('#week-copy').onclick = async () => {
    const tbl = WK.map(([k, t]) => `${t}: ${wk[k].h} h/semana · ${wk[k].p}% acelerable (mi estimación)`).join('\n');
    await copy(withFicha(P['auditoria-semana'].texto.replace('[PEGA AQUÍ TU AGENDA O LISTA DE ACTIVIDADES CON SU DURACIÓN]', tbl))); toast('Auditoría copiada dentro del prompt');
  };

  /* ---------- Ejercicios in situ con temporizador ---------- */
  const DRILLS = [
    ['calendar-check', 'Tengo una reunión importante', 'Prepara mensaje, objeciones y cierre en 10 minutos.', 'preparar-junta'],
    ['file-text', 'Me llegó un informe largo', 'Conviértelo en una página con cifras y vacíos.', 'resumen-ejecutivo'],
    ['calculator', 'Debo aprobar un presupuesto', 'Revísalo como un CFO escéptico.', 'revisar-numeros'],
    ['skull', 'Estoy por tomar una decisión', 'Haz un pre-mortem antes de aprobar.', 'pre-mortem'],
    ['message-circle', 'Tengo un 1:1 difícil', 'Prepara apertura, preguntas y acuerdo.', 'preparar-1a1'],
    ['megaphone', 'Debo comunicar un cambio', 'Mensaje, preocupaciones y respuestas honestas.', 'comunicar-cambio'],
    ['list-todo', 'Acabo de salir de una reunión', 'Decisiones, compromisos y correo de seguimiento.', 'cerrar-reunion'],
    ['chart-column', 'Tengo una tabla de datos', 'Tendencias, alertas y el gráfico para presentarla.', 'cap-analizar']
  ];
  $('#drills').innerHTML = DRILLS.map(([ic, t, d, id]) => `<div class="drill"><div class="ic">${I(ic)}</div><div><h4>${t}</h4><p>${d}</p><div class="acts"><button class="btn primary sm" data-copy="${id}">Copiar prompt</button><button class="btn line sm" data-timer="${id}">${I('timer')} Empezar 10 minutos</button><a class="btn line sm" href="https://claude.ai/new" target="_blank" rel="noopener">Abrir Claude ↗</a></div></div></div>`).join('');
  let tmr = null;
  const stopTimer = () => { clearInterval(tmr); tmr = null; $('#timer').hidden = true; };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-timer]'); if (!b) return;
    clearInterval(tmr); let left = 600; $('#timer').hidden = false; $('#timer').classList.remove('end');
    const paintT = () => { $('#timer-t').textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`; };
    paintT(); tmr = setInterval(() => { left--; paintT(); if (left <= 0) { clearInterval(tmr); $('#timer').classList.add('end'); $('#timer-t').textContent = '¡Tiempo! ¿Qué aprendiste?'; } }, 1000);
    toast('Temporizador de 10 minutos en marcha');
  });
  $('#timer-x').onclick = stopTimer;

  /* ---------- Política de IA ---------- */
  const PD = ['Datos personales de clientes o colaboradores', 'Información financiera no publicada', 'Estrategia, precios o negociaciones en curso', 'Contraseñas, claves o credenciales', 'Información de salud', 'Contratos y documentos legales confidenciales'];
  const PU = ['Resumir y estructurar documentos internos no confidenciales', 'Redactar borradores de comunicaciones', 'Preparar reuniones y presentaciones', 'Analizar datos anonimizados', 'Generar ideas y explorar escenarios', 'Aprender y formarse'];
  const pol = store.get('pol', { data: PD.slice(0, 4), uses: PU.slice(0, 4) });
  const chk = (id, list, key) => { $(id).innerHTML = list.map(t => `<label class="ck"><input type="checkbox" value="${esc(t)}" ${pol[key].includes(t) ? 'checked' : ''}> ${esc(t)}</label>`).join(''); };
  chk('#pol-data', PD, 'data'); chk('#pol-uses', PU, 'uses');
  const polTxt = () => {
    pol.data = $$('#pol-data input:checked').map(i => i.value); pol.uses = $$('#pol-uses input:checked').map(i => i.value); store.set('pol', pol);
    const org = $('#pol-org').value.trim() || '[organización o área]';
    const t = `POLÍTICA DE USO DE IA · ${org}\n\nPropósito: usar la IA para trabajar mejor y más rápido, protegiendo a nuestros clientes, a nuestra gente y a la organización.\n\nHerramientas aprobadas: ${$('#pol-tools').value.trim() || '[lista de herramientas]'}\n\nQué SÍ hacemos:\n${pol.uses.map(u => '• ' + u).join('\n') || '• [usos recomendados]'}\n\nQué NUNCA ingresamos en herramientas de IA:\n${pol.data.map(u => '• ' + u).join('\n') || '• [información sensible]'}\n\nVerificación: revisamos cifras, nombres, citas y conclusiones antes de usar cualquier resultado. La IA propone; una persona decide y responde.\n\nTransparencia: informamos cuando un entregable a clientes o a la junta se apoyó de forma sustancial en IA.\n\nResponsable: ${$('#pol-owner').value.trim() || '[responsable]'} · Revisión de esta política cada ${$('#pol-rev').value}.`;
    $('#pol-out').textContent = t; return t;
  };
  $('#pol').addEventListener('input', polTxt); $('#pol').addEventListener('change', polTxt); polTxt();
  $('#pol-copy').onclick = async () => { await copy(polTxt()); toast('Política copiada'); };

  /* ---------- Plan 30 · 60 · 90 ---------- */
  const PR = [['habito', 'Hábito personal'], ['equipo', 'Acción con mi equipo'], ['valor', 'Caso de uso de valor (y métrica)']];
  const PC = ['30 días', '60 días', '90 días'];
  const plan = store.get('plan', {});
  $('#plan-grid').innerHTML = `<div></div>${PC.map(c => `<div class="pg-h">${c}</div>`).join('')}` + PR.map(([k, t]) => `<div class="pg-r">${t}</div>${PC.map((c, j) => `<textarea data-k="${k}${j}" rows="3" aria-label="${t}, ${c}" placeholder="A ${c}${j === 0 && k === 'habito' ? ' · ej.: 10 minutos de IA cada mañana para preparar el día' : ''}">${esc(plan[k + j] || '')}</textarea>`).join('')}`).join('');
  $('#plan-first').value = plan.first || '';
  $('#plan').addEventListener('input', e => { if (e.target.dataset.k) plan[e.target.dataset.k] = e.target.value; if (e.target.id === 'plan-first') plan.first = e.target.value; store.set('plan', plan); });
  const planTxt = () => `MI PLAN 30 · 60 · 90 PARA LIDERAR CON IA\n\n` + PC.map((c, j) => `${c.toUpperCase()}\n` + PR.map(([k, t]) => `• ${t}: ${plan[k + j] || '—'}`).join('\n')).join('\n\n') + `\n\nMi primer paso mañana: ${plan.first || '—'}`;
  $('#plan-copy').onclick = async () => { await copy(planTxt()); toast('Plan copiado'); };
  $('#plan-print').onclick = () => { const w = open('', '_blank'); w.document.write(`<pre style="font:15px/1.6 Montserrat,sans-serif;white-space:pre-wrap;padding:40px">${esc(planTxt())}</pre>`); w.document.close(); w.print(); };
})();
