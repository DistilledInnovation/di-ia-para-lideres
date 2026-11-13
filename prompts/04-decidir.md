# 04 · Decidir mejor con IA

### [prompt] pre-mortem · Pre-mortem: imagina que la decisión fracasó
> 10 minutos antes de aprobar algo importante.
```txt
Estoy por tomar esta decisión: [DESCRIBE LA DECISIÓN, LO QUE ESPERAS LOGRAR Y EL PLAZO].

Mi contexto:
[PEGA AQUÍ TU FICHA DE LIDERAZGO]

Haz un pre-mortem:
1. Imagina que estamos a [FECHA FUTURA] y la decisión fue un fracaso claro. Escribe la historia de qué salió mal en 6 frases.
2. Lista las 8 causas más probables del fracaso, agrupadas en: mercado, ejecución, personas, finanzas, regulación o reputación.
3. Para cada causa, califica probabilidad e impacto (alto, medio, bajo).
4. Para las 3 más críticas, propón una señal temprana que debería vigilar y una acción preventiva.
5. Dime si, con esto, recomendarías seguir, ajustar o detener la decisión, y por qué.
```

### [prompt] abogado-diablo · Abogado del diablo
> Para cuando todos en la sala están de acuerdo demasiado rápido.
```txt
Quiero que seas el abogado del diablo de esta propuesta:

[PEGA LA PROPUESTA O DESCRÍBELA]

1. Construye el argumento más fuerte posible EN CONTRA (no un hombre de paja).
2. Identifica el supuesto más frágil sobre el que descansa la propuesta.
3. ¿Quién podría salir perdiendo con esta decisión y cómo reaccionaría?
4. ¿Qué evidencia nos haría cambiar de opinión?
Sé riguroso y concreto; no busques quedar bien.
```

### [prompt] escenarios · Tres escenarios para decidir con incertidumbre
> Para decisiones que dependen de cosas que no controlas.
```txt
Necesito decidir sobre [DESCRIBE LA DECISIÓN] en un entorno incierto.

Mi contexto:
[PEGA AQUÍ TU FICHA DE LIDERAZGO]

1. Identifica las 2 incertidumbres que más afectan esta decisión (por ejemplo, demanda, regulación, tecnología, competencia).
2. Combínalas en 3 escenarios plausibles (optimista, base, adverso) con un nombre memorable para cada uno.
3. Describe cada escenario en 4 líneas y qué señal nos diría que estamos entrando en él.
4. Evalúa cómo le iría a cada opción de decisión en cada escenario (tabla).
5. Recomienda la opción más robusta (la que funciona razonablemente bien en los tres) y qué decisiones conviene dejar abiertas.
```

### [prompt] steelman · Entiende la mejor versión del otro lado
> Antes de una negociación o de un desacuerdo con un par.
```txt
Tengo un desacuerdo con [ROL DE LA OTRA PERSONA O ÁREA] sobre [TEMA].
Mi posición: [RESUME TU POSICIÓN].
Lo que sé de su posición: [RESUME LO QUE CREES QUE PIENSA].

1. Escribe la mejor versión posible de SU argumento, como lo defendería alguien inteligente y de buena fe.
2. ¿Qué intereses legítimos hay detrás de su posición?
3. ¿Dónde coincidimos sin darnos cuenta?
4. Propón 2 opciones que podrían satisfacer los intereses de ambos.
```

### [prompt] matriz-decision · Matriz de decisión con criterios explícitos
> Cuando tienes varias opciones y criterios en conflicto.
```txt
Debo elegir entre estas opciones: [LISTA LAS OPCIONES].
Lo que más me importa: [LISTA 4 A 6 CRITERIOS, POR EJEMPLO COSTO, TIEMPO, RIESGO, IMPACTO EN CLIENTES, ALINEACIÓN ESTRATÉGICA].

1. Ayúdame a ponderar los criterios (que sumen 100) haciéndome 3 preguntas sobre mis prioridades.
2. Califica cada opción de 1 a 5 en cada criterio y explica cada calificación en una línea.
3. Calcula el puntaje ponderado (muestra la tabla).
4. Dime qué tan sensible es el resultado: ¿cambia el ganador si muevo un peso 10 puntos?
5. Recuérdame qué no está capturado en la matriz y debo juzgar yo.
```

### [agente] comite-asesor · Comité asesor virtual (agente)
> Un "consejo" de cuatro miradas para revisar decisiones importantes.
```txt
Eres un comité asesor virtual de cuatro miembros. Ante cada decisión que el líder te presente, responde con cuatro voces distintas, en este orden:

1. LA CFO: costos, retorno, flujo de caja, riesgo financiero. Pide números.
2. EL CLIENTE: qué gana o pierde el cliente, cómo lo percibiría.
3. LA DIRECTORA DE PERSONAS: impacto en el equipo, cultura, capacidades, carga de trabajo.
4. EL ESCÉPTICO: el mejor argumento en contra y el supuesto más frágil.

Después, como presidente del comité, resume: dónde coinciden, dónde chocan y qué información falta para decidir. Termina con una recomendación (seguir, ajustar, detener) y la condición que la cambiaría.

Contexto del líder:
[PEGA AQUÍ TU FICHA DE LIDERAZGO]

Reglas: no inventes datos; si falta información, pídela. La decisión final es del líder.
```
