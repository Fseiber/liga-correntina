# Liga Correntina

Práctica corta de **SDD + harness** para el Bootcamp Devlights. Los resultados son inventados.

Equipos: Camba Cuá FC, Deportivo Mandiyú, Boca Unidos, Alvear, Curupay, Sportivo, River Plate y Boca Juniors.

## Entrega del TP

- [Node](node/README.md): carga de resultados y consulta de partidos por equipo.
- [React](react/README.md): tarjetas con ganador, empate o partido pendiente.
- [Informe de revisión](revision.md): hallazgos, correcciones y resultados de las pruebas.

## Antes de la clase

Necesitás Git, Claude Code y las herramientas **de tu módulo**.

| Módulo | Instalar | Preparar (dentro de la carpeta) |
|---|---|---|
| `react/` | Node 22.12 o superior | `npm install` y `npx playwright install chromium` |
| `node/` | Node 22.12 o superior | `npm install` |
| `dotnet/` | SDK de .NET 10 | `dotnet test` |
| `datos/` | Python 3.11 o superior | `pip install -r requirements.txt` |

Al terminar, corré los tests de tu módulo: tienen que dar todos en verde.

### RTK (recomendado)

[RTK](https://github.com/rtk-ai/rtk) resume la salida de los comandos antes de que la lea el agente, y así gasta menos tokens. El repo funciona igual sin él.

Windows:

```powershell
winget install rtk-ai.rtk
winget install BurntSushi.ripgrep.MSVC
rtk init -g
rtk gain
```

macOS: `brew install rtk`, después `rtk init -g`. Para Linux, mirá la [guía de instalación](https://www.rtk-ai.app/docs/getting-started/installation/).

Reiniciá Claude Code después de `rtk init -g`. Si `rtk gain` no existe, instalaste otro paquete que también se llama `rtk`.

## La práctica (el agente no debería pasar de 5 minutos)

1. Cloná el repo y abrí Claude Code **en la raíz**.
2. Escribí: `/sdd-mini hacer la tarea del módulo <react|node|dotnet|datos>`
3. El agente pregunta **todo de una vez**. Contestá `ok` o los números que quieras cambiar.
4. Revisá la spec y aprobala. Desde ahí trabaja sin frenar.
5. Mirá los tests fallar y después pasar, y mostrá el resultado.

| Módulo | Tarea |
|---|---|
| `react/` | [Tarjeta de resultado de un partido](react/README.md) |
| `node/` | [2 endpoints: cargar resultado y partidos de un equipo](node/README.md) |
| `dotnet/` | [Los mismos 2 endpoints](dotnet/README.md) |
| `datos/` | [Tabla de posiciones](datos/README.md) |

La revisión es obligatoria para el TP: pedí `usá el agente revisor sobre mi tarea`. Los informes de Node y React están en [revision.md](revision.md).

## Qué es el harness acá

Todo lo que rodea al modelo para que el resultado sea confiable.

| | En este repo |
|---|---|
| **Guías** (antes de actuar) | `AGENTS.md`, las skills, la spec |
| **Sensores** (después de actuar) | tests, E2E, agente `revisor`, tu revisión |
| **Límites** | permisos en `.claude/settings.json` |

## Ahorrar tokens

- `/clear` entre tareas.
- `/context` para ver qué está ocupando lugar.
- `/compact` para resumir si la ventana de contexto se hizo muy grande.
- Instrucciones cortas: `CLAUDE.md` solo importa `AGENTS.md`.
- No todo cambio necesita SDD ni un agente aparte.

En un proyecto real conviene que los tests de aceptación los escriba alguien distinto de quien implementa (otra persona u otro agente). Acá se juntan para que entre en el tiempo.
