import express, { type ErrorRequestHandler } from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

export interface Partido {
  id: number
  fecha: number
  local: string
  visitante: string
  // null: partido sin jugar en los datos de ejemplo.
  golesLocal: number | null
  golesVisitante: number | null
}
type PartidoNuevo = Omit<Partido, 'id'>

const JORNADA_MINIMA = 1
const GOLES_MINIMOS = 0
const ERROR_EQUIPO_INEXISTENTE = 'El equipo no existe'
const ERROR_MISMO_EQUIPO = 'El local y el visitante no pueden ser el mismo equipo'
const ERROR_JORNADA = 'La fecha debe ser un entero mayor o igual a 1'
const ERROR_GOLES = 'Los goles deben ser enteros mayores o iguales a 0'
const ERROR_PARTIDO_REPETIDO = 'El partido ya existe'
const ERROR_JSON_INVALIDO = 'El body no es un JSON válido'
const TIPO_ERROR_JSON = 'entity.parse.failed'

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture: Partido[] = [...partidos]

function existeEquipo(id: unknown): boolean {
  return equipos.some((equipo) => equipo.id === id)
}

function esEnteroDesde(valor: unknown, minimo: number): boolean {
  return Number.isInteger(valor) && (valor as number) >= minimo
}

function validarPartido(body: Partial<PartidoNuevo>): string | undefined {
  if (!existeEquipo(body.local) || !existeEquipo(body.visitante)) return ERROR_EQUIPO_INEXISTENTE
  if (body.local === body.visitante) return ERROR_MISMO_EQUIPO
  if (!esEnteroDesde(body.fecha, JORNADA_MINIMA)) return ERROR_JORNADA
  const sonGolesValidos =
    esEnteroDesde(body.golesLocal, GOLES_MINIMOS) && esEnteroDesde(body.golesVisitante, GOLES_MINIMOS)
  if (!sonGolesValidos) return ERROR_GOLES
  return undefined
}

function hayPartidoRepetido(nuevo: PartidoNuevo): boolean {
  return fixture.some(
    (p) => p.fecha === nuevo.fecha && p.local === nuevo.local && p.visitante === nuevo.visitante,
  )
}

function crearPartido(datos: PartidoNuevo): Partido {
  const id = Math.max(0, ...fixture.map((p) => p.id)) + 1
  const partido: Partido = {
    id,
    fecha: datos.fecha,
    local: datos.local,
    visitante: datos.visitante,
    golesLocal: datos.golesLocal,
    golesVisitante: datos.golesVisitante,
  }
  fixture.push(partido)
  return partido
}

function buscarPartidosDeEquipo(id: string): Partido[] {
  return fixture
    .filter((p) => p.local === id || p.visitante === id)
    .sort((a, b) => a.fecha - b.fecha)
}

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

app.get('/equipos/:id/partidos', (req, res) => {
  if (!existeEquipo(req.params.id)) {
    res.status(404).json({ error: ERROR_EQUIPO_INEXISTENTE })
    return
  }
  res.json(buscarPartidosDeEquipo(req.params.id))
})

app.post('/partidos', (req, res) => {
  const body: Partial<PartidoNuevo> = req.body ?? {}
  const error = validarPartido(body)
  if (error) {
    res.status(400).json({ error })
    return
  }
  const nuevo = body as PartidoNuevo
  if (hayPartidoRepetido(nuevo)) {
    res.status(400).json({ error: ERROR_PARTIDO_REPETIDO })
    return
  }
  res.status(201).json(crearPartido(nuevo))
})

// express.json() responde HTML al fallar el parseo; la API responde siempre JSON.
const responderJsonInvalido: ErrorRequestHandler = (err, _req, res, next) => {
  if (err?.type !== TIPO_ERROR_JSON) {
    next(err)
    return
  }
  res.status(400).json({ error: ERROR_JSON_INVALIDO })
}

app.use(responderJsonInvalido)
