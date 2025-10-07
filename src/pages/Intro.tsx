import { Link } from 'react-router-dom'


export default function Intro(){
return (
<section className="space-y-4">
<div className="card">
<h1 className="text-3xl font-bold">Bienvenido/a a <span className="text-emerald-400">Aprende Código</span></h1>
<p>Aprende <strong>HTML, CSS, JavaScript, Python y C#</strong> con explicaciones directas y ejemplos listos para ejecutar.</p>
<p>¿Listo para practicar? Abre el <Link className="text-emerald-400 underline" to="/playground">Playground</Link> y ejecuta tu código en el navegador.</p>
</div>
<div className="grid md:grid-cols-3 gap-3">
<div className="card"><h3 className="font-semibold mb-1">HTML</h3><p>Estructura semántica: títulos, párrafos, enlaces e imágenes.</p><div className="flex gap-2"><Link to="/html" className="btn mt-2">Ir</Link><Link to="/css" className="px-3 py-2 rounded-xl border border-slate-700 mt-2">Ver CSS</Link></div></div>
<div className="card"><h3 className="font-semibold mb-1">JavaScript</h3><p>Variables, arrays, DOM, eventos y fetch.</p><Link to="/javascript" className="btn mt-2">Ir</Link></div>
<div className="card"><h3 className="font-semibold mb-1">Python</h3><p>Sintaxis legible, colecciones y control de flujo.</p><Link to="/python" className="btn mt-2">Ir</Link></div>
</div>
<div className="grid md:grid-cols-3 gap-3">
<div className="card"><h3 className="font-semibold mb-1">C#</h3><p>Tipos, clases y colecciones modernas.</p><Link to="/csharp" className="btn mt-2">Ir</Link></div>
<div className="card"><h3 className="font-semibold mb-1">Playground</h3><p>Ejecuta JS y Python; C# con .NET Fiddle.</p><Link to="/playground" className="btn mt-2">Abrir ▶</Link></div>
<div className="card"><h3 className="font-semibold mb-1">Consejos</h3><p>Buenas prácticas para extender contenido, accesibilidad y rendimiento.</p><Link to="/guia-extender" className="btn mt-2">Abrir</Link></div>
</div>

<div className="card">
  <h3 className="font-semibold mb-2">Más lecciones</h3>
  <p>Explora material adicional creado como nuevas páginas:</p>
  <ul className="list-disc pl-6 mt-2 space-y-1">
    <li><Link to="/python-listas" className="text-emerald-400 underline">Python — Listas</Link></li>
  </ul>
</div>
</section>
)
}
