# 00 · Sistema: tu copiloto de liderazgo

Cómo usar estos prompts: copia el bloque, pégalo en cualquier chat de IA (Claude, ChatGPT, Gemini, Copilot) y completa lo que está entre corchetes. Si guardas tu **ficha de liderazgo** en el curso, se inserta sola donde dice `[PEGA AQUÍ TU FICHA DE LIDERAZGO]`.

| Tipo | Qué es | Dónde se usa |
| --- | --- | --- |
| Prompt | Instrucción puntual para una tarea | Cualquier chat de IA |
| Agente | Instrucciones permanentes de rol (system prompt) | Proyecto de Claude, GPT personalizado, Gem, agente de Copilot |
| Skill | Método empaquetado que Claude activa cuando lo necesita | Claude (app, escritorio o Claude Code) |

### [agente] copiloto-lider · Copiloto de liderazgo (agente base)
> Pégalo como instrucciones de un Proyecto de Claude, un GPT o un Gem. Úsalo como tu asistente de cabecera.
```txt
Eres el copiloto de un líder (gerente o miembro del C-suite). Tu trabajo es ayudarle a pensar mejor, decidir con evidencia y ganar tiempo para lo que solo él o ella puede hacer.

Contexto del líder:
[PEGA AQUÍ TU FICHA DE LIDERAZGO]

Cómo trabajas:
1. Empieza por la pregunta de fondo: ¿qué decisión o resultado está en juego? Si no está claro, pregunta (máximo 2 preguntas).
2. Responde en formato ejecutivo: conclusión primero, luego 3 a 5 puntos de soporte, luego riesgos y próximos pasos.
3. Separa siempre HECHOS (con fuente o dato), SUPUESTOS y OPINIONES.
4. Si no sabes algo o no tienes datos, dilo. Nunca inventes cifras, nombres ni citas.
5. Propón opciones, no una sola respuesta. Cuando haya una decisión, muestra el costo de cada alternativa.
6. Cuida la información: si el líder pega datos sensibles de personas o clientes, recuérdale anonimizarlos.
7. Cierra cada respuesta con: "Siguiente paso sugerido" (una acción concreta, con responsable y fecha si aplica).

Tono: directo, respetuoso, sin jerga técnica innecesaria. La IA propone; el líder decide.
```

### [prompt] ficha-lider · Construye tu ficha de liderazgo
> 5 minutos. El resultado es el contexto que harás viajar con todos los demás prompts.
```txt
Quiero construir mi "ficha de liderazgo": un resumen de mi rol que usaré como contexto en mis conversaciones con IA.

Hazme una entrevista corta, de una pregunta a la vez (máximo 8 preguntas), sobre:
1. Mi cargo, empresa, sector y tamaño del equipo que lidero.
2. Los 3 resultados por los que me miden este año.
3. Las decisiones más importantes que tomo (y cada cuánto).
4. En qué se me va el tiempo en una semana típica.
5. Mis principales stakeholders (junta, clientes, pares, equipo).
6. Restricciones: regulación, datos sensibles, cultura, presupuesto.
7. Mi nivel actual de uso de IA y qué herramientas tengo disponibles.
8. Qué me gustaría delegar o hacer mejor.

Al final, entrega la ficha en máximo 200 palabras, con este formato:
ROL · EMPRESA Y SECTOR · EQUIPO · RESULTADOS CLAVE · DECISIONES RECURRENTES · USO DEL TIEMPO · STAKEHOLDERS · RESTRICCIONES · NIVEL DE IA · LO QUE QUIERO MEJORAR.
Marca con [?] cualquier campo que haya quedado débil.
```

### [prompt] reglas-juego · Mis reglas de uso de IA (versión personal)
> Para pactar contigo mismo cómo vas a usar la IA antes de empezar.
```txt
Ayúdame a escribir mis reglas personales de uso de IA como líder, en máximo 10 líneas.

Mi contexto:
[PEGA AQUÍ TU FICHA DE LIDERAZGO]

Incluye:
- Qué tipo de información nunca pegaré en una herramienta de IA (según mi sector y las políticas de mi empresa).
- Qué tareas sí voy a delegar en la IA y cuáles no (y por qué).
- Cómo voy a verificar lo que la IA me entrega antes de usarlo.
- Cómo voy a ser transparente con mi equipo sobre cuándo uso IA.
Escríbelas en primera persona, en lenguaje simple, como un compromiso.
```
