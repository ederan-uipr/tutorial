import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'

export default function CssPage(){
  return (
    <article className="card space-y-4">
      <h1 className="text-2xl font-bold">CSS — Fundamentos</h1>
      <p><strong>CSS</strong> aplica estilos: colores, tamaños, tipografías y distribución para presentar mejor el contenido.</p>

      <nav aria-label="Tabla de contenidos" className="text-sm bg-slate-900/40 border border-slate-800 rounded-xl p-3">
        <span className="font-semibold">Contenido:</span>
        <ul className="list-disc pl-5 grid md:grid-cols-2 gap-x-6">
          <li><a href="#selectores" className="underline">Selectores básicos</a></li>
          <li><a href="#tipografias-colores" className="underline">Tipografías y colores</a></li>
          <li><a href="#modelo-caja" className="underline">Modelo de caja</a></li>
          <li><a href="#flexbox" className="underline">Flexbox</a></li>
          <li><a href="#grid" className="underline">Grid</a></li>
          <li><a href="#media-queries" className="underline">Media queries</a></li>
          <li><a href="#buenas-practicas" className="underline">Buenas prácticas</a></li>
        </ul>
      </nav>

      <h2 id="selectores" className="text-xl font-semibold">Selectores básicos</h2>
      <CodeBlock code={`/* elemento, clase y id */
h1 { color: #0ea5e9; }
.destacado { background:#fef08a; }
#principal { padding: 12px; }
/* descendiente y pseudo-clases */
nav a:hover { text-decoration: underline; }
input:focus { outline: 2px solid #0ea5e9; }`} />

      <h2 id="tipografias-colores" className="text-xl font-semibold">Tipografías y colores</h2>
      <CodeBlock code={`body { font-family: system-ui, sans-serif; color: #222; }
h1 { font-size: 2rem; color: #0ea5e9; }
p { line-height: 1.6; }
/* Variables CSS */
:root{ --brand:#10b981; }
.btn{ background: var(--brand); color:#0b1220; }`} />

      <h2 id="modelo-caja" className="text-xl font-semibold">Modelo de caja</h2>
      <CodeBlock code={`.caja{
  display:block; width: 260px;
  margin: 12px; padding: 12px; border:1px solid #e5e7eb;
}`} />

      <h2 id="flexbox" className="text-xl font-semibold">Flexbox</h2>
      <CodeBlock code={`.fila{ display:flex; gap:12px; }
.item{ flex:1; }`} />

      <h2 id="grid" className="text-xl font-semibold">Grid</h2>
      <CodeBlock code={`.grid{
  display:grid; gap:12px;
  grid-template-columns: repeat(auto-fit, minmax(220px,1fr));
}`} />

      <h2 id="media-queries" className="text-xl font-semibold">Media queries (responsive)</h2>
      <CodeBlock code={`@media (max-width: 640px){
  .sidebar{ display:none; }
}`} />

      <h2 id="buenas-practicas" className="text-xl font-semibold">Buenas prácticas</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Nombre clases por intención (<code>.boton-primary</code>) y evita IDs para estilos globales.</li>
        <li>Reutiliza variables y utilidades; agrupa reglas relacionadas.</li>
        <li>Prefiere Flexbox y Grid para layout; evita posiciones absolutas innecesarias.</li>
        <li>Cuida el contraste y los estados <code>:focus</code> para accesibilidad.</li>
      </ul>

      <p className="text-slate-300">Más referencias: <a className="underline" href="https://www.w3schools.com/css/default.asp" target="_blank" rel="noreferrer">W3Schools CSS</a>. Si necesitas estructura semántica, visita <Link to="/html" className="underline text-emerald-400">HTML</Link>.</p>
    </article>
  )
}

