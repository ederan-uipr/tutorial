import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'

export default function HtmlPage(){
  return (
    <article className="card space-y-4">
      <h1 className="text-2xl font-bold">HTML — Fundamentos</h1>
      <p><strong>HTML</strong> define la estructura del documento: títulos, párrafos, enlaces, imágenes y secciones semánticas.</p>

      <nav aria-label="Tabla de contenidos" className="text-sm bg-slate-900/40 border border-slate-800 rounded-xl p-3">
        <span className="font-semibold">Contenido:</span>
        <ul className="list-disc pl-5 grid md:grid-cols-2 gap-x-6">
          <li><a href="#pagina-minima" className="underline">Página mínima</a></li>
          <li><a href="#textos-enlaces" className="underline">Textos y enlaces</a></li>
          <li><a href="#listas-tablas" className="underline">Listas y tablas</a></li>
          <li><a href="#multimedia" className="underline">Imágenes y video</a></li>
          <li><a href="#formularios" className="underline">Formularios</a></li>
          <li><a href="#semantica" className="underline">Estructura semántica</a></li>
          <li><a href="#head-meta" className="underline">Head y metadatos</a></li>
          <li><a href="#buenas-practicas" className="underline">Buenas prácticas</a></li>
        </ul>
      </nav>

      <h2 id="pagina-minima" className="text-xl font-semibold">Ejemplo: página mínima</h2>
      <CodeBlock code={`<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>Hola Mundo</title>
  <link rel="stylesheet" href="styles.css" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
<body>
  <h1>¡Hola, mundo!</h1>
  <p>Este es mi primer sitio.</p>
</body>
</html>`} />

      <h2 id="textos-enlaces" className="text-xl font-semibold">Textos y enlaces</h2>
      <CodeBlock code={`<h1>Título principal</h1>
<h2>Subtítulo</h2>
<p>Un <strong>párrafo</strong> con <em>énfasis</em> y un <a href="https://example.com" target="_blank" rel="noreferrer">enlace externo</a>.</p>`} />

      <h2 id="listas-tablas" className="text-xl font-semibold">Listas y tablas</h2>
      <CodeBlock code={`<ul>
  <li>Item A</li>
  <li>Item B</li>
</ul>

<ol>
  <li>Paso 1</li>
  <li>Paso 2</li>
</ol>

<table>
  <thead>
    <tr><th>Nombre</th><th>Edad</th></tr>
  </thead>
  <tbody>
    <tr><td>Ada</td><td>36</td></tr>
    <tr><td>Linus</td><td>54</td></tr>
  </tbody>
</table>`} />

      <h2 id="multimedia" className="text-xl font-semibold">Imágenes y video</h2>
      <CodeBlock code={`<img src="/assets/logo.svg" alt="Logotipo del sitio" width="120" />
<video controls width="320">
  <source src="video.mp4" type="video/mp4" />
  Tu navegador no soporta el elemento <video>.
</video>`} />

      <h2 id="formularios" className="text-xl font-semibold">Formularios</h2>
      <CodeBlock code={`<form action="/suscribir" method="post">
  <label for="email">Correo:</label>
  <input id="email" name="email" type="email" required />
  <label for="plan">Plan:</label>
  <select id="plan" name="plan">
    <option>Gratis</option>
    <option>Pro</option>
  </select>
  <button type="submit">Enviar</button>
</form>`} />

      <h2 id="semantica" className="text-xl font-semibold">Estructura semántica</h2>
      <CodeBlock code={`<header>Cabecera</header>
<nav aria-label="Principal">Navegación</nav>
<main>
  <section>
    <article>
      <h2>Artículo</h2>
      <p>Contenido del artículo…</p>
    </article>
  </section>
  <aside>Relacionado</aside>
</main>
<footer>Pie</footer>`} />

      <h2 id="head-meta" className="text-xl font-semibold">Head y metadatos</h2>
      <CodeBlock code={`<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="description" content="Descripción corta de la página" />
  <title>Título de la página</title>
</head>`} />

      <h2 className="text-xl font-semibold">Accesibilidad básica</h2>
      <CodeBlock code={`<!-- Texto alternativo y etiquetas semánticas -->
<img src="logo.png" alt="Logotipo de la escuela" />
<nav aria-label="Navegación principal">...</nav>
<button aria-label="Abrir menú">☰</button>`} />

      <h2 id="buenas-practicas" className="text-xl font-semibold">Buenas prácticas</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Usa etiquetas semánticas; evita divs innecesarios.</li>
        <li>Agrega texto alternativo a las imágenes (<code>alt</code>).</li>
        <li>Vincula <code>label</code> con <code>input</code> mediante <code>for</code> e <code>id</code>.</li>
        <li>Incluye <code>lang</code> y metadatos en el <code>&lt;head&gt;</code>.</li>
      </ul>

      <p className="text-slate-300">Más referencias: <a className="underline" href="https://www.w3schools.com/html/default.asp" target="_blank" rel="noreferrer">W3Schools HTML</a>. ¿Buscas estilos? Revisa la página de <Link to="/css" className="underline text-emerald-400">CSS</Link>.</p>
    </article>
  )
}

