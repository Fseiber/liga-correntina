# Plan: Resultados y partidos por equipo

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
- `src/app.ts` (lo indica el README; crear `partidos.routes.ts` obligaría a tocar dos archivos).

## Enfoque
- Validar el body con funciones chicas (`validarPartido` devuelve el mensaje de error o nada).
- Buscar duplicado en `fixture` por fecha, local y visitante.
- Alta: `id` = máximo + 1, `push` a `fixture`, responder 201.
- GET: 404 si el equipo no está en `equipos`; si no, filtrar y ordenar por `fecha`.

## Estándares que aplican
- Error `{ error }` en español, status 201/400/404; handlers ≤ 15 líneas, funciones ≤ 20.
- Constantes para mensajes; sin `any`.
- Tests con supertest contra `app`; E2E en `e2e/partidos.e2e.test.ts`.

## Riesgos y casos borde
- `fixture` compartido entre tests: cada test usa partidos que no choquen con otros.
- Goles decimales o como texto → 400.
