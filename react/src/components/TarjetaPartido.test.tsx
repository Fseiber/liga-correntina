import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Equipo, Partido } from '../types'
import { TarjetaPartido } from './TarjetaPartido'

const EQUIPOS: Equipo[] = [
  { id: 'camba-cua', nombre: 'Camba Cuá FC' },
  { id: 'river', nombre: 'River Plate' },
  { id: 'mandiyu', nombre: 'Deportivo Mandiyú' },
  { id: 'boca', nombre: 'Boca Juniors' },
]

const GANADO: Partido = { id: 1, fecha: 1, local: 'camba-cua', visitante: 'river', golesLocal: 2, golesVisitante: 1 }
const EMPATADO: Partido = { id: 2, fecha: 1, local: 'mandiyu', visitante: 'boca', golesLocal: 1, golesVisitante: 1 }
const PENDIENTE: Partido = { id: 9, fecha: 3, local: 'boca', visitante: 'river', golesLocal: null, golesVisitante: null }
const SIN_EQUIPO: Partido = { id: 4, fecha: 1, local: 'camba-cua', visitante: 'curupay', golesLocal: 0, golesVisitante: 2 }

describe('TarjetaPartido', () => {
  it('CA-1 muestra la fecha, los goles de cada equipo y resalta al ganador', () => {
    render(<TarjetaPartido partido={GANADO} equipos={EQUIPOS} />)

    const tarjeta = screen.getByRole('article', { name: 'Partido Camba Cuá FC vs River Plate' })
    const local = within(tarjeta).getByRole('listitem', { name: 'Camba Cuá FC' })
    const visitante = within(tarjeta).getByRole('listitem', { name: 'River Plate' })
    expect(within(tarjeta).getByText('Fecha 1')).toBeInTheDocument()
    expect(within(local).getByText('2')).toBeInTheDocument()
    expect(within(visitante).getByText('1')).toBeInTheDocument()
    expect(within(local).getByText('Camba Cuá FC', { selector: 'strong' })).toBeInTheDocument()
    expect(within(local).getByText('Ganó')).toBeInTheDocument()
    expect(within(visitante).queryByText('Ganó')).not.toBeInTheDocument()
  })

  it('CA-2 en un empate dice "Empate" y no resalta a nadie', () => {
    render(<TarjetaPartido partido={EMPATADO} equipos={EQUIPOS} />)

    const tarjeta = screen.getByRole('article', { name: 'Partido Deportivo Mandiyú vs Boca Juniors' })
    expect(within(tarjeta).getByText('Empate')).toBeInTheDocument()
    expect(within(tarjeta).queryByText('Ganó')).not.toBeInTheDocument()
  })

  it('CA-3 sin marcador muestra fecha, nombres y "Pendiente", sin goles', () => {
    render(<TarjetaPartido partido={PENDIENTE} equipos={EQUIPOS} />)

    const tarjeta = screen.getByRole('article', { name: 'Partido Boca Juniors vs River Plate' })
    expect(within(tarjeta).getByText('Fecha 3')).toBeInTheDocument()
    expect(within(tarjeta).getByText('Pendiente')).toBeInTheDocument()
    expect(within(tarjeta).getByRole('listitem', { name: 'Boca Juniors' })).toHaveTextContent(/^Boca Juniors$/)
    expect(within(tarjeta).getByRole('listitem', { name: 'River Plate' })).toHaveTextContent(/^River Plate$/)
    expect(within(tarjeta).queryByText('Ganó')).not.toBeInTheDocument()
  })

  it('CA-4 muestra el id de un equipo que no está en la lista', () => {
    render(<TarjetaPartido partido={SIN_EQUIPO} equipos={EQUIPOS} />)

    const tarjeta = screen.getByRole('article', { name: 'Partido Camba Cuá FC vs curupay' })
    expect(within(tarjeta).getByRole('listitem', { name: 'curupay' })).toHaveTextContent('curupay')
  })
})
