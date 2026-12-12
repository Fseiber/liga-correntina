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
