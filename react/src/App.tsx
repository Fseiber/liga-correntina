import { ListaEquipos } from './components/ListaEquipos'
import { TarjetaPartido } from './components/TarjetaPartido'
import equipos from './data/equipos.json'
import partidos from './data/partidos.json'

export function App() {
  return (
    <main>
      <h1>Liga Correntina</h1>
      <ListaEquipos equipos={equipos} />
      <ul aria-label="Partidos">
        {partidos.map((partido) => (
          <li key={partido.id}>
            <TarjetaPartido partido={partido} equipos={equipos} />
          </li>
        ))}
      </ul>
    </main>
  )
}
