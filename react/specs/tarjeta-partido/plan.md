# Plan: Tarjeta de partido

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `react/src/components/TarjetaPartido.tsx` (nuevo).
- Excepción pedida en el README y por la persona: `react/src/App.tsx` solo se conecta (importa `partidos.json` y renderiza la lista de tarjetas debajo de `ListaEquipos`).

## Enfoque
- `TarjetaPartido` recibe por props `partido` y `equipos` (los tipos ya existen en `types.ts`).
- Funciones puras en el mismo archivo: buscar el nombre (o, si falta, el id) y calcular el resultado (`local`, `visitante`, `empate` o `pendiente`).
- El ganador va en `<strong>` con el texto "Ganó". En un empate se muestra "Empate" y en un partido pendiente, "Pendiente".

## Estándares que aplican
- Componente funcional de 60 líneas como máximo; funciones de 20 líneas como máximo; textos fijos en constantes.
- Tests con Testing Library por rol y label, al lado del componente; `key` con `partido.id`.

## Riesgos y casos borde
- Que falte un solo gol (`null`) cuenta como partido pendiente.
- El estándar pide que los tests del marcador verifiquen qué goles corresponden a cada equipo: el markup tiene que asociar cada número con su equipo.
