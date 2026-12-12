# Revisión

## Node

Tarea: `node/specs/resultados-partidos/`. Revisada por el agente `revisor` contra la spec, `docs/estandares/general.md` y `docs/estandares/node.md`. Fecha: 2026-12-12.

**Veredicto:** cumple la spec (CA-1..CA-4, HU-1/HU-2) y los límites. Hay que corregir dos cosas: el orden de CA-4 no está probado y los tests de POST no restauran el estado. El resto son desvíos menores.

### Cumplimiento

| ID | Implementado | Test | Estado |
|---|---|---|---|
| HU-1 | `POST /partidos` (app.ts:86) | `e2e/partidos.e2e.test.ts:21` (un E2E compartido) | Cumple |
| HU-2 | `GET /equipos/:id/partidos` (app.ts:78) | `e2e/partidos.e2e.test.ts:21` (el mismo) | Cumple |
| CA-1 | app.ts:54-66, 98 | partidos.test.ts:16 | Cumple, pero el test no verifica "máximo + 1" |
| CA-2 | app.ts:38-46, 89-92 | partidos.test.ts:24-39 (9 casos) | Cumple, faltan casos borde |
| CA-3 | app.ts:48-52, 94-97 | partidos.test.ts:41 | Cumple |
| CA-4 | app.ts:68-84 | partidos.test.ts:58, 65, 74 | Cumple, pero el orden no está probado |

Límites dentro de lo permitido: handlers de 14 y 7 líneas, funciones de 12 líneas como máximo, 1 parámetro, anidamiento 1, archivo de 99 líneas. Nombres, constantes, status 201/400/404 y `{ error }` están bien. No se tocó ningún otro archivo de código.

### Hallazgos

| # | Severidad | Dónde | Qué pasa | Sugerencia |
|---|---|---|---|---|
| 1 | Media | `tests/partidos.test.ts:58-63` | El test de orden espera los ids `[1,5,10]` y la semilla ya está ordenada por jornada: si se borra el `.sort` (app.ts:71), el test sigue pasando. | Cargar antes un partido de river con jornada menor al final de `fixture` y verificar las fechas. |
| 2 | Media | `tests/partidos.test.ts:15-49` | El `describe` de POST no restaura `fixture`. Si CA-1 corre dos veces en el mismo proceso, la segunda da 400 por partido repetido. | Subir el `afterEach` de restauración al nivel del archivo. |
| 3 | Media | `src/app.ts:48-52` (hueco de la spec) | Los partidos de la jornada 3 de la semilla vienen sin jugar (`golesLocal: null`); cargar su resultado da "El partido ya existe". Tampoco se impide que un equipo juegue dos veces en la misma jornada ni que se cargue el partido invertido. | Que la persona lo decida en la spec; no cambiarlo sin spec. |
| 4 | Media | `src/app.ts:25` | Si el JSON viene mal formado, `express.json()` responde 400 en HTML, no con `{ error }`. No cumple "JSON siempre" y no tiene test. | Manejador de errores que responda `{ error }`, con su CA y su test. |
| 5 | Baja | `src/app.ts:28` | `fixture` se exporta solo para manipularlo en los tests. `export interface Partido` no se usa fuera del archivo. | Anotar en el plan por qué se exporta `fixture`; quitar el `export` de `Partido`. |
| 6 | Baja | `tests/partidos.test.ts` (CA-2) | Casos sin test: falta `fecha`, `local`, `visitante` o `golesVisitante`; goles `null`; `fecha` negativa o como texto; body vacío. El código ya los rechaza. | Agregar esos casos al `it.each`. |
| 7 | Baja | `tests/partidos.test.ts:16-21` | CA-1 solo verifica que el `id` sea un número. | Esperar `13` (máximo de la semilla + 1). |
| 8 | Baja | `tests/partidos.test.ts:24, 58-79` | Hay varios tests por criterio (CA-2 con 9 casos, CA-4 con 3), y `general.md` pide uno por criterio. | Dejar escrito el motivo en `plan.md`. |
| 9 | Baja | `src/app.ts:78-99` | Las rutas están en `app.ts` y no en `partidos.routes.ts` como pide `node.md`. Está justificado en `plan.md` y en el README. | Sin acción; queda registrado. |
| 10 | Baja | `specs/resultados-partidos/tasks.md` (T4) | T4 dice "una prueba por historia", pero se hizo un solo E2E para HU-1 y HU-2. Coincide con la spec y con `general.md`. | Anotar el motivo o ajustar la plantilla. |
| 11 | Baja | `e2e/partidos.e2e.test.ts:16-18` | `server.close()` no se espera. | Envolverlo en una promesa. |
| 12 | Baja | `src/data/equipos.json` (fuera de la tarea) | Hay nombres de clubes reales, y `general.md` pide datos inventados. | Avisar a la persona; la semilla no es parte de la tarea. |

No se pudo verificar el orden T3 → T4 en el repo (no hay commits). Según la conversación, la persona dio el OK de T3 antes de escribir el E2E.

### Resolución (2026-12-12)

| # | Estado | Qué se hizo |
|---|---|---|
| 1 | Resuelto | El test de orden de CA-4 invierte `fixture` antes de consultar y verifica `[id, fecha]`; sin el `.sort` falla. Ajuste del test autorizado por la persona. |
| 2 | Resuelto | El `afterEach` que restaura `fixture` pasó al nivel del archivo: cada test parte de la semilla. Ajuste autorizado por la persona. |
| 3 | Aceptado como limitación | Se mantiene lo acordado en la spec: un partido con la misma jornada, local y visitante da 400 "El partido ya existe", aunque en la semilla esté sin jugar (`golesLocal: null`). No hay forma de cargar el resultado de un partido programado, y tampoco se valida que un equipo juegue dos veces en la jornada ni el partido invertido. Si hace falta, va en una spec nueva. |
| 4 | Resuelto | Primero un test en rojo (`CA-2: ... JSON mal formado`); después, en `src/app.ts`, un manejador de errores que responde 400 `{ "error": "El body no es un JSON válido" }`. CA-2 de la spec ahora lo incluye. |
| 5–12 | Pendientes | Sin cambios. |

Verificación: `npm test` 16/16, `npm run e2e` 2/2 y `npm run typecheck` sin errores.
