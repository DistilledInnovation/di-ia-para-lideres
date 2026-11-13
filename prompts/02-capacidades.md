# 02 · Qué puede hacer la IA hoy: seis capacidades

### [prompt] cap-investigar · Capacidad 1 · Investigar y sintetizar
> Pega un documento largo (informe, contrato, propuesta) o pide una investigación. 5 minutos.
```txt
Necesito entender rápido el siguiente material para tomar una decisión.

[PEGA AQUÍ EL DOCUMENTO O DESCRIBE QUÉ NECESITAS INVESTIGAR]

Entrégame:
1. La idea central en una frase.
2. Los 5 puntos que un directivo debe saber, en orden de importancia.
3. Lo que el documento NO dice o deja ambiguo (vacíos, supuestos escondidos).
4. Las 3 preguntas que le haría al autor antes de aprobar algo.
Cita la sección o página de donde sale cada punto. Si algo no está en el texto, dilo.
```

### [prompt] cap-analizar · Capacidad 2 · Analizar datos sin ser analista
> Pega una tabla (Excel, CSV) sin datos personales. 10 minutos.
```txt
Te comparto una tabla de datos de mi área. Quiero entenderla como directivo, no como analista.

[PEGA AQUÍ LA TABLA O DESCRIBE EL ARCHIVO]

1. Dime qué contiene la tabla (columnas, periodo, unidades) y si ves datos raros o faltantes.
2. Muéstrame las 3 tendencias o variaciones más relevantes, con los números que las soportan.
3. Señala 2 cosas que me deberían preocupar y 1 que me debería alegrar.
4. Propón el gráfico más útil para presentarlo (tipo de gráfico, ejes, mensaje del título).
5. Dime qué pregunta adicional podría responder si tuviera otro dato, y cuál.
Muestra los cálculos que hagas para que yo pueda verificarlos.
```

### [prompt] cap-comunicar · Capacidad 3 · Redactar y comunicar
> Para correos difíciles, anuncios, presentaciones. 5 minutos.
```txt
Necesito comunicar lo siguiente:

Mensaje central: [QUÉ QUIERO QUE SEPAN O HAGAN]
Audiencia: [QUIÉN LO VA A LEER Y QUÉ LE IMPORTA]
Canal: [CORREO / CHAT / PRESENTACIÓN / DISCURSO]
Tono: [CERCANO / FORMAL / FIRME / INSPIRADOR]
Lo que no puede faltar: [DATOS, FECHAS, NOMBRES]

Escribe dos versiones: una breve (máximo 120 palabras) y una completa. Después dime qué parte podría malinterpretarse y cómo reformularla. No inventes datos que no te di.
```

### [prompt] cap-pensar · Capacidad 4 · Pensar con un sparring
> Para cuando tienes una idea a medio formar y nadie con quien discutirla. 10 minutos.
```txt
Quiero que seas mi sparring intelectual. Tengo esta idea o situación:

[DESCRIBE LA IDEA, EL PROBLEMA O LA DECISIÓN]

Contexto:
[PEGA AQUÍ TU FICHA DE LIDERAZGO]

1. Reformula mi idea en una frase para comprobar que la entendiste.
2. Dame el mejor argumento a favor y el mejor argumento en contra.
3. Hazme 5 preguntas incómodas que un buen asesor me haría.
4. Propón 2 alternativas que no estoy considerando.
No me des la razón por defecto. Si mi idea tiene un problema serio, dímelo primero.
```

### [prompt] cap-automatizar · Capacidad 5 · Diseñar un agente para una tarea repetitiva
> No necesitas programar: diseña primero el agente en papel. 15 minutos.
```txt
Quiero diseñar un agente de IA que se encargue de una tarea repetitiva de mi equipo.

Tarea: [DESCRIBE LA TAREA, CADA CUÁNTO SE HACE Y QUIÉN LA HACE HOY]

Ayúdame a diseñarlo en una ficha:
1. Objetivo del agente (una frase).
2. Entradas: qué información recibe y de dónde.
3. Pasos que sigue, en orden.
4. Salida: qué entrega, en qué formato y a quién.
5. Dónde DEBE intervenir una persona (aprobaciones, excepciones, decisiones).
6. Riesgos y cómo controlarlos (errores, datos sensibles, sesgos).
7. Cómo medir si funciona (tiempo ahorrado, calidad, errores) durante un piloto de 4 semanas.
8. Herramientas posibles para construirlo (sin código o con poco código) y qué necesitaría de TI.
Al final, escribe las instrucciones (system prompt) del agente listas para pegar.
```

### [prompt] cap-crear · Capacidad 6 · Crear un prototipo en minutos
> De la idea a algo que se puede mostrar: una página, un mockup, un guion, una tabla.
```txt
Tengo una idea y quiero un prototipo que pueda mostrar mañana para recibir reacciones.

Idea: [DESCRIBE LA IDEA: PRODUCTO, SERVICIO, PROCESO O INICIATIVA INTERNA]
Para quién: [USUARIO O CLIENTE]
Qué quiero saber con el prototipo: [LA PREGUNTA QUE QUIERO RESPONDER]

1. Propón el prototipo más simple que responda esa pregunta (por ejemplo: página de una sola pantalla, guion de una conversación, maqueta de un tablero, folleto, simulación en tabla).
2. Constrúyelo aquí mismo (si es una página, escríbela en HTML simple; si es un documento, redáctalo completo).
3. Dame 5 preguntas para hacerle a quien lo vea.
```

### [prompt] frontera-prueba · ¿Esta tarea está dentro de la frontera de la IA?
> Antes de delegar algo importante, compruébalo.
```txt
Voy a delegar en la IA esta tarea: [DESCRIBE LA TAREA].

Antes de hacerlo, evalúa con honestidad:
1. ¿Qué partes de la tarea haces bien y cuáles son propensas a errores (cálculos, datos recientes, hechos específicos, juicios de valor)?
2. ¿Qué información necesitarías que no tienes?
3. ¿Cómo debería verificar tu resultado (qué revisar, con qué fuente, cuánto tiempo me toma)?
4. Califica el riesgo de delegarla de 1 a 5 y explica por qué.
Después, si el riesgo es 3 o menos, hazla. Si es 4 o 5, propón cómo dividirla para que yo haga la parte crítica.
```
