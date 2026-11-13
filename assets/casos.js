/* Casos del curso IA para líderes. Pocos y analizados: qué hizo el liderazgo, qué práctica del curso sustenta y con qué evidencia.
   origen "distilled": registro de casos de éxito de Distilled Innovation.
   origen "publico": información pública con fuentes enlazadas; cifras reportadas por las propias empresas o por la prensa.
   etapa: modelar · escalar · valor · riesgo
*/
window.DI_GROUPS = [
  { k: 'modelar', t: 'El líder pone el ejemplo', q: '¿Qué pasa cuando la dirección usa la IA en público y la vuelve expectativa?', c: '#00FFCC', m: 'm5' },
  { k: 'escalar', t: 'Escalar la capacidad', q: '¿Cómo se pasa de licencias a uso real en toda la organización?', c: '#469DE6', m: 'm5' },
  { k: 'valor', t: 'Convertir la IA en valor', q: '¿Dónde se ve el resultado en el negocio?', c: '#FECB28', m: 'm6' },
  { k: 'riesgo', t: 'Lecciones cuando salió mal', q: '¿Qué errores de liderazgo conviene no repetir?', c: '#BCF8FF', m: 'm7' }
];
window.DI_CASES = [
/* ---------- El líder pone el ejemplo ---------- */
{ id:'shopify', origen:'publico', etapa:'modelar', org:'Shopify', anio:'2025',
  pasos:'Módulo 5 · el ejemplo del líder',
  herramientas:[['Plan de adopción de 90 días','#m5'],['Mensaje a tu equipo','#m5']],
  hicimos:'El CEO, Tobi Lütke, envió un memo interno (y lo publicó en X) diciendo que el uso reflexivo de IA es una expectativa básica para todos. Antes de pedir más personas o recursos, cada equipo debe demostrar por qué no puede lograrlo con IA, y el uso de IA entra en las evaluaciones de desempeño.',
  evidencia:['Memo publicado por el propio CEO en abril de 2025','La IA pasó de ser opcional a parte de la evaluación y de las decisiones de headcount'],
  demuestra:'La adopción se acelera cuando el líder la vuelve explícita: qué se espera, cómo se mide y cómo afecta las decisiones de recursos. Es una señal que ningún programa de formación reemplaza.',
  fuentes:[['Digital Commerce 360','https://www.digitalcommerce360.com/2025/04/08/internal-memo-shopify-ceo-declares-ai-non-optional/'],['Windows Central','https://www.windowscentral.com/software-apps/work-productivity/shopify-ceo-lists-ai-skills-as-fundamental-expectation']] },

{ id:'moderna', origen:'publico', etapa:'modelar', org:'Moderna', anio:'2024',
  pasos:'Módulos 2 y 5 · capacidades y adopción',
  herramientas:[['Diseña un agente','#m2'],['Casos de uso del equipo','#m5']],
  hicimos:'El CEO, Stéphane Bancel, pidió a los empleados usar el asistente de IA de forma intensiva y a cada área repensar sus procesos con él. Antes habían construido una herramienta interna, mChat, que adoptó más del 80 % del personal.',
  evidencia:['Según OpenAI, en dos meses había 750 asistentes personalizados (GPTs) creados por los empleados','40 % de los usuarios activos semanales creó al menos uno'],
  demuestra:'Cuando el líder habilita y anima a crear, la gente no solo usa la IA: construye herramientas para su propio trabajo. Ese es el salto de "usuario" a "creador" de capacidad.',
  fuentes:[['OpenAI · caso Moderna','https://openai.com/index/moderna'],['MobiHealthNews','https://mobihealthnews.com/news/openai-expands-partnership-moderna-customizable-gpts']] },

{ id:'argos', origen:'distilled', etapa:'modelar', org:'Argos (con Academia Argos)', anio:'2026',
  pasos:'Módulos 1, 2 y 4 · urgencia, capacidades y decisiones',
  herramientas:[['Diagnóstico del líder','#m1'],['Decidir mejor con IA','#m4']],
  hicimos:'Con Academia Argos, diseñamos y facilitamos una experiencia para futuros líderes que combinó mapeo sistémico, prospectiva, análisis de datos, simulaciones y demostraciones de herramientas de IA aplicadas a decisiones reales del negocio.',
  evidencia:['53 líderes completaron y certificaron el programa','Ruta de aprendizaje con retos transferibles al trabajo y credenciales verificables'],
  demuestra:'La formación de líderes funciona cuando se practica con decisiones del propio negocio, no con ejemplos genéricos. Es el principio de los ejercicios in situ de este curso.' },

/* ---------- Escalar la capacidad ---------- */
{ id:'bbva', origen:'publico', etapa:'escalar', org:'BBVA', anio:'2024–2025',
  pasos:'Módulo 5 · de piloto a escala',
  herramientas:[['Medir adopción y valor','#m5'],['Política de IA','#m7']],
  hicimos:'BBVA empezó con 3.300 licencias de un asistente de IA en 2024, midió el uso y el impacto, y un año después casi cuadruplicó el acuerdo a 11.000 licencias.',
  evidencia:['Según el banco, más del 80 % de los usuarios con licencia lo usa a diario','Más de 3.000 asistentes personalizados creados por los empleados','Quienes automatizan tareas reportan ahorrar en promedio 2,8 horas por semana'],
  demuestra:'Escalar con evidencia: primero un grupo, medir adopción y valor, y después ampliar. La decisión de inversión se apoyó en datos de uso, no en entusiasmo.',
  fuentes:[['BBVA · comunicado','https://www.bbva.com/es/innovacion/bbva-amplia-el-acuerdo-con-openai-a-11-000-licencias-de-chatgpt-para-sus-empleados/'],['CIO','https://www.cio.com/article/3983083/bbva-despliega-11-000-licencias-de-chatgpt-enterprise-para-sus-empleados.html']] },

{ id:'credicorp', origen:'publico', etapa:'escalar', org:'BCP · Credicorp (Perú)', anio:'2024–2025',
  pasos:'Módulos 5 y 7 · escala con gobierno',
  herramientas:[['Revisión de riesgos','#m7'],['Casos de uso del equipo','#m5']],
  hicimos:'El holding empezó con la IA como copiloto de los empleados y avanzó hacia una "fábrica de agentes" supervisada por personas, con lineamientos éticos y de seguridad.',
  evidencia:['Más de 100 casos de uso en producción y unos 400 en desarrollo, según el holding','Más del 90 % de los trabajadores usa herramientas de IA'],
  demuestra:'En un sector regulado, la escala viene de un portafolio de muchos casos pequeños con reglas claras, no de una gran apuesta única.',
  fuentes:[['Ecosistema Startup','https://ecosistemastartup.com/?p=118637']] },

{ id:'summa', origen:'distilled', etapa:'escalar', org:'SUMMA (Grupo Argos)', anio:'2026',
  pasos:'Módulo 5 · formación práctica',
  herramientas:[['Sesión práctica de 60 minutos','#m5'],['Ejercicios in situ','#m3']],
  hicimos:'Diseñamos una formación experiencial de 16 horas en la que los equipos gestionaron proyectos simulados con herramientas comunes (charter, WBS, riesgos, tablero) e IA aplicada a planeación, riesgos y reportes.',
  evidencia:['46 personas certificadas','92,4 % de score promedio y 96 % de retención'],
  demuestra:'La formación que se queda es práctica, con tareas del trabajo real y un método común. Coincide con lo que reporta BCG: más horas de formación práctica se asocian con más uso regular.' },

/* ---------- Convertir la IA en valor ---------- */
{ id:'bancolombia', origen:'publico', etapa:'valor', org:'Bancolombia', anio:'2024',
  pasos:'Módulo 6 · peldaño 1 de la escalera: eficiencia',
  herramientas:[['Escalera de valor','#m6'],['Business case de IA','#m6']],
  hicimos:'El banco adoptó asistentes de IA para programación en su equipo de tecnología de unas 4.000 personas, y Satya Nadella (CEO de Microsoft) lo citó como líder global en esa adopción durante su visita a Colombia.',
  evidencia:['Según medios colombianos, la generación de código aumentó cerca de 30 %','Unos 18.000 cambios automatizados de aplicaciones al año'],
  demuestra:'El primer peldaño (eficiencia) es medible y financia los siguientes. La clave fue elegir un proceso con volumen alto y métricas claras.',
  fuentes:[['Forbes Colombia','https://forbes.co/2024/10/13/ia/los-cinco-proyectos-colombianos-de-ia-que-sorprendieron-al-ceo-de-microsoft'],['Blu Radio','https://www.bluradio.com/tecnologia/colombia-y-la-proxima-generacion-de-inteligencia-artificial-asi-nos-ve-satya-nadella-rg10']] },

{ id:'madera', origen:'distilled', etapa:'valor', org:'Desarrollos en Madera', anio:'2026',
  pasos:'Módulos 2 y 6 · capacidades aplicadas a una pyme',
  herramientas:[['Redactar y comunicar','#m2'],['Escalera de valor','#m6']],
  hicimos:'En el programa Activa tu Negocio con CupÓN, diseñamos e implementamos una estrategia de marketing digital de dos meses e incorporamos IA para ideación, redacción y optimización de contenidos, cuidando la voz de la marca.',
  evidencia:['Campañas y contenidos implementados con métricas por canal','La empresa quedó con un flujo de trabajo asistido por IA y capacidades internas para seguir operándolo'],
  demuestra:'En una pyme, el valor no está en la herramienta sino en un flujo de trabajo nuevo que el equipo puede sostener solo.' },

{ id:'magalu', origen:'publico', etapa:'valor', org:'Magalu (Brasil)', anio:'2025',
  pasos:'Módulo 6 · peldaño 3: nueva oferta',
  herramientas:[['Diseña una oferta nueva','#m6']],
  hicimos:'Lanzaron la compra completa dentro de WhatsApp con su asistente Lu (recomendación, pago y posventa), primero para clientes recurrentes y luego para toda la base.',
  evidencia:['Lanzamiento a finales de octubre de 2025, ampliado a toda la base ese mismo año','Arquitectura multiagente desarrollada con Meta, Google y Bain'],
  demuestra:'Subir al peldaño de "nueva oferta" exige llevar la experiencia adonde ya está el cliente, y escalarla por fases.',
  fuentes:[['Bain & Company','https://www.bain.com/es-cl/client-results/ai/magalu/'],['Mobile Time','https://www.mobiletime.com.br/noticias/21/08/2025/magalu-ai-commerce/']] },

/* ---------- Lecciones ---------- */
{ id:'klarna', origen:'publico', etapa:'riesgo', org:'Klarna', anio:'2024–2025',
  pasos:'Módulo 7 · medir solo costo',
  herramientas:[['Revisión de riesgos','#m7'],['Business case con criterio de fracaso','#m6']],
  hicimos:'En 2024 anunció que su asistente de IA hacía el trabajo equivalente a unos 700 agentes de servicio. En 2025, su CEO reconoció que el costo había pesado demasiado en la evaluación y que la calidad del servicio se había resentido, y la empresa volvió a reforzar la atención humana.',
  evidencia:['Declaraciones del CEO a Bloomberg, recogidas por la prensa internacional','Nuevo modelo híbrido con personas disponibles para los clientes'],
  demuestra:'Un business case que solo mide ahorro es incompleto. El criterio de fracaso debe incluir calidad y confianza del cliente.',
  fuentes:[['Finextra','https://www.finextra.com/newsarticle/45956/klarna-rethinks-ai-customer-service-push-as-as-ceo-acknowledges-value-of-human-touch'],['Entrepreneur','https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/']] },

{ id:'duolingo', origen:'publico', etapa:'riesgo', org:'Duolingo', anio:'2025',
  pasos:'Módulo 5 · comunicar sin generar miedo',
  herramientas:[['Mensaje a tu equipo','#m5'],['Comunica un cambio difícil','#m3']],
  hicimos:'El CEO, Luis von Ahn, anunció en un memo que la empresa sería "AI-first" y dejaría de usar contratistas para tareas que la IA pudiera hacer. Tras el rechazo público, aclaró que la IA no reemplazaría a sus empleados y que seguirían contratando.',
  evidencia:['Aclaración del CEO en LinkedIn en mayo de 2025','Más tarde reconoció que el memo no dio suficiente contexto'],
  demuestra:'El mismo mensaje de urgencia puede motivar o asustar. Explicar el porqué, qué cambia para cada persona y qué no cambia es trabajo del líder, no del área de comunicaciones.',
  fuentes:[['Entrepreneur','https://www.entrepreneur.com/business-news/duolingo-ceo-clarifies-ai-stance-after-backlash-read-memo/492141'],['Fortune','https://fortune.com/2025/08/18/duolingo-ceo-admits-controversial-ai-memo-did-not-give-enough-context-insists-company-never-laid-off-full-time-employees/']] },

{ id:'rappi', origen:'publico', etapa:'riesgo', org:'Rappi (Colombia)', anio:'2025',
  pasos:'Módulo 7 · la salida hacia una persona',
  herramientas:[['Revisión de riesgos','#m7'],['Política de IA','#m7']],
  hicimos:'Automatizó con agentes de IA buena parte de la atención. En Colombia, la Superintendencia de Industria y Comercio (SIC) la sancionó, entre otras razones, por barreras para contactar a un agente humano; Rappi anunció que recurriría.',
  evidencia:['Sanción de más de $4.000 millones, según Portafolio','Según la empresa, en Perú más del 90 % de los casos se resuelven con IA y automatización'],
  demuestra:'La eficiencia de la automatización no exime de los deberes con el cliente. Un control mínimo: siempre una salida clara hacia una persona.',
  fuentes:[['Portafolio','https://www.portafolio.co/negocios/empresas/sic-sanciona-a-rappi-con-mas-de-4-000-millones-por-vulnerar-los-derechos-al-consumidor-y-fallas-reiteradas-491557'],['Ecosistema Startup','https://ecosistemastartup.com/?p=118611']] }
];
