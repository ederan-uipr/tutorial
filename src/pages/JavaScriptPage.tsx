export default function JavaScriptPage(){
return (
<article className="card space-y-4">
<h1 className="text-2xl font-bold">JavaScript — Lo esencial</h1>
<p><strong>JavaScript</strong> agrega interacción al navegador: responde a eventos, manipula el DOM y consulta APIs.</p>

<h2 className="text-xl font-semibold">Variables y funciones</h2>
<pre className="code whitespace-pre-wrap">{`const nombre = "Ada";
let contador = 0;
function saluda(persona){ return \`Hola, ${'${'}persona${'}'}!\`; }
console.log(saluda(nombre));`}</pre>

<h2 className="text-xl font-semibold">Arrays y objetos</h2>
<pre className="code whitespace-pre-wrap">{`const nums = [1,2,3,4,5];
const pares = nums.filter(n => n % 2 === 0);
const doble = nums.map(n => n*2);
const persona = { nombre: "Ada", ciudad: "Londres" };
console.log({ pares, doble, ...persona });`}</pre>

<h2 className="text-xl font-semibold">Manipular el DOM</h2>
<pre className="code whitespace-pre-wrap">{`const btn = document.querySelector('#miBoton');
const salida = document.querySelector('#salida');
btn.addEventListener('click', () => { salida.textContent = '¡Clic!'; });`}</pre>

<p className="text-emerald-300">Ejecuta y modifica estos ejemplos en el <a className="underline" href={`/playground?tab=js&code=${encodeURIComponent("const nums = [1,2,3,4,5];\nconst pares = nums.filter(n => n % 2 === 0);\nconst doble = nums.map(n => n*2);\nconsole.log({ pares, doble });")}`}>Playground</a> (pestaña JavaScript).</p>
</article>
)
}
