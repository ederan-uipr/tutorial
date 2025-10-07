import { Link } from 'react-router-dom'

const ejemplo = `# Listas en Python: creación y operaciones
frutas = ["manzana", "pera", "uva"]
frutas.append("kiwi")        # Agregar
frutas.remove("pera")        # Eliminar primera coincidencia
frutas.sort()                # Ordenar in-place

# Slices
primeras_dos = frutas[:2]
ultimas_dos = frutas[-2:]

# Comprensiones de listas
longitudes = [len(f) for f in frutas]
print("frutas:", frutas)
print("primeras_dos:", primeras_dos)
print("ultimas_dos:", ultimas_dos)
print("longitudes:", longitudes)
`

export default function PythonListas(){
  const url = `/playground?tab=py&code=${encodeURIComponent(ejemplo)}`
  return (
    <article className="card space-y-4">
      <h1 className="text-2xl font-bold">Python — Listas</h1>
      <p>Las listas son colecciones ordenadas y mutables. Permiten agregar, eliminar, ordenar y rebanar elementos, además de construir nuevas listas con comprensiones.</p>

      <h2 className="text-xl font-semibold">Ejemplo</h2>
      <pre className="code whitespace-pre-wrap">{ejemplo}</pre>
      <div className="flex gap-2">
        <Link to={url} className="btn" aria-label="Abrir ejemplo de listas en el Playground">▶ Abrir en Playground</Link>
        <Link to="/python" className="px-3 py-2 rounded-xl border border-slate-700">← Volver a Python</Link>
      </div>
    </article>
  )
}

