export default function BlazorWasm(){
  return (
    <article className="card space-y-4">
      <h1 className="text-2xl font-bold">C# en el navegador (Blazor WebAssembly)</h1>
      <p>
        Esta integración carga una app Blazor WASM generada con .NET 8 dentro de un iframe. Para activarla, compila tu proyecto y copia el resultado de <code>dotnet publish -c Release</code> (carpeta <code>wwwroot</code> o <code>dist</code> de la app) dentro de <code>public/blazor-app/</code> en este proyecto.
      </p>
      <ol className="list-decimal pl-6 space-y-1">
        <li>Instala .NET 8 SDK.</li>
        <li>dotnet new blazorwasm -o BlazorClient</li>
        <li>cd BlazorClient && dotnet publish -c Release</li>
        <li>Copia <em>publish/wwwroot</em> a <code>public/blazor-app</code>.</li>
      </ol>
      <div className="aspect-video w-full border border-slate-700 rounded-xl overflow-hidden">
        <iframe title="Blazor WebAssembly" aria-label="Aplicación Blazor WebAssembly" className="w-full h-full" src="/blazor-app/index.html"></iframe>
      </div>
      <p className="text-slate-400 text-sm">Si ves una página en blanco o 404, aún no se ha copiado el build de Blazor en <code>public/blazor-app</code>.</p>
    </article>
  )
}

