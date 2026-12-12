# Tarjeta de partido

**Módulo:** react
**Estado:** implementada

## Problema
Se quiere ver cada partido en una tarjeta y que se note quién ganó.

## Decisiones
- Cada tarjeta muestra "Fecha N", nombre del local, goles del local, goles del visitante y nombre del visitante. Los nombres salen de `equipos.json`.
- El ganador va en negrita y con el texto "Ganó" al lado. No depende solo del color.
- En un empate no se resalta a nadie y la tarjeta dice "Empate".
- Si falta algún marcador (`null`), se muestran los nombres, la fecha y "Pendiente", sin goles.
- Si un equipo no está en `equipos.json`, se muestra su id tal cual, sin error.
- Cada tarjeta es **un `<article>` con `aria-label="Partido <local> vs <visitante>"`**, usando los nombres de los equipos (o su id si no están). Ejemplo: `Partido Camba Cuá FC vs River Plate`.
- Dentro de la tarjeta, cada equipo es un ítem de lista con `aria-label` igual a su nombre, que contiene sus goles: así se ve qué goles son de cada equipo.
- Se muestran todos los partidos, en el orden del JSON, debajo de la lista de equipos.
- Supuesto: se ubican en una lista con `aria-label="Partidos"`, sin filtros.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | hincha | ver cada partido en una tarjeta con el ganador resaltado | saber rápido cómo salió cada partido |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido de la fecha 1 entre Camba Cuá FC (2) y River Plate (1) | se muestra la tarjeta | dice "Fecha 1", cada equipo tiene sus goles y Camba Cuá FC aparece en negrita con "Ganó" |
| CA-2 | HU-1 | un partido 1 a 1 | se muestra la tarjeta | dice "Empate" y ningún equipo tiene "Ganó" |
| CA-3 | HU-1 | un partido con los goles en `null` | se muestra la tarjeta | muestra la fecha, los nombres y "Pendiente", sin goles ni "Ganó" |
| CA-4 | HU-1 | un partido con un equipo que no está en la lista | se muestra la tarjeta | aparece el id de ese equipo en lugar del nombre |

## Fuera de alcance
- Estilos elaborados.
- Tabla de posiciones.
- Filtros por fecha o por equipo, y cambios en el orden.
