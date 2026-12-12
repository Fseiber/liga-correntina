import type { Equipo, Partido } from '../types'

type Resultado = 'local' | 'visitante' | 'empate' | 'pendiente'

const TEXTO_GANO = 'Ganó'
const TEXTO_EMPATE = 'Empate'
const TEXTO_PENDIENTE = 'Pendiente'

export function buscarNombre(equipos: Equipo[], id: string): string {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}

export function calcularResultado({ golesLocal, golesVisitante }: Partido): Resultado {
  if (golesLocal === null || golesVisitante === null) return 'pendiente'
  if (golesLocal === golesVisitante) return 'empate'
  return golesLocal > golesVisitante ? 'local' : 'visitante'
}

type FilaProps = { nombre: string; goles: number | null; esGanador: boolean }

function FilaEquipo({ nombre, goles, esGanador }: FilaProps) {
  return (
    <li aria-label={nombre}>
      {esGanador ? <strong>{nombre}</strong> : nombre}
      {goles !== null && <span> {goles}</span>}
      {esGanador && <span> {TEXTO_GANO}</span>}
    </li>
  )
}

export function TarjetaPartido({ partido, equipos }: { partido: Partido; equipos: Equipo[] }) {
  const local = buscarNombre(equipos, partido.local)
  const visitante = buscarNombre(equipos, partido.visitante)
  const resultado = calcularResultado(partido)
  return (
    <article aria-label={`Partido ${local} vs ${visitante}`}>
      <p>Fecha {partido.fecha}</p>
      <ul>
        <FilaEquipo nombre={local} goles={partido.golesLocal} esGanador={resultado === 'local'} />
        <FilaEquipo nombre={visitante} goles={partido.golesVisitante} esGanador={resultado === 'visitante'} />
      </ul>
      {resultado === 'empate' && <p>{TEXTO_EMPATE}</p>}
      {resultado === 'pendiente' && <p>{TEXTO_PENDIENTE}</p>}
    </article>
  )
}
