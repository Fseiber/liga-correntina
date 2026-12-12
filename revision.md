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

## React

Tarea: `react/specs/tarjeta-partido/`. Revisada por el agente `revisor` contra la spec, `docs/estandares/general.md` y `docs/estandares/react.md`. Fecha: 2026-12-12.

**Veredicto:** HU-1 y CA-1..CA-4 están implementados y cada uno tiene su test con el ID en el nombre. Pero T4 está marcada como hecha sin probar el orden: el E2E cuenta 12 tarjetas y revisa solo la primera. Además faltan tests de casos borde que anotó el propio plan.

### Cumplimiento

| ID | Implementado | Test | Estado |
|---|---|---|---|
| HU-1 | `react/src/App.tsx:11-17`, `react/src/components/TarjetaPartido.tsx:31-46` | `react/e2e/tarjetas.spec.ts:3` | Parcial: no verifica el orden (hallazgo 1) |
| CA-1 | `TarjetaPartido.tsx:21-29,36-41` | `TarjetaPartido.test.tsx:19-31` | Cumple: comprueba 2 y 1 dentro del ítem de cada equipo, `strong` y "Ganó" |
| CA-2 | `TarjetaPartido.tsx:15,42` | `TarjetaPartido.test.tsx:33-39` | Cumple, con huecos (hallazgo 4) |
| CA-3 | `TarjetaPartido.tsx:14,25,43` | `TarjetaPartido.test.tsx:41-50` | Cumple: el ítem de cada equipo muestra solo el nombre |
| CA-4 | `TarjetaPartido.tsx:9-11` | `TarjetaPartido.test.tsx:52-57` | Cumple |

Límites dentro de lo permitido: `TarjetaPartido.tsx` tiene 46 líneas, el componente 16 y la función más larga 16; hay 2 props como máximo y 1 nivel de anidamiento. El test tiene 58 líneas y el E2E 15. Usa `import type`, `key={partido.id}` y busca por rol y label.

### Hallazgos

| # | Severidad | Dónde | Qué pasa | Sugerencia |
|---|---|---|---|---|
| 1 | Alta | `react/e2e/tarjetas.spec.ts:7-9`, `tasks.md:11` | El E2E **no comprueba el orden de las 12 tarjetas**. La línea 7 solo cuenta (`toHaveCount(12)`) y las líneas 8-9 revisan solo `first()`. Las tarjetas 2 a 12 nunca se comparan con el JSON, aunque T4 ("se ven 12 tarjetas en orden") está marcada `[x]`. | Comprobar en orden la lista completa de nombres accesibles contra un arreglo fijo de 12 valores, sin `for`. Otra opción es corregir T4. |
| 2 | Media | `TarjetaPartido.tsx:14`, `plan.md:20` | Que falte un solo gol cuenta como pendiente: el código lo resuelve con `\|\|`, pero no hay test ni CA para ese caso. | Agregarlo como CA en la spec y sumar su test. |
| 3 | Media | `TarjetaPartido.tsx:16` | La rama donde gana el visitante no tiene test, y en los datos aparece en los partidos 4 y 5. | Sumar el caso o un CA. |
| 4 | Media | `TarjetaPartido.test.tsx:33-39` | CA-2 no verifica que cada equipo tenga 1 gol, como pide `react.md`. Tampoco comprueba que no haya `strong`. | Comprobar los goles dentro del ítem de cada equipo y que no exista `strong`. |
| 5 | Media | `react/src/data/equipos.json:3-33`, `spec.md:30` | Hay nombres de clubes reales, y `general.md` pide datos inventados. Ya estaban antes de esta tarea, pero la spec y los tests los fijan. | Que la persona decida si se cambian en otra tarea. |
| 6 | Baja | `TarjetaPartido.tsx:36-37`, `App.tsx:11` | Quedan textos fijos fuera de constantes: `"Fecha "`, `"Partido ... vs ..."` y `"Partidos"`. | Pasarlos a constantes `UPPER_SNAKE_CASE`. |
| 7 | Baja | `TarjetaPartido.tsx:9,13` | `buscarNombre` y `calcularResultado` se exportan, pero nadie las usa fuera del archivo. | Quitar el `export` o probarlas directamente. |
| 8 | Baja | `react/e2e/tarjetas.spec.ts:12,14` | `toContainText('2')` y `toContainText('1')` son débiles: también pasarían con "12". | Comprobar el texto exacto del ítem. |
| 9 | Baja | `TarjetaPartido.test.tsx:28`, `tarjetas.spec.ts:11` | La negrita se busca por la etiqueta `strong` y no por rol. | Aceptable; se puede anotar como excepción. |
| 10 | Baja | `TarjetaPartido.tsx:23` | El `aria-label` del `li` reemplaza el contenido como nombre accesible, así que un lector de pantalla podría no leer los goles. La spec lo pide así. | Revisar esa decisión de la spec. |

El revisor no pudo correr los tests porque no tenía shell. Antes de la revisión, `npm test` dio 5/5 y `npm run e2e` dio 2/2. Según la conversación, la persona dio el OK de T3 antes de que se escribiera el E2E. Fuera de `react/` no se tocó nada, y los únicos archivos de código que cambiaron fueron `TarjetaPartido.tsx` y `App.tsx` (excepción anotada en el plan).

### Resolución (2026-12-12)

| # | Estado | Qué se hizo |
|---|---|---|
| 1 | Resuelto | Con la autorización de la persona, se corrigió solo `react/e2e/tarjetas.spec.ts`. Sigue siendo un único E2E de HU-1, que ahora compara la secuencia completa de nombres accesibles de las 12 tarjetas (`aria-label` de cada `article`) con un arreglo fijo en el orden de `partidos.json`. Conserva la comprobación del marcador y del ganador del primer partido. No se tocó el código. |
| 2–10 | Pendientes | Quedan documentados, sin cambios. |

HU-1 verificada. `npm test` 5/5 y `npm run e2e` 2/2.
