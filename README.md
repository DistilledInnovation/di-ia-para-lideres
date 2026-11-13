# IA para líderes · Distilled Innovation

Curso práctico para gerentes y C-levels: qué pueden hacer con IA, qué mejora dentro de su rol y cómo convertirla en valor para la organización. Con datos y casos reales, ejercicios de 10 minutos para hacer en el momento, un sistema de prompts y **skills de Claude**.

> La IA no va a reemplazar a los líderes. Pero los líderes que saben usarla ya deciden más rápido, con mejor información y con equipos que crean más valor.

## Qué incluye

| Carpeta | Contenido |
| --- | --- |
| `index.html` + `assets/` | Curso web por secciones: 9 módulos, casos reales, 4 visualizaciones 3D (Three.js), diagnóstico personal, auditoría de la semana, ejercicios con temporizador, matriz de casos de uso, generadores de política de IA y plan 30-60-90 |
| `prompts/` | 47 prompts y agentes en 9 archivos, **fuente única** del curso |
| `skills/` | 7 skills de Claude para líderes |
| `plantillas/` | 8 plantillas en Markdown + `canvas-imprimibles.html` (A4) |
| `herramientas/` | `tablero-adopcion-ia.xlsx`: casos de uso, adopción del equipo y tablero |
| `scripts/` | `build.py` (prompts → curso) y `empaquetar-skills.sh` (skills → .zip) |

## Módulos

0 Cómo usar el curso · 1 Por qué ahora · 2 Qué puede hacer la IA hoy · 3 Tu rol, aumentado · 4 Decidir mejor con IA · 5 Lleva a tu equipo · 6 De la productividad al valor · 7 Gobernar con criterio · 8 Tu plan 30-60-90

## Skills

| Skill | Para qué |
| --- | --- |
| [`di-lider-copiloto`](skills/di-lider-copiloto/SKILL.md) | Copiloto de liderazgo: diagnostica qué necesitas y aplica el método |
| [`di-lider-briefing`](skills/di-lider-briefing/SKILL.md) | Resúmenes ejecutivos, preparación de reuniones, revisión de números |
| [`di-lider-decision`](skills/di-lider-decision/SKILL.md) | Pre-mortem, abogado del diablo, escenarios, comité asesor virtual |
| [`di-lider-personas`](skills/di-lider-personas/SKILL.md) | 1:1, feedback difícil, comunicar cambios |
| [`di-lider-adopcion`](skills/di-lider-adopcion/SKILL.md) | Casos de uso, plan de adopción de 90 días, medición |
| [`di-lider-valor`](skills/di-lider-valor/SKILL.md) | Escalera de valor, business case, nuevas ofertas |
| [`di-lider-gobierno`](skills/di-lider-gobierno/SKILL.md) | Política de IA, riesgos, verificación y anonimización |

## Uso

**Ver el curso:** abre `index.html` con un servidor local (`python3 -m http.server 8000`) o publícalo con GitHub Pages.

**Instalar las skills:** `./scripts/empaquetar-skills.sh` y sube cada `.zip` de `dist/` en Claude → Configuración → Capacidades → Skills. En Claude Code, instala el repositorio como plugin o copia `skills/<nombre>` en `~/.claude/skills/`.

**Editar prompts:** modifica `prompts/*.md` y ejecuta `python3 scripts/build.py`.

## Fuentes principales

Stanford HAI, AI Index 2025 · PwC, Global AI Jobs Barometer 2025 · BCG, AI at Work 2025 · McKinsey, The state of AI (2025) · Microsoft, Work Trend Index 2025 · Dell'Acqua y otros (2023), *Navigating the Jagged Technological Frontier*, HBS · Teece (2010). Los casos enlazan sus fuentes en el curso.

---
**Distilled Innovation®** · Tus aliados estratégicos para el crecimiento sostenible de tus negocios · [distilledinnovation.co](https://distilledinnovation.co)
