export default function PythonPage(){
return (
<article className="card space-y-4">
<h1 className="text-2xl font-bold">Python — Fundamentos</h1>
<p><strong>Python</strong> se destaca por su sintaxis legible y una amplia biblioteca estándar. Es ideal para aprender lógica, estructuras de datos y algoritmos.</p>


<h2 className="text-xl font-semibold">Tipos y control de flujo</h2>
<pre className="code whitespace-pre-wrap">{`nombre = "Frida"
edades = [18, 21, 30]

def es_adulto(edad):
    if edad >= 18:
        return True
    return False

for e in edades:
    print(e, "adulto?", es_adulto(e))`}</pre>
<p className="text-emerald-300">¿Quieres probarlo? <a className="underline" href={`/playground?tab=py&code=${encodeURIComponent(`nombre = "Frida"\nedades = [18, 21, 30]\n\ndef es_adulto(edad):\n    if edad >= 18:\n        return True\n    return False\n\nfor e in edades:\n    print(e, "adulto?", es_adulto(e))`)}`}>Abrir en el Playground</a>.</p>


<h2 className="text-xl font-semibold">Funciones y módulos</h2>
<pre className="code whitespace-pre-wrap">{`import math

def hipotenusa(a, b):
    return math.sqrt(a*a + b*b)

print(hipotenusa(3, 4))  # 5.0`}</pre>

<p className="text-emerald-300">Más: explora <a className="underline" href="/python-listas">Listas en Python</a> o abre el <a className="underline" href="/playground?tab=py">Playground</a>.</p>
</article>
)
}
