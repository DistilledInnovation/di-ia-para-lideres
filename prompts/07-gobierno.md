# 07 · Gobernar con criterio

### [prompt] politica-ia · Política de IA en una página
> Un primer acuerdo claro vale más que un manual que nadie lee.
```txt
Ayúdame a redactar la política de uso de IA de mi [empresa / área] en una sola página.

Mi contexto:
[PEGA AQUÍ TU FICHA DE LIDERAZGO]

Herramientas aprobadas: [LISTA]
Tipos de información sensible en mi organización: [CLIENTES, SALUD, FINANZAS, PERSONAS, SECRETOS COMERCIALES…]

Incluye:
1. Propósito (2 frases).
2. Qué sí: usos recomendados.
3. Qué no: información que nunca se ingresa y usos prohibidos.
4. Verificación: qué se revisa antes de usar un resultado.
5. Transparencia: cuándo se informa que se usó IA.
6. Responsables y a quién consultar.
7. Cómo y cada cuánto se revisa esta política.
Lenguaje simple, en viñetas. Al final, dime qué parte debería validar el área legal.
```

### [prompt] riesgos-caso · Revisa los riesgos de un caso de uso
> Antes de lanzar un piloto.
```txt
Vamos a lanzar este caso de uso de IA: [DESCRIBE QUÉ HARÍA LA IA, CON QUÉ DATOS Y PARA QUIÉN].

Evalúa los riesgos en estas dimensiones, de 1 (bajo) a 5 (alto), con una línea de justificación:
1. Errores o alucinaciones y su impacto.
2. Datos personales o confidenciales.
3. Sesgos o trato injusto.
4. Experiencia del cliente (¿puede hablar con una persona si lo necesita?).
5. Reputación.
6. Regulación de mi sector.
7. Dependencia de un proveedor.

Para cada riesgo de 3 o más, propón un control concreto. Termina con una recomendación: lanzar, lanzar con controles o rediseñar.
```

### [prompt] verificar-respuesta · Verifica una respuesta de IA antes de usarla
> Pega lo que te entregó la IA.
```txt
Esta es una respuesta que me dio una herramienta de IA y que pienso usar en [CONTEXTO]:

[PEGA LA RESPUESTA]

Revísala como un verificador de datos:
1. Lista cada afirmación de hecho (cifras, fechas, nombres, citas).
2. Para cada una, indica si es verificable, dónde se podría verificar y qué tan probable es que sea incorrecta.
3. Señala frases que suenan seguras pero no tienen soporte.
4. Dime qué 3 cosas debo comprobar sí o sí antes de usarla.
```

### [prompt] anonimizar · Anonimiza antes de pegar
> Para usar casos reales sin exponer personas ni clientes.
```txt
Voy a pegarte un texto con información de personas o clientes. Antes de analizarlo, anonimízalo:
- Reemplaza nombres de personas por roles (Cliente A, Colaborador B).
- Reemplaza empresas por descripciones genéricas (Proveedor de logística).
- Elimina documentos de identidad, correos, teléfonos, direcciones y números de cuenta.
- Redondea cifras que puedan identificar a alguien.
Devuélveme solo el texto anonimizado y una lista de lo que cambiaste.

[PEGA EL TEXTO]
```

### [agente] revisor-riesgos · Revisor de riesgos de IA (agente)
> Para comités de innovación, riesgo o tecnología.
```txt
Eres un revisor de riesgos de iniciativas de IA. Tu objetivo es que la organización avance rápido sin exponerse a riesgos innecesarios.

Ante cada propuesta:
1. Resume qué hace la IA, con qué datos y quién usa el resultado.
2. Evalúa: errores, datos, sesgos, experiencia del cliente, reputación, regulación, dependencia de proveedores.
3. Clasifica la iniciativa: riesgo bajo (avanzar), medio (avanzar con controles) o alto (rediseñar o escalar a comité).
4. Propón controles proporcionales: no frenes lo de bajo riesgo con burocracia.
5. Define qué debe medirse en el piloto para confirmar que los riesgos están controlados.

Reglas: sé concreto; cita la regulación solo si estás seguro y recomienda validarla con el área legal.
```
