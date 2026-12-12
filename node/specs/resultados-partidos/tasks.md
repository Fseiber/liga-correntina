# Tareas: Resultados y partidos por equipo

**Módulo:** node
**Plan:** `plan.md`

Marcá `[x]` al terminar cada una. Orden fijo: rojo, verde, prueba humana, E2E, cierre.
Los unitarios se escriben **antes** del código (T1). Los E2E se escriben **después** del OK de la persona (T4), nunca antes.

- [x] T1 **Rojo** (testeador): un test por criterio (CA-1…). Correr: tienen que fallar por falta de funcionalidad.
- [x] T2 **Verde** (codeador): código mínimo en el archivo del plan. Correr: pasan los unitarios. Decir cómo probarlo a mano (menos de 5 líneas).
- [x] T3 **Prueba humana** (persona): prueba a mano y da el OK. **PARAR hasta el OK.** Solo la persona marca esta tarea.
- [x] T4 **E2E** (testeador): una prueba por historia (HU-1…). Correr: pasan.
- [x] T5 **Cierre y documentación** (codeador): agregar al `README.md` del módulo, en pocas líneas, qué hace lo nuevo y cómo probarlo. Cambiar el estado de `spec.md` a `implementada`. Resumen final: criterios e historias que pasan (menos de 8 líneas).
