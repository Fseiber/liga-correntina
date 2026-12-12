# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Implementado: resultados y partidos por equipo

- `POST /partidos`: carga un resultado y devuelve 201 con el `id` asignado. Responde 400 con `{ error }` si un equipo no existe, si local y visitante son el mismo, si los goles no son enteros ≥ 0, si la `fecha` (jornada) no es un entero ≥ 1 o si el partido ya existe.
- `GET /equipos/{id}/partidos`: devuelve los partidos del equipo, de local y de visitante, ordenados por jornada. Si no tiene partidos devuelve `[]` y si el equipo no existe, 404.
- Spec: `specs/resultados-partidos/`. Tests: `npm test` (CA-1 a CA-4) y `npm run e2e` (HU-1 y HU-2).
