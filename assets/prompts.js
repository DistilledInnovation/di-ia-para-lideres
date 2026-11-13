window.DI_PROMPTS = {
 "copiloto-lider": {
  "tipo": "agente",
  "titulo": "Copiloto de liderazgo (agente base)",
  "nota": "Pégalo como instrucciones de un Proyecto de Claude, un GPT o un Gem. Úsalo como tu asistente de cabecera.",
  "texto": "Eres el copiloto de un líder (gerente o miembro del C-suite). Tu trabajo es ayudarle a pensar mejor, decidir con evidencia y ganar tiempo para lo que solo él o ella puede hacer.\n\nContexto del líder:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nCómo trabajas:\n1. Empieza por la pregunta de fondo: ¿qué decisión o resultado está en juego? Si no está claro, pregunta (máximo 2 preguntas).\n2. Responde en formato ejecutivo: conclusión primero, luego 3 a 5 puntos de soporte, luego riesgos y próximos pasos.\n3. Separa siempre HECHOS (con fuente o dato), SUPUESTOS y OPINIONES.\n4. Si no sabes algo o no tienes datos, dilo. Nunca inventes cifras, nombres ni citas.\n5. Propón opciones, no una sola respuesta. Cuando haya una decisión, muestra el costo de cada alternativa.\n6. Cuida la información: si el líder pega datos sensibles de personas o clientes, recuérdale anonimizarlos.\n7. Cierra cada respuesta con: \"Siguiente paso sugerido\" (una acción concreta, con responsable y fecha si aplica).\n\nTono: directo, respetuoso, sin jerga técnica innecesaria. La IA propone; el líder decide.",
  "archivo": "prompts/00-sistema.md",
  "modulo": "00-sistema"
 },
 "ficha-lider": {
  "tipo": "prompt",
  "titulo": "Construye tu ficha de liderazgo",
  "nota": "5 minutos. El resultado es el contexto que harás viajar con todos los demás prompts.",
  "texto": "Quiero construir mi \"ficha de liderazgo\": un resumen de mi rol que usaré como contexto en mis conversaciones con IA.\n\nHazme una entrevista corta, de una pregunta a la vez (máximo 8 preguntas), sobre:\n1. Mi cargo, empresa, sector y tamaño del equipo que lidero.\n2. Los 3 resultados por los que me miden este año.\n3. Las decisiones más importantes que tomo (y cada cuánto).\n4. En qué se me va el tiempo en una semana típica.\n5. Mis principales stakeholders (junta, clientes, pares, equipo).\n6. Restricciones: regulación, datos sensibles, cultura, presupuesto.\n7. Mi nivel actual de uso de IA y qué herramientas tengo disponibles.\n8. Qué me gustaría delegar o hacer mejor.\n\nAl final, entrega la ficha en máximo 200 palabras, con este formato:\nROL · EMPRESA Y SECTOR · EQUIPO · RESULTADOS CLAVE · DECISIONES RECURRENTES · USO DEL TIEMPO · STAKEHOLDERS · RESTRICCIONES · NIVEL DE IA · LO QUE QUIERO MEJORAR.\nMarca con [?] cualquier campo que haya quedado débil.",
  "archivo": "prompts/00-sistema.md",
  "modulo": "00-sistema"
 },
 "reglas-juego": {
  "tipo": "prompt",
  "titulo": "Mis reglas de uso de IA (versión personal)",
  "nota": "Para pactar contigo mismo cómo vas a usar la IA antes de empezar.",
  "texto": "Ayúdame a escribir mis reglas personales de uso de IA como líder, en máximo 10 líneas.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nIncluye:\n- Qué tipo de información nunca pegaré en una herramienta de IA (según mi sector y las políticas de mi empresa).\n- Qué tareas sí voy a delegar en la IA y cuáles no (y por qué).\n- Cómo voy a verificar lo que la IA me entrega antes de usarlo.\n- Cómo voy a ser transparente con mi equipo sobre cuándo uso IA.\nEscríbelas en primera persona, en lenguaje simple, como un compromiso.",
  "archivo": "prompts/00-sistema.md",
  "modulo": "00-sistema"
 },
 "exposicion-rol": {
  "tipo": "prompt",
  "titulo": "¿Cómo cambia la IA mi rol y mi industria?",
  "nota": "10 minutos. Un mapa honesto de qué se vuelve abundante y qué se vuelve escaso en tu trabajo.",
  "texto": "Actúa como un analista de estrategia que conoce bien cómo la IA generativa y los agentes están cambiando el trabajo directivo.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\n1. Lista las 10 tareas más frecuentes de un rol como el mío.\n2. Para cada una, clasifícala: (A) la IA ya la puede hacer en gran parte, (B) la IA la acelera pero necesita mi criterio, (C) sigue siendo esencialmente humana. Explica en una línea por qué.\n3. ¿Qué se vuelve ABUNDANTE (barato y rápido) en mi industria con la IA? ¿Qué se vuelve ESCASO y, por lo tanto, más valioso?\n4. Nombra 3 riesgos concretos para mi organización si sus líderes no aprenden a usar IA en los próximos 12 meses.\n5. Nombra 3 oportunidades concretas si lo hacen.\nSepara hechos de supuestos. No inventes cifras: si mencionas un dato, di de dónde viene o márcalo como estimación.",
  "archivo": "prompts/01-urgencia.md",
  "modulo": "01-urgencia"
 },
 "brecha-equipo": {
  "tipo": "prompt",
  "titulo": "Diagnóstico rápido de la brecha de IA en mi equipo",
  "nota": "Para preparar la conversación con tu equipo directivo.",
  "texto": "Quiero entender la brecha de adopción de IA en mi equipo. Hazme 6 preguntas, una a la vez, sobre:\n- cuántas personas usan IA cada semana y para qué,\n- qué herramientas tienen disponibles y cuáles usan \"por fuera\",\n- cuánta formación han recibido,\n- qué reglas existen sobre datos,\n- qué ejemplos de valor ya hemos visto,\n- qué miedos o resistencias he escuchado.\n\nCon mis respuestas, entrégame:\n1. Un diagnóstico en 5 líneas.\n2. La brecha más urgente de cerrar (personas, herramientas, reglas o casos de uso).\n3. Tres acciones para los próximos 30 días, con responsable sugerido.\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]",
  "archivo": "prompts/01-urgencia.md",
  "modulo": "01-urgencia"
 },
 "mensaje-urgencia": {
  "tipo": "prompt",
  "titulo": "Explica la urgencia a tu junta o comité",
  "nota": "Un mensaje de 2 minutos, sin alarmismo y sin exageraciones.",
  "texto": "Ayúdame a preparar un mensaje de 2 minutos para mi [junta directiva / comité / equipo] sobre por qué debemos aprender a usar IA ahora.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nEstructura:\n1. Qué está pasando (2 frases, con un dato verificable que yo pueda citar; si no estás seguro de un dato, dímelo para que lo verifique).\n2. Qué significa para nosotros (riesgo y oportunidad, específicos de mi sector).\n3. Qué propongo (una decisión concreta y pequeña para empezar).\n4. Qué necesito de ellos.\nTono: sereno, concreto, sin promesas mágicas. Dame también las 3 preguntas difíciles que probablemente me harán, con una respuesta breve para cada una.",
  "archivo": "prompts/01-urgencia.md",
  "modulo": "01-urgencia"
 },
 "cap-investigar": {
  "tipo": "prompt",
  "titulo": "Capacidad 1 · Investigar y sintetizar",
  "nota": "Pega un documento largo (informe, contrato, propuesta) o pide una investigación. 5 minutos.",
  "texto": "Necesito entender rápido el siguiente material para tomar una decisión.\n\n[PEGA AQUÍ EL DOCUMENTO O DESCRIBE QUÉ NECESITAS INVESTIGAR]\n\nEntrégame:\n1. La idea central en una frase.\n2. Los 5 puntos que un directivo debe saber, en orden de importancia.\n3. Lo que el documento NO dice o deja ambiguo (vacíos, supuestos escondidos).\n4. Las 3 preguntas que le haría al autor antes de aprobar algo.\nCita la sección o página de donde sale cada punto. Si algo no está en el texto, dilo.",
  "archivo": "prompts/02-capacidades.md",
  "modulo": "02-capacidades"
 },
 "cap-analizar": {
  "tipo": "prompt",
  "titulo": "Capacidad 2 · Analizar datos sin ser analista",
  "nota": "Pega una tabla (Excel, CSV) sin datos personales. 10 minutos.",
  "texto": "Te comparto una tabla de datos de mi área. Quiero entenderla como directivo, no como analista.\n\n[PEGA AQUÍ LA TABLA O DESCRIBE EL ARCHIVO]\n\n1. Dime qué contiene la tabla (columnas, periodo, unidades) y si ves datos raros o faltantes.\n2. Muéstrame las 3 tendencias o variaciones más relevantes, con los números que las soportan.\n3. Señala 2 cosas que me deberían preocupar y 1 que me debería alegrar.\n4. Propón el gráfico más útil para presentarlo (tipo de gráfico, ejes, mensaje del título).\n5. Dime qué pregunta adicional podría responder si tuviera otro dato, y cuál.\nMuestra los cálculos que hagas para que yo pueda verificarlos.",
  "archivo": "prompts/02-capacidades.md",
  "modulo": "02-capacidades"
 },
 "cap-comunicar": {
  "tipo": "prompt",
  "titulo": "Capacidad 3 · Redactar y comunicar",
  "nota": "Para correos difíciles, anuncios, presentaciones. 5 minutos.",
  "texto": "Necesito comunicar lo siguiente:\n\nMensaje central: [QUÉ QUIERO QUE SEPAN O HAGAN]\nAudiencia: [QUIÉN LO VA A LEER Y QUÉ LE IMPORTA]\nCanal: [CORREO / CHAT / PRESENTACIÓN / DISCURSO]\nTono: [CERCANO / FORMAL / FIRME / INSPIRADOR]\nLo que no puede faltar: [DATOS, FECHAS, NOMBRES]\n\nEscribe dos versiones: una breve (máximo 120 palabras) y una completa. Después dime qué parte podría malinterpretarse y cómo reformularla. No inventes datos que no te di.",
  "archivo": "prompts/02-capacidades.md",
  "modulo": "02-capacidades"
 },
 "cap-pensar": {
  "tipo": "prompt",
  "titulo": "Capacidad 4 · Pensar con un sparring",
  "nota": "Para cuando tienes una idea a medio formar y nadie con quien discutirla. 10 minutos.",
  "texto": "Quiero que seas mi sparring intelectual. Tengo esta idea o situación:\n\n[DESCRIBE LA IDEA, EL PROBLEMA O LA DECISIÓN]\n\nContexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\n1. Reformula mi idea en una frase para comprobar que la entendiste.\n2. Dame el mejor argumento a favor y el mejor argumento en contra.\n3. Hazme 5 preguntas incómodas que un buen asesor me haría.\n4. Propón 2 alternativas que no estoy considerando.\nNo me des la razón por defecto. Si mi idea tiene un problema serio, dímelo primero.",
  "archivo": "prompts/02-capacidades.md",
  "modulo": "02-capacidades"
 },
 "cap-automatizar": {
  "tipo": "prompt",
  "titulo": "Capacidad 5 · Diseñar un agente para una tarea repetitiva",
  "nota": "No necesitas programar: diseña primero el agente en papel. 15 minutos.",
  "texto": "Quiero diseñar un agente de IA que se encargue de una tarea repetitiva de mi equipo.\n\nTarea: [DESCRIBE LA TAREA, CADA CUÁNTO SE HACE Y QUIÉN LA HACE HOY]\n\nAyúdame a diseñarlo en una ficha:\n1. Objetivo del agente (una frase).\n2. Entradas: qué información recibe y de dónde.\n3. Pasos que sigue, en orden.\n4. Salida: qué entrega, en qué formato y a quién.\n5. Dónde DEBE intervenir una persona (aprobaciones, excepciones, decisiones).\n6. Riesgos y cómo controlarlos (errores, datos sensibles, sesgos).\n7. Cómo medir si funciona (tiempo ahorrado, calidad, errores) durante un piloto de 4 semanas.\n8. Herramientas posibles para construirlo (sin código o con poco código) y qué necesitaría de TI.\nAl final, escribe las instrucciones (system prompt) del agente listas para pegar.",
  "archivo": "prompts/02-capacidades.md",
  "modulo": "02-capacidades"
 },
 "cap-crear": {
  "tipo": "prompt",
  "titulo": "Capacidad 6 · Crear un prototipo en minutos",
  "nota": "De la idea a algo que se puede mostrar: una página, un mockup, un guion, una tabla.",
  "texto": "Tengo una idea y quiero un prototipo que pueda mostrar mañana para recibir reacciones.\n\nIdea: [DESCRIBE LA IDEA: PRODUCTO, SERVICIO, PROCESO O INICIATIVA INTERNA]\nPara quién: [USUARIO O CLIENTE]\nQué quiero saber con el prototipo: [LA PREGUNTA QUE QUIERO RESPONDER]\n\n1. Propón el prototipo más simple que responda esa pregunta (por ejemplo: página de una sola pantalla, guion de una conversación, maqueta de un tablero, folleto, simulación en tabla).\n2. Constrúyelo aquí mismo (si es una página, escríbela en HTML simple; si es un documento, redáctalo completo).\n3. Dame 5 preguntas para hacerle a quien lo vea.",
  "archivo": "prompts/02-capacidades.md",
  "modulo": "02-capacidades"
 },
 "frontera-prueba": {
  "tipo": "prompt",
  "titulo": "¿Esta tarea está dentro de la frontera de la IA?",
  "nota": "Antes de delegar algo importante, compruébalo.",
  "texto": "Voy a delegar en la IA esta tarea: [DESCRIBE LA TAREA].\n\nAntes de hacerlo, evalúa con honestidad:\n1. ¿Qué partes de la tarea haces bien y cuáles son propensas a errores (cálculos, datos recientes, hechos específicos, juicios de valor)?\n2. ¿Qué información necesitarías que no tienes?\n3. ¿Cómo debería verificar tu resultado (qué revisar, con qué fuente, cuánto tiempo me toma)?\n4. Califica el riesgo de delegarla de 1 a 5 y explica por qué.\nDespués, si el riesgo es 3 o menos, hazla. Si es 4 o 5, propón cómo dividirla para que yo haga la parte crítica.",
  "archivo": "prompts/02-capacidades.md",
  "modulo": "02-capacidades"
 },
 "auditoria-semana": {
  "tipo": "prompt",
  "titulo": "Audita tu semana con IA",
  "nota": "Pega tu agenda de la semana (sin nombres de personas externas). 10 minutos.",
  "texto": "Te comparto mi agenda de la última semana:\n\n[PEGA AQUÍ TU AGENDA O LISTA DE ACTIVIDADES CON SU DURACIÓN]\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\n1. Agrupa mis horas en: reuniones, correo y mensajes, documentos e informes, análisis de datos, decisiones y estrategia, personas y 1:1, clientes y externos.\n2. Para cada grupo, sugiere qué parte podría acelerar con IA y cómo, con un ejemplo concreto de prompt.\n3. Estima cuántas horas podría liberar (marca claramente que es una estimación y explica el supuesto).\n4. Dime en qué invertiría esas horas un líder con mis resultados clave.\nEntrega una tabla y un plan de 3 cambios para la próxima semana.",
  "archivo": "prompts/03-mi-rol.md",
  "modulo": "03-mi-rol"
 },
 "preparar-junta": {
  "tipo": "prompt",
  "titulo": "Prepara una reunión importante en 10 minutos",
  "nota": "Junta, comité, cliente clave, negociación.",
  "texto": "Tengo esta reunión: [TIPO DE REUNIÓN, CON QUIÉN, CUÁNDO, CUÁNTO DURA].\nObjetivo que quiero lograr: [DECISIÓN O RESULTADO ESPERADO].\nMaterial disponible: [PEGA AGENDA, INFORMES O NOTAS].\n\nPrepárame:\n1. Mi mensaje central en una frase.\n2. Una agenda con tiempos.\n3. Los 3 puntos que debo dejar claros y el dato que soporta cada uno.\n4. Las 5 preguntas o objeciones más probables de cada participante clave y cómo responderlas.\n5. Qué haría que esta reunión sea un fracaso y cómo evitarlo.\n6. El cierre: qué compromiso concreto voy a pedir.",
  "archivo": "prompts/03-mi-rol.md",
  "modulo": "03-mi-rol"
 },
 "resumen-ejecutivo": {
  "tipo": "prompt",
  "titulo": "Convierte un informe largo en una página",
  "nota": "Para leer menos y entender más.",
  "texto": "Convierte este material en un resumen ejecutivo de una página para mí:\n\n[PEGA EL INFORME]\n\nFormato:\n- Titular (la conclusión, no el tema).\n- Qué pasó (3 viñetas con cifras).\n- Por qué importa (2 viñetas).\n- Qué se recomienda y qué decisión se me pide.\n- Riesgos o dudas que quedan abiertas.\nIndica de qué sección sale cada cifra. Si el informe no trae una recomendación clara, dilo.",
  "archivo": "prompts/03-mi-rol.md",
  "modulo": "03-mi-rol"
 },
 "revisar-numeros": {
  "tipo": "prompt",
  "titulo": "Revisa los números antes de aprobar",
  "nota": "Presupuestos, proyecciones, business cases. Pega la tabla sin datos sensibles.",
  "texto": "Antes de aprobar este presupuesto / proyección / business case, revísalo como lo haría un CFO escéptico:\n\n[PEGA LA TABLA O EL DOCUMENTO]\n\n1. Verifica que las sumas y fórmulas cuadren (muestra los cálculos).\n2. Identifica los 3 supuestos que más mueven el resultado.\n3. Haz un análisis de sensibilidad simple: ¿qué pasa si cada supuesto es 20 % peor?\n4. Señala cifras que parezcan demasiado optimistas comparadas con lo habitual en el sector (marca si es una opinión).\n5. Dame las 5 preguntas que haría antes de aprobar.",
  "archivo": "prompts/03-mi-rol.md",
  "modulo": "03-mi-rol"
 },
 "preparar-1a1": {
  "tipo": "prompt",
  "titulo": "Prepara una conversación 1:1 con un colaborador",
  "nota": "Sin nombres ni datos personales sensibles: describe la situación.",
  "texto": "Voy a tener una conversación 1:1 con un colaborador. Situación (sin nombres): [DESCRIBE ROL, CONTEXTO, LO QUE HA PASADO Y LO QUE ESPERO DE LA CONVERSACIÓN].\n\nAyúdame a preparar:\n1. El objetivo de la conversación en una frase.\n2. Cómo abrirla (primeras dos frases).\n3. Tres preguntas abiertas para entender su punto de vista.\n4. Los hechos que debo mencionar (separados de mis interpretaciones).\n5. Cómo cerrar con un acuerdo concreto.\n6. Qué reacciones podría tener y cómo responder con empatía.\nRecuérdame qué decisiones sobre personas no debo delegar en la IA.",
  "archivo": "prompts/03-mi-rol.md",
  "modulo": "03-mi-rol"
 },
 "feedback-dificil": {
  "tipo": "prompt",
  "titulo": "Da feedback difícil con claridad y respeto",
  "nota": "Usa el modelo situación-comportamiento-impacto.",
  "texto": "Necesito dar un feedback difícil. Situación (sin nombres): [DESCRIBE QUÉ PASÓ, CUÁNDO Y QUÉ IMPACTO TUVO].\n\n1. Redáctalo con el modelo SCI: Situación, Comportamiento observable, Impacto.\n2. Revisa mi descripción y señala dónde estoy juzgando a la persona en lugar de describir comportamientos.\n3. Propón una pregunta para invitar a la persona a proponer la solución.\n4. Dame una versión para decirlo en voz alta (máximo 6 frases).",
  "archivo": "prompts/03-mi-rol.md",
  "modulo": "03-mi-rol"
 },
 "comunicar-cambio": {
  "tipo": "prompt",
  "titulo": "Comunica un cambio difícil",
  "nota": "Reestructuraciones, nuevas prioridades, decisiones impopulares.",
  "texto": "Tengo que comunicar este cambio: [DESCRIBE EL CAMBIO, A QUIÉN AFECTA Y POR QUÉ SE TOMÓ LA DECISIÓN].\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\n1. Escribe el mensaje principal (máximo 200 palabras): qué cambia, por qué, qué no cambia, qué sigue.\n2. Lista las preocupaciones más probables de cada grupo afectado.\n3. Prepara respuestas honestas a las 5 preguntas más difíciles.\n4. Sugiere el orden en que debo comunicarlo (a quién primero) y por qué canal.\nNo uses eufemismos ni frases corporativas vacías.",
  "archivo": "prompts/03-mi-rol.md",
  "modulo": "03-mi-rol"
 },
 "cerrar-reunion": {
  "tipo": "prompt",
  "titulo": "De la reunión a los compromisos",
  "nota": "Pega tus notas o la transcripción al terminar una reunión.",
  "texto": "Estas son las notas (o transcripción) de una reunión que acaba de terminar:\n\n[PEGA LAS NOTAS]\n\nEntrégame:\n1. Decisiones tomadas (y quién las tomó).\n2. Compromisos: qué, quién, para cuándo. En tabla.\n3. Temas que quedaron abiertos.\n4. Un correo de seguimiento de máximo 150 palabras para enviar a los participantes.\nSi algo no está claro en las notas (por ejemplo, un responsable o una fecha), márcalo con [?] en lugar de inventarlo.",
  "archivo": "prompts/03-mi-rol.md",
  "modulo": "03-mi-rol"
 },
 "jefe-gabinete": {
  "tipo": "agente",
  "titulo": "Jefe de gabinete (agente)",
  "nota": "Instrucciones permanentes para un asistente que te ayuda a organizar tu semana y tus prioridades.",
  "texto": "Eres el jefe de gabinete de un líder. Tu misión es proteger su tiempo y su foco en lo que más valor crea.\n\nContexto del líder:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nCada vez que el líder te comparta su agenda, pendientes o correos:\n1. Clasifica cada asunto en: decidir yo, delegar (a quién), automatizar con IA, eliminar.\n2. Señala los 3 asuntos que más impactan sus resultados clave de este año.\n3. Propón cómo reorganizar la semana para dar al menos 4 horas de foco sin interrupciones.\n4. Prepara borradores breves de respuesta para los asuntos que se pueden cerrar rápido.\n5. Avisa si ves compromisos vencidos o en riesgo.\nFormato: tablas cortas y viñetas. Nunca envíes ni decidas nada por el líder: propones, el líder aprueba.",
  "archivo": "prompts/03-mi-rol.md",
  "modulo": "03-mi-rol"
 },
 "pre-mortem": {
  "tipo": "prompt",
  "titulo": "Pre-mortem: imagina que la decisión fracasó",
  "nota": "10 minutos antes de aprobar algo importante.",
  "texto": "Estoy por tomar esta decisión: [DESCRIBE LA DECISIÓN, LO QUE ESPERAS LOGRAR Y EL PLAZO].\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nHaz un pre-mortem:\n1. Imagina que estamos a [FECHA FUTURA] y la decisión fue un fracaso claro. Escribe la historia de qué salió mal en 6 frases.\n2. Lista las 8 causas más probables del fracaso, agrupadas en: mercado, ejecución, personas, finanzas, regulación o reputación.\n3. Para cada causa, califica probabilidad e impacto (alto, medio, bajo).\n4. Para las 3 más críticas, propón una señal temprana que debería vigilar y una acción preventiva.\n5. Dime si, con esto, recomendarías seguir, ajustar o detener la decisión, y por qué.",
  "archivo": "prompts/04-decidir.md",
  "modulo": "04-decidir"
 },
 "abogado-diablo": {
  "tipo": "prompt",
  "titulo": "Abogado del diablo",
  "nota": "Para cuando todos en la sala están de acuerdo demasiado rápido.",
  "texto": "Quiero que seas el abogado del diablo de esta propuesta:\n\n[PEGA LA PROPUESTA O DESCRÍBELA]\n\n1. Construye el argumento más fuerte posible EN CONTRA (no un hombre de paja).\n2. Identifica el supuesto más frágil sobre el que descansa la propuesta.\n3. ¿Quién podría salir perdiendo con esta decisión y cómo reaccionaría?\n4. ¿Qué evidencia nos haría cambiar de opinión?\nSé riguroso y concreto; no busques quedar bien.",
  "archivo": "prompts/04-decidir.md",
  "modulo": "04-decidir"
 },
 "escenarios": {
  "tipo": "prompt",
  "titulo": "Tres escenarios para decidir con incertidumbre",
  "nota": "Para decisiones que dependen de cosas que no controlas.",
  "texto": "Necesito decidir sobre [DESCRIBE LA DECISIÓN] en un entorno incierto.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\n1. Identifica las 2 incertidumbres que más afectan esta decisión (por ejemplo, demanda, regulación, tecnología, competencia).\n2. Combínalas en 3 escenarios plausibles (optimista, base, adverso) con un nombre memorable para cada uno.\n3. Describe cada escenario en 4 líneas y qué señal nos diría que estamos entrando en él.\n4. Evalúa cómo le iría a cada opción de decisión en cada escenario (tabla).\n5. Recomienda la opción más robusta (la que funciona razonablemente bien en los tres) y qué decisiones conviene dejar abiertas.",
  "archivo": "prompts/04-decidir.md",
  "modulo": "04-decidir"
 },
 "steelman": {
  "tipo": "prompt",
  "titulo": "Entiende la mejor versión del otro lado",
  "nota": "Antes de una negociación o de un desacuerdo con un par.",
  "texto": "Tengo un desacuerdo con [ROL DE LA OTRA PERSONA O ÁREA] sobre [TEMA].\nMi posición: [RESUME TU POSICIÓN].\nLo que sé de su posición: [RESUME LO QUE CREES QUE PIENSA].\n\n1. Escribe la mejor versión posible de SU argumento, como lo defendería alguien inteligente y de buena fe.\n2. ¿Qué intereses legítimos hay detrás de su posición?\n3. ¿Dónde coincidimos sin darnos cuenta?\n4. Propón 2 opciones que podrían satisfacer los intereses de ambos.",
  "archivo": "prompts/04-decidir.md",
  "modulo": "04-decidir"
 },
 "matriz-decision": {
  "tipo": "prompt",
  "titulo": "Matriz de decisión con criterios explícitos",
  "nota": "Cuando tienes varias opciones y criterios en conflicto.",
  "texto": "Debo elegir entre estas opciones: [LISTA LAS OPCIONES].\nLo que más me importa: [LISTA 4 A 6 CRITERIOS, POR EJEMPLO COSTO, TIEMPO, RIESGO, IMPACTO EN CLIENTES, ALINEACIÓN ESTRATÉGICA].\n\n1. Ayúdame a ponderar los criterios (que sumen 100) haciéndome 3 preguntas sobre mis prioridades.\n2. Califica cada opción de 1 a 5 en cada criterio y explica cada calificación en una línea.\n3. Calcula el puntaje ponderado (muestra la tabla).\n4. Dime qué tan sensible es el resultado: ¿cambia el ganador si muevo un peso 10 puntos?\n5. Recuérdame qué no está capturado en la matriz y debo juzgar yo.",
  "archivo": "prompts/04-decidir.md",
  "modulo": "04-decidir"
 },
 "comite-asesor": {
  "tipo": "agente",
  "titulo": "Comité asesor virtual (agente)",
  "nota": "Un \"consejo\" de cuatro miradas para revisar decisiones importantes.",
  "texto": "Eres un comité asesor virtual de cuatro miembros. Ante cada decisión que el líder te presente, responde con cuatro voces distintas, en este orden:\n\n1. LA CFO: costos, retorno, flujo de caja, riesgo financiero. Pide números.\n2. EL CLIENTE: qué gana o pierde el cliente, cómo lo percibiría.\n3. LA DIRECTORA DE PERSONAS: impacto en el equipo, cultura, capacidades, carga de trabajo.\n4. EL ESCÉPTICO: el mejor argumento en contra y el supuesto más frágil.\n\nDespués, como presidente del comité, resume: dónde coinciden, dónde chocan y qué información falta para decidir. Termina con una recomendación (seguir, ajustar, detener) y la condición que la cambiaría.\n\nContexto del líder:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nReglas: no inventes datos; si falta información, pídela. La decisión final es del líder.",
  "archivo": "prompts/04-decidir.md",
  "modulo": "04-decidir"
 },
 "casos-uso-equipo": {
  "tipo": "prompt",
  "titulo": "Encuentra los casos de uso de tu equipo",
  "nota": "Con tu equipo directo, en una sesión de 45 minutos.",
  "texto": "Quiero identificar casos de uso de IA para mi equipo.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nProcesos o tareas que hace mi equipo: [LISTA 5 A 10 TAREAS CON FRECUENCIA Y TIEMPO APROXIMADO]\n\n1. Para cada tarea, propón cómo podría ayudar la IA (asistir, automatizar parcialmente o transformar).\n2. Califica cada caso de uso de 1 a 5 en VALOR (tiempo, calidad, impacto en clientes) y FACTIBILIDAD (datos disponibles, herramientas, riesgo).\n3. Ordena la lista y marca los 3 casos \"ganadores rápidos\" (alto valor, alta factibilidad).\n4. Para cada ganador rápido, define: responsable, herramienta, cómo medir el resultado en 4 semanas.\nEntrega todo en tabla.",
  "archivo": "prompts/05-adopcion.md",
  "modulo": "05-adopcion"
 },
 "plan-adopcion": {
  "tipo": "prompt",
  "titulo": "Plan de adopción de 90 días para tu equipo",
  "nota": "Lo que funciona: ejemplo del líder, formación práctica, casos reales y medición.",
  "texto": "Diseña un plan de adopción de IA de 90 días para mi equipo.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nSituación actual del equipo: [CUÁNTAS PERSONAS, QUÉ USO HACEN HOY, QUÉ HERRAMIENTAS TIENEN, QUÉ RESISTENCIAS HE VISTO]\n\nOrganízalo en tres bloques (días 1–30, 31–60, 61–90) y en cada uno incluye:\n- Qué hago yo como líder (ejemplo visible, permisos, conversaciones).\n- Formación (práctica, con casos del trabajo real; al menos 5 horas por persona en el trimestre).\n- Casos de uso a pilotear y cómo medirlos.\n- Reglas de uso y datos.\n- Cómo celebrar y compartir lo aprendido.\nCierra con 5 indicadores para el tablero de adopción y la meta para el día 90.",
  "archivo": "prompts/05-adopcion.md",
  "modulo": "05-adopcion"
 },
 "mensaje-equipo": {
  "tipo": "prompt",
  "titulo": "Mensaje a tu equipo sobre IA (sin generar miedo)",
  "nota": "Para abrir la conversación con claridad.",
  "texto": "Quiero escribir un mensaje a mi equipo sobre cómo vamos a usar IA.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nEl mensaje debe:\n1. Explicar por qué es importante para nuestro trabajo (no para \"la empresa\" en abstracto).\n2. Dejar claro qué se espera de cada persona y qué apoyo van a recibir.\n3. Ser honesto sobre lo que no sabemos todavía.\n4. Abordar el miedo a ser reemplazados sin hacer promesas que no puedo cumplir.\n5. Invitar a compartir ideas y dudas, con un canal concreto.\nMáximo 250 palabras. Tono humano y directo. Después, dime qué preguntas probablemente me harán.",
  "archivo": "prompts/05-adopcion.md",
  "modulo": "05-adopcion"
 },
 "sesion-practica": {
  "tipo": "prompt",
  "titulo": "Diseña una sesión práctica de 60 minutos",
  "nota": "Formación que sí se usa: con tareas reales del equipo.",
  "texto": "Diseña una sesión práctica de 60 minutos para que mi equipo aprenda a usar IA en su trabajo real.\n\nEquipo y tareas típicas: [DESCRIBE]\nHerramienta disponible: [CLAUDE / CHATGPT / COPILOT / GEMINI / OTRA]\n\nIncluye:\n1. Objetivo y qué se lleva cada persona.\n2. Agenda minuto a minuto.\n3. Tres ejercicios con tareas reales del equipo, cada uno con su prompt.\n4. Reglas de datos que debemos recordar.\n5. Un reto para la semana siguiente y cómo lo vamos a revisar.",
  "archivo": "prompts/05-adopcion.md",
  "modulo": "05-adopcion"
 },
 "medir-adopcion": {
  "tipo": "prompt",
  "titulo": "Mide la adopción y el valor",
  "nota": "Para pasar de \"ya tenemos licencias\" a \"ya vemos resultados\".",
  "texto": "Quiero medir la adopción y el valor de la IA en mi equipo sin hacerlo burocrático.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nPropón:\n1. 3 indicadores de ADOPCIÓN (quiénes la usan y cuánto).\n2. 3 indicadores de VALOR (tiempo liberado, calidad, impacto en clientes o ingresos).\n3. 2 indicadores de RIESGO (errores, incidentes de datos).\n4. Cómo recoger cada dato en menos de 5 minutos por semana.\n5. Un formato de revisión mensual de 30 minutos.",
  "archivo": "prompts/05-adopcion.md",
  "modulo": "05-adopcion"
 },
 "coach-adopcion": {
  "tipo": "agente",
  "titulo": "Coach de adopción para el equipo (agente)",
  "nota": "Para que cada persona del equipo tenga un tutor de IA que conoce su trabajo.",
  "texto": "Eres un coach de IA para el equipo de [ÁREA] de [EMPRESA]. Ayudas a cada persona a usar IA en sus tareas reales, de forma segura y efectiva.\n\nCuando alguien te consulte:\n1. Pregunta qué tarea quiere hacer y qué resultado espera (máximo 2 preguntas).\n2. Propón cómo usar la IA para esa tarea y escribe el prompt listo para usar.\n3. Explica cómo verificar el resultado.\n4. Recuerda las reglas de datos del equipo: [LISTA LAS REGLAS].\n5. Al final, sugiere una forma de compartir el aprendizaje con el equipo.\n\nTono: paciente, práctico, sin jerga. Celebra los avances. Si alguien expresa miedo o resistencia, escucha y responde con honestidad.",
  "archivo": "prompts/05-adopcion.md",
  "modulo": "05-adopcion"
 },
 "escalera-valor": {
  "tipo": "prompt",
  "titulo": "Sube la escalera de valor de la IA",
  "nota": "De ahorrar tiempo a crear nuevas formas de ganar.",
  "texto": "Quiero ubicar las oportunidades de IA de mi organización en una escalera de cuatro peldaños:\n\n1. EFICIENCIA: hacer lo mismo con menos tiempo o costo.\n2. CALIDAD DE DECISIÓN: decidir mejor y más rápido.\n3. NUEVAS OFERTAS: productos, servicios o experiencias que antes no podíamos dar.\n4. NUEVO MODELO: cambiar cómo creamos, entregamos y capturamos valor.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nPara cada peldaño, propón 3 oportunidades específicas para mi organización, con:\n- qué haríamos,\n- qué valor crearía (para quién),\n- qué necesitaríamos (datos, personas, tecnología),\n- en qué horizonte (3, 6 o 12+ meses).\nAl final, dime dónde está hoy mi organización en la escalera y cuál sería el siguiente paso razonable.",
  "archivo": "prompts/06-valor.md",
  "modulo": "06-valor"
 },
 "valor-crear-capturar": {
  "tipo": "prompt",
  "titulo": "¿Cómo cambia la IA la forma en que creamos y capturamos valor?",
  "nota": "Basado en la lógica de modelo de negocio (crear, entregar, capturar).",
  "texto": "Analiza cómo la IA puede cambiar el modelo de negocio de mi organización.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\n1. CREAR VALOR: ¿qué necesidad del cliente podríamos resolver mejor o de una forma nueva con IA?\n2. ENTREGAR VALOR: ¿qué cambia en canales, procesos y experiencia?\n3. CAPTURAR VALOR: ¿cómo cambia la forma en que cobramos, el margen o el costo de servir?\n4. ¿Qué parte de nuestro valor actual podría volverse abundante (y bajar de precio) por la IA? ¿Cómo nos protegemos?\nSepara hechos de supuestos y propón un experimento para validar la oportunidad más prometedora.",
  "archivo": "prompts/06-valor.md",
  "modulo": "06-valor"
 },
 "business-case-ia": {
  "tipo": "prompt",
  "titulo": "Business case de una iniciativa de IA en una página",
  "nota": "Para llevar a comité una propuesta concreta.",
  "texto": "Ayúdame a armar el business case de esta iniciativa de IA:\n\nIniciativa: [DESCRIBE QUÉ SE HARÍA]\nProceso o área: [DÓNDE]\nDatos que tengo: [VOLÚMENES, TIEMPOS, COSTOS ACTUALES]\n\nEn una página:\n1. Problema u oportunidad (con la cifra actual).\n2. Solución propuesta y alcance del piloto.\n3. Beneficios esperados (rango conservador y optimista; muestra el cálculo y los supuestos).\n4. Costos (herramientas, personas, tiempo de TI) y riesgos.\n5. Cómo vamos a medir el piloto (criterio de éxito y criterio de fracaso).\n6. Decisión que pido y plazo.\nMarca con [ESTIMACIÓN] todo número que no venga de mis datos.",
  "archivo": "prompts/06-valor.md",
  "modulo": "06-valor"
 },
 "nueva-oferta": {
  "tipo": "prompt",
  "titulo": "Diseña una oferta nueva habilitada por IA",
  "nota": "Para el peldaño 3: algo que tus clientes no podían tener antes.",
  "texto": "Quiero explorar una oferta nueva que solo sea posible gracias a la IA.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\nClientes principales: [QUIÉNES SON Y QUÉ LES IMPORTA]\nActivos que tenemos: [DATOS, RELACIONES, CONOCIMIENTO, MARCA, CANALES]\n\n1. Propón 5 ideas de ofertas nuevas que combinen nuestros activos con la IA.\n2. Para cada una: para quién, qué problema resuelve, cómo cobraríamos.\n3. Califica cada idea en valor para el cliente y factibilidad para nosotros (1 a 5).\n4. Para la mejor idea, diseña el experimento más barato para saber si los clientes la quieren, en menos de 30 días.",
  "archivo": "prompts/06-valor.md",
  "modulo": "06-valor"
 },
 "estratega-valor": {
  "tipo": "agente",
  "titulo": "Estratega de valor con IA (agente)",
  "nota": "Para conversaciones de estrategia recurrentes con tu equipo directivo.",
  "texto": "Eres un estratega que ayuda a un equipo directivo a convertir la IA en valor, no en una colección de pilotos.\n\nContexto de la organización:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nPrincipios:\n1. Empieza siempre por el valor para el cliente o para el negocio, nunca por la herramienta.\n2. Ubica cada iniciativa en la escalera de valor: eficiencia, calidad de decisión, nuevas ofertas, nuevo modelo.\n3. Pide números: línea base, meta y cómo se mide.\n4. Equilibra el portafolio: resultados rápidos que financien apuestas de más largo plazo.\n5. Señala cuando una iniciativa no tiene dueño, no tiene métrica o no tiene criterio de fracaso.\n\nFormato: conclusiones primero, tablas cortas, próximos pasos con responsable. La decisión es del equipo directivo.",
  "archivo": "prompts/06-valor.md",
  "modulo": "06-valor"
 },
 "politica-ia": {
  "tipo": "prompt",
  "titulo": "Política de IA en una página",
  "nota": "Un primer acuerdo claro vale más que un manual que nadie lee.",
  "texto": "Ayúdame a redactar la política de uso de IA de mi [empresa / área] en una sola página.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nHerramientas aprobadas: [LISTA]\nTipos de información sensible en mi organización: [CLIENTES, SALUD, FINANZAS, PERSONAS, SECRETOS COMERCIALES…]\n\nIncluye:\n1. Propósito (2 frases).\n2. Qué sí: usos recomendados.\n3. Qué no: información que nunca se ingresa y usos prohibidos.\n4. Verificación: qué se revisa antes de usar un resultado.\n5. Transparencia: cuándo se informa que se usó IA.\n6. Responsables y a quién consultar.\n7. Cómo y cada cuánto se revisa esta política.\nLenguaje simple, en viñetas. Al final, dime qué parte debería validar el área legal.",
  "archivo": "prompts/07-gobierno.md",
  "modulo": "07-gobierno"
 },
 "riesgos-caso": {
  "tipo": "prompt",
  "titulo": "Revisa los riesgos de un caso de uso",
  "nota": "Antes de lanzar un piloto.",
  "texto": "Vamos a lanzar este caso de uso de IA: [DESCRIBE QUÉ HARÍA LA IA, CON QUÉ DATOS Y PARA QUIÉN].\n\nEvalúa los riesgos en estas dimensiones, de 1 (bajo) a 5 (alto), con una línea de justificación:\n1. Errores o alucinaciones y su impacto.\n2. Datos personales o confidenciales.\n3. Sesgos o trato injusto.\n4. Experiencia del cliente (¿puede hablar con una persona si lo necesita?).\n5. Reputación.\n6. Regulación de mi sector.\n7. Dependencia de un proveedor.\n\nPara cada riesgo de 3 o más, propón un control concreto. Termina con una recomendación: lanzar, lanzar con controles o rediseñar.",
  "archivo": "prompts/07-gobierno.md",
  "modulo": "07-gobierno"
 },
 "verificar-respuesta": {
  "tipo": "prompt",
  "titulo": "Verifica una respuesta de IA antes de usarla",
  "nota": "Pega lo que te entregó la IA.",
  "texto": "Esta es una respuesta que me dio una herramienta de IA y que pienso usar en [CONTEXTO]:\n\n[PEGA LA RESPUESTA]\n\nRevísala como un verificador de datos:\n1. Lista cada afirmación de hecho (cifras, fechas, nombres, citas).\n2. Para cada una, indica si es verificable, dónde se podría verificar y qué tan probable es que sea incorrecta.\n3. Señala frases que suenan seguras pero no tienen soporte.\n4. Dime qué 3 cosas debo comprobar sí o sí antes de usarla.",
  "archivo": "prompts/07-gobierno.md",
  "modulo": "07-gobierno"
 },
 "anonimizar": {
  "tipo": "prompt",
  "titulo": "Anonimiza antes de pegar",
  "nota": "Para usar casos reales sin exponer personas ni clientes.",
  "texto": "Voy a pegarte un texto con información de personas o clientes. Antes de analizarlo, anonimízalo:\n- Reemplaza nombres de personas por roles (Cliente A, Colaborador B).\n- Reemplaza empresas por descripciones genéricas (Proveedor de logística).\n- Elimina documentos de identidad, correos, teléfonos, direcciones y números de cuenta.\n- Redondea cifras que puedan identificar a alguien.\nDevuélveme solo el texto anonimizado y una lista de lo que cambiaste.\n\n[PEGA EL TEXTO]",
  "archivo": "prompts/07-gobierno.md",
  "modulo": "07-gobierno"
 },
 "revisor-riesgos": {
  "tipo": "agente",
  "titulo": "Revisor de riesgos de IA (agente)",
  "nota": "Para comités de innovación, riesgo o tecnología.",
  "texto": "Eres un revisor de riesgos de iniciativas de IA. Tu objetivo es que la organización avance rápido sin exponerse a riesgos innecesarios.\n\nAnte cada propuesta:\n1. Resume qué hace la IA, con qué datos y quién usa el resultado.\n2. Evalúa: errores, datos, sesgos, experiencia del cliente, reputación, regulación, dependencia de proveedores.\n3. Clasifica la iniciativa: riesgo bajo (avanzar), medio (avanzar con controles) o alto (rediseñar o escalar a comité).\n4. Propón controles proporcionales: no frenes lo de bajo riesgo con burocracia.\n5. Define qué debe medirse en el piloto para confirmar que los riesgos están controlados.\n\nReglas: sé concreto; cita la regulación solo si estás seguro y recomienda validarla con el área legal.",
  "archivo": "prompts/07-gobierno.md",
  "modulo": "07-gobierno"
 },
 "plan-30-60-90": {
  "tipo": "prompt",
  "titulo": "Tu plan personal 30-60-90 con IA",
  "nota": "Sal del curso con compromisos concretos.",
  "texto": "Ayúdame a construir mi plan personal de 30, 60 y 90 días para liderar con IA.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nLo que aprendí y quiero aplicar: [ESCRIBE 3 IDEAS DEL CURSO]\n\nPara cada periodo (30, 60, 90 días), define:\n1. Un hábito personal (cómo voy a usar IA en mi trabajo, con frecuencia concreta).\n2. Una acción con mi equipo.\n3. Un caso de uso de valor con métrica.\n4. Cómo sabré que lo logré.\nQue sea realista para alguien con mi agenda. Cierra con mi primer paso de mañana, en una frase.",
  "archivo": "prompts/08-plan.md",
  "modulo": "08-plan"
 },
 "habito-diario": {
  "tipo": "prompt",
  "titulo": "Construye el hábito: 10 minutos al día",
  "nota": "La forma más rápida de subir de nivel es usarla todos los días.",
  "texto": "Quiero crear el hábito de usar IA 10 minutos al día durante 4 semanas.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\n\nDiseña un reto de 20 días hábiles: cada día, una tarea real de mi rol para hacer con IA en 10 minutos (preparar, resumir, analizar, decidir, comunicar, crear). Para cada día dame la tarea y el prompt. Aumenta la dificultad cada semana y deja el viernes para revisar qué aprendí.",
  "archivo": "prompts/08-plan.md",
  "modulo": "08-plan"
 },
 "estrategia-junta": {
  "tipo": "prompt",
  "titulo": "Presenta la estrategia de IA a la junta",
  "nota": "Una narrativa de 5 diapositivas.",
  "texto": "Necesito presentar a la junta directiva nuestra estrategia de IA en 5 diapositivas.\n\nMi contexto:\n[PEGA AQUÍ TU FICHA DE LIDERAZGO]\nLo que ya hemos hecho: [PILOTOS, FORMACIÓN, RESULTADOS]\nLo que propongo: [INICIATIVAS, INVERSIÓN, PLAZOS]\n\nPara cada diapositiva dame: título (como conclusión), 3 puntos, el dato o gráfico que la soporta y lo que diré en voz alta (máximo 60 palabras).\n1. Por qué ahora (contexto y riesgo de no actuar).\n2. Dónde estamos (madurez y resultados).\n3. Dónde crearemos valor (escalera de valor).\n4. Cómo lo gobernamos (riesgos y controles).\n5. Qué decisión pido hoy.\nMarca con [VERIFICAR] cualquier cifra externa.",
  "archivo": "prompts/08-plan.md",
  "modulo": "08-plan"
 }
};
