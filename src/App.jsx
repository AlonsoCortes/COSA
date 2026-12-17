import { useState } from 'react'
import { perfil } from './data/perfil.js'
import { proyectos } from './data/proyectos.js'

// Las rutas de public/ deben llevar el "base" de Vite delante.
const ruta = (p) => (p ? import.meta.env.BASE_URL + p : '')

function Lateral() {
  return (
    <aside className="lateral">
      {perfil.foto && <img className="foto" src={ruta(perfil.foto)} alt={perfil.nombre} />}
      <h1>{perfil.nombre}</h1>
      <p className="rol">{perfil.rol}</p>

      {perfil.semblanza.map((parrafo, i) => (
        <p key={i} className="semblanza">{parrafo}</p>
      ))}

      {perfil.habilidades?.length > 0 && (
        <>
          <h2 className="subtitulo">Habilidades</h2>
          <div className="habilidades">
            {perfil.habilidades.map((h) => (
              <details key={h.area}>
                <summary>{h.area}</summary>
                <p>{h.detalle}</p>
              </details>
            ))}
          </div>
        </>
      )}

      <nav className="enlaces">
        {perfil.enlaces.map((e) => (
          <a key={e.url} href={e.url} target="_blank" rel="noreferrer">
            {e.texto}
          </a>
        ))}
        {perfil.cv && (
          <a href={ruta(perfil.cv)} download>
            CV (PDF)
          </a>
        )}
      </nav>
    </aside>
  )
}

function Tarjeta({ proyecto }) {
  const { titulo, descripcion, tipo, imagen, url, herramientas = [] } = proyecto
  return (
    <a className="tarjeta" href={url} target="_blank" rel="noreferrer">
      <div className="miniatura">
        {imagen ? <img src={ruta(imagen)} alt="" loading="lazy" /> : <span>{tipo}</span>}
      </div>
      <div className="cuerpo">
        <span className="etiqueta">{tipo}</span>
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
        {herramientas.length > 0 && <p className="herramientas">{herramientas.join(' · ')}</p>}
      </div>
    </a>
  )
}

export default function App() {
  const tipos = ['todos', ...new Set(proyectos.map((p) => p.tipo))]
  const [filtro, setFiltro] = useState('todos')
  const visibles = filtro === 'todos' ? proyectos : proyectos.filter((p) => p.tipo === filtro)

  return (
    <div className="layout">
      <Lateral />

      <main>
        <div className="encabezado-proyectos">
          <h2>Proyectos</h2>
          {tipos.length > 2 && (
            <div className="filtros">
              {tipos.map((t) => (
                <button key={t} className={t === filtro ? 'activo' : ''} onClick={() => setFiltro(t)}>
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="rejilla">
          {visibles.map((p) => (
            <Tarjeta key={p.titulo} proyecto={p} />
          ))}
        </div>

        <footer>© {new Date().getFullYear()} {perfil.nombre}</footer>
      </main>
    </div>
  )
}
