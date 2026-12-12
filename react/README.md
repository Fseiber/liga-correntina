# React: tarjeta de resultado

**Pedido:** "Quiero ver cada partido en una tarjeta, y que se note quién ganó."

- Datos: `src/data/partidos.json` y `src/data/equipos.json`.
- Dónde: un componente nuevo `src/components/TarjetaPartido.tsx`, mostrado en `src/App.tsx`.
- Ejemplo a seguir: `src/components/ListaEquipos.tsx` y su test.
- E2E: en `e2e/`.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev`

## Tarjeta de partido (implementada)

Debajo de los equipos se muestra cada partido en una tarjeta (`TarjetaPartido`) con la fecha, los nombres y los goles.
El ganador aparece en negrita con "Ganó". Un empate dice "Empate" y un partido sin marcador, "Pendiente".
Probar: `npm test` (CA-1 a CA-4), `npm run e2e` (HU-1) o `npm run dev` para verlo a mano.
Spec: `specs/tarjeta-partido/`.
