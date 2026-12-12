# Resultados y partidos por equipo

**Módulo:** node
**Estado:** implementada

## Problema
No hay forma de cargar el resultado de un partido ni de consultar los partidos de un equipo.

## Decisiones
- `POST /partidos` recibe `fecha` (número de jornada, entero ≥ 1), `local`, `visitante`, `golesLocal`, `golesVisitante` (enteros ≥ 0).
- Equipo inexistente, local igual a visitante o números inválidos/faltantes → 400 `{ error }`.
- Partido con misma fecha, local y visitante ya cargado → 400 `{ "error": "El partido ya existe" }`.
- Alta válida → 201 con el partido; el `id` lo asigna el servidor (máximo + 1).
- `GET /equipos/{id}/partidos`: partidos como local y como visitante, ordenados por `fecha` ascendente; equipo sin partidos → 200 `[]`; equipo inexistente → 404 `{ error }`.
- Supuesto: datos en memoria, se reinician con el servidor.

## Historias de usuario
| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | encargado de la liga | cargar el resultado de un partido | que quede registrado |
| HU-2 | hincha | ver los partidos de un equipo | seguir su campaña |

Un solo E2E (lo pide el README): carga un resultado y lo ve al consultar el equipo. Cubre HU-1 y HU-2.

## Criterios de aceptación
| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido válido que no existe | hago `POST /partidos` | 201 con el partido creado y un `id` asignado por el servidor |
| CA-2 | HU-1 | un body que no es JSON válido, o donde algún equipo no existe, local y visitante son el mismo, faltan goles o no son enteros ≥ 0, o la jornada (`fecha`) no es un entero ≥ 1 | hago `POST /partidos` | 400 con `{ error }` |
| CA-3 | HU-1 | un partido con la misma jornada, local y visitante ya cargado | hago `POST /partidos` | 400 con `{ "error": "El partido ya existe" }` |
| CA-4 | HU-2 | un equipo | hago `GET /equipos/{id}/partidos` | 200 con sus partidos como local y como visitante, ordenados por jornada ascendente; 200 con `[]` si existe y no tiene partidos; 404 con `{ error }` si no existe |

## Fuera de alcance
- Editar o borrar partidos, tabla de posiciones, persistencia.
