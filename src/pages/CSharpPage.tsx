export default function CSharpPage(){
return (
<article className="card space-y-4">
<h1 className="text-2xl font-bold">C# — Conceptos clave</h1>
<p><strong>C#</strong> es moderno, tipado y orientado a objetos; se usa para aplicaciones de escritorio, web (ASP.NET), juegos (Unity) y servicios.</p>


<h2 className="text-xl font-semibold">Programa básico</h2>
<pre className="code whitespace-pre-wrap">{`using System;
class Program{
static void Main(){
Console.WriteLine("Hola, C#");
int suma = Suma(3,5);
Console.WriteLine($"3 + 5 = {suma}");
}
static int Suma(int a,int b)=>a+b;
}`}</pre>


<h2 className="text-xl font-semibold">Clases y objetos</h2>
<pre className="code whitespace-pre-wrap">{`public class Persona{
public string Nombre { get; set; }
public int Edad { get; set; }
public bool EsMayorDeEdad() => Edad >= 18;
}`}</pre>


<div className="text-sm text-slate-300">
<p><strong>Ejecutar C#:</strong> usa <a className="underline" href="https://dotnetfiddle.net/" target="_blank" rel="noreferrer">.NET Fiddle</a> o <a className="underline" href="https://learn.microsoft.com/dotnet/csharp/tour-of-csharp/tutorials/" target="_blank" rel="noreferrer">Try .NET</a>.</p>
<p className="mt-2">Avanzado: C# nativo en navegador con runtime WASM de .NET 8 y <em>Blazor WebAssembly/Interactive</em> requiere un proyecto .NET y pipeline de build aparte. Si te interesa, puedo preparar el esqueleto para integrarlo.</p>
<p className="mt-2"><a className="underline text-emerald-400" href="/blazor">Abrir demo de Blazor WASM (iframe)</a></p>
</div>
</article>
)
}
