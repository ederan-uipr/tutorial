import { Link } from 'react-router-dom'

export default function ExtenderContenido(){
  return (
    <article className="card space-y-4">
      <h1 className="text-2xl font-bold">Cómo extender el contenido</h1>
      <p>Guía breve de buenas prácticas para crear nuevas lecciones y mantener calidad, accesibilidad y rendimiento.</p>

      <h2 className="text-xl font-semibold">Estructura y estilo</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Usa títulos claros y una idea por sección.</li>
        <li>Incluye un ejemplo mínimo funcional por concepto.</li>
        <li>Prefiere frases cortas y vocabulario consistente.</li>
        <li>Resalta términos clave con <strong>&lt;strong&gt;</strong> y usa listas para pasos.</li>
      </ul>

      <h2 className="text-xl font-semibold">Accesibilidad</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Agrega <code>aria-label</code> a botones y enlaces de acción.</li>
        <li>Para salidas de consola, usa <code>role="status"</code> y <code>aria-live="polite"</code>.</li>
        <li>Mantén buen contraste (fondos oscuros con texto claro).</li>
        <li>Evita comunicar información solo por color.</li>
      </ul>

      <h2 className="text-xl font-semibold">Rendimiento</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Optimiza imágenes (SVG o PNG comprimido) y evita assets pesados.</li>
        <li>Usa <code>&lt;link rel="preconnect"&gt;</code> para CDNs que consumas.</li>
        <li>Evita bloques gigantes de código: enfoca y enlaza a material adicional.</li>
      </ul>

      <h2 className="text-xl font-semibold">Más lecciones</h2>
      <p>Crea un archivo en <code>src/pages/</code> como <code>PythonListas.tsx</code> o <code>JavaScriptArrays.tsx</code>. Luego, registra la ruta en <code>src/main.tsx</code> y enlázala desde la página principal o la sección del lenguaje.</p>

      <h2 className="text-xl font-semibold">Ejemplos ejecutables</h2>
      <p>Pega el ejemplo en el <Link className="text-emerald-400 underline" to="/playground">Playground</Link> para que tus estudiantes lo prueben. También puedes enlazar con parámetros, por ejemplo: <code>/playground?tab=py&amp;code=...</code>.</p>

      <h2 className="text-xl font-semibold">C# nativo en navegador</h2>
      <p>Es posible integrar el runtime WASM de .NET 8 vía Blazor WebAssembly/Interactive, pero requiere un proyecto .NET y un flujo de build adicional. Si quieres, puedo preparar el esqueleto y la configuración para alojarlo junto a esta app.</p>

      <h2 className="text-xl font-semibold">Recursos recomendados</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li><a className="underline" href="https://code.org/en-US" target="_blank" rel="noreferrer">Code.org</a> — introducción interactiva a la programación.</li>
        <li><a className="underline" href="http://www.w3schools.com/" target="_blank" rel="noreferrer">W3Schools</a> — referencias rápidas de HTML/CSS/JS.</li>
        <li><a className="underline" href="https://ocw.mit.edu/collections/introductory-programming/" target="_blank" rel="noreferrer">MIT OCW</a> — cursos introductorios gratuitos.</li>
        <li><a className="underline" href="https://codigonautas.com/" target="_blank" rel="noreferrer">Codigonautas</a> — tutoriales en español.</li>
        <li><a className="underline" href="https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/tutorials/" target="_blank" rel="noreferrer">Tour of C#</a> — guías y tutoriales oficiales.</li>
      </ul>
    </article>
  )
}
