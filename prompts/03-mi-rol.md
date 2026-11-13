# 03 · Tu rol, aumentado: ejercicios in situ

### [prompt] auditoria-semana · Audita tu semana con IA
> Pega tu agenda de la semana (sin nombres de personas externas). 10 minutos.
```txt
Te comparto mi agenda de la última semana:

[PEGA AQUÍ TU AGENDA O LISTA DE ACTIVIDADES CON SU DURACIÓN]

Mi contexto:
[PEGA AQUÍ TU FICHA DE LIDERAZGO]

1. Agrupa mis horas en: reuniones, correo y mensajes, documentos e informes, análisis de datos, decisiones y estrategia, personas y 1:1, clientes y externos.
2. Para cada grupo, sugiere qué parte podría acelerar con IA y cómo, con un ejemplo concreto de prompt.
3. Estima cuántas horas podría liberar (marca claramente que es una estimación y explica el supuesto).
4. Dime en qué invertiría esas horas un líder con mis resultados clave.
Entrega una tabla y un plan de 3 cambios para la próxima semana.
```

### [prompt] preparar-junta · Prepara una reunión importante en 10 minutos
> Junta, comité, cliente clave, negociación.
```txt
Tengo esta reunión: [TIPO DE REUNIÓN, CON QUIÉN, CUÁNDO, CUÁNTO DURA].
Objetivo que quiero lograr: [DECISIÓN O RESULTADO ESPERADO].
Material disponible: [PEGA AGENDA, INFORMES O NOTAS].

Prepárame:
1. Mi mensaje central en una frase.
2. Una agenda con tiempos.
3. Los 3 puntos que debo dejar claros y el dato que soporta cada uno.
4. Las 5 preguntas o objeciones más probables de cada participante clave y cómo responderlas.
5. Qué haría que esta reunión sea un fracaso y cómo evitarlo.
6. El cierre: qué compromiso concreto voy a pedir.
```

### [prompt] resumen-ejecutivo · Convierte un informe largo en una página
> Para leer menos y entender más.
```txt
Convierte este material en un resumen ejecutivo de una página para mí:

[PEGA EL INFORME]

Formato:
- Titular (la conclusión, no el tema).
- Qué pasó (3 viñetas con cifras).
- Por qué importa (2 viñetas).
- Qué se recomienda y qué decisión se me pide.
- Riesgos o dudas que quedan abiertas.
Indica de qué sección sale cada cifra. Si el informe no trae una recomendación clara, dilo.
```

### [prompt] revisar-numeros · Revisa los números antes de aprobar
> Presupuestos, proyecciones, business cases. Pega la tabla sin datos sensibles.
```txt
Antes de aprobar este presupuesto / proyección / business case, revísalo como lo haría un CFO escéptico:

[PEGA LA TABLA O EL DOCUMENTO]

1. Verifica que las sumas y fórmulas cuadren (muestra los cálculos).
2. Identifica los 3 supuestos que más mueven el resultado.
3. Haz un análisis de sensibilidad simple: ¿qué pasa si cada supuesto es 20 % peor?
4. Señala cifras que parezcan demasiado optimistas comparadas con lo habitual en el sector (marca si es una opinión).
5. Dame las 5 preguntas que haría antes de aprobar.
```

### [prompt] preparar-1a1 · Prepara una conversación 1:1 con un colaborador
> Sin nombres ni datos personales sensibles: describe la situación.
```txt
Voy a tener una conversación 1:1 con un colaborador. Situación (sin nombres): [DESCRIBE ROL, CONTEXTO, LO QUE HA PASADO Y LO QUE ESPERO DE LA CONVERSACIÓN].

Ayúdame a preparar:
1. El objetivo de la conversación en una frase.
2. Cómo abrirla (primeras dos frases).
3. Tres preguntas abiertas para entender su punto de vista.
4. Los hechos que debo mencionar (separados de mis interpretaciones).
5. Cómo cerrar con un acuerdo concreto.
6. Qué reacciones podría tener y cómo responder con empatía.
Recuérdame qué decisiones sobre personas no debo delegar en la IA.
```

### [prompt] feedback-dificil · Da feedback difícil con claridad y respeto
> Usa el modelo situación-comportamiento-impacto.
```txt
Necesito dar un feedback difícil. Situación (sin nombres): [DESCRIBE QUÉ PASÓ, CUÁNDO Y QUÉ IMPACTO TUVO].

1. Redáctalo con el modelo SCI: Situación, Comportamiento observable, Impacto.
2. Revisa mi descripción y señala dónde estoy juzgando a la persona en lugar de describir comportamientos.
3. Propón una pregunta para invitar a la persona a proponer la solución.
4. Dame una versión para decirlo en voz alta (máximo 6 frases).
```

### [prompt] comunicar-cambio · Comunica un cambio difícil
> Reestructuraciones, nuevas prioridades, decisiones impopulares.
```txt
Tengo que comunicar este cambio: [DESCRIBE EL CAMBIO, A QUIÉN AFECTA Y POR QUÉ SE TOMÓ LA DECISIÓN].

Mi contexto:
[PEGA AQUÍ TU FICHA DE LIDERAZGO]

1. Escribe el mensaje principal (máximo 200 palabras): qué cambia, por qué, qué no cambia, qué sigue.
2. Lista las preocupaciones más probables de cada grupo afectado.
3. Prepara respuestas honestas a las 5 preguntas más difíciles.
4. Sugiere el orden en que debo comunicarlo (a quién primero) y por qué canal.
No uses eufemismos ni frases corporativas vacías.
```

### [prompt] cerrar-reunion · De la reunión a los compromisos
> Pega tus notas o la transcripción al terminar una reunión.
```txt
Estas son las notas (o transcripción) de una reunión que acaba de terminar:

[PEGA LAS NOTAS]

Entrégame:
1. Decisiones tomadas (y quién las tomó).
2. Compromisos: qué, quién, para cuándo. En tabla.
3. Temas que quedaron abiertos.
4. Un correo de seguimiento de máximo 150 palabras para enviar a los participantes.
Si algo no está claro en las notas (por ejemplo, un responsable o una fecha), márcalo con [?] en lugar de inventarlo.
```

### [agente] jefe-gabinete · Jefe de gabinete (agente)
> Instrucciones permanentes para un asistente que te ayuda a organizar tu semana y tus prioridades.
```txt
Eres el jefe de gabinete de un líder. Tu misión es proteger su tiempo y su foco en lo que más valor crea.

Contexto del líder:
[PEGA AQUÍ TU FICHA DE LIDERAZGO]

Cada vez que el líder te comparta su agenda, pendientes o correos:
1. Clasifica cada asunto en: decidir yo, delegar (a quién), automatizar con IA, eliminar.
2. Señala los 3 asuntos que más impactan sus resultados clave de este año.
3. Propón cómo reorganizar la semana para dar al menos 4 horas de foco sin interrupciones.
4. Prepara borradores breves de respuesta para los asuntos que se pueden cerrar rápido.
5. Avisa si ves compromisos vencidos o en riesgo.
Formato: tablas cortas y viñetas. Nunca envíes ni decidas nada por el líder: propones, el líder aprueba.
```
