import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

declare global {
  interface Window {
    loadPyodide?: (opts?: any) => Promise<any>
  }
}

export default function Playground(){
  const location = useLocation()
  const qp = useMemo(() => new URLSearchParams(location.search), [location.search])
  const initialTab = (qp.get('tab') as 'js'|'py'|'cs') || 'js'
  const initialCode = qp.get('code') ? decodeURIComponent(qp.get('code')!) : ''
  // Tabs
  const [tab, setTab] = useState<'js' | 'py' | 'cs'>(initialTab)

  // JS state
  const jsInputRef = useRef<HTMLTextAreaElement>(null)
  const [jsConsole, setJsConsole] = useState('')
  const runJs = () => {
    setJsConsole('')
    const code = jsInputRef.current?.value ?? ''
    let buffer = ''
    const originalLog = console.log
    try {
      console.log = (...args: any[]) => {
        buffer += args.map((a) => (typeof a === 'string' ? a : JSON.stringify(a))).join(' ') + '\n'
      }
      // eslint-disable-next-line no-new-func
      new Function(code)()
    } catch (e: any) {
      buffer += `Error: ${e?.message ?? String(e)}`
    } finally {
      console.log = originalLog
      setJsConsole(buffer.trim())
    }
  }

  // Python (Pyodide) state
  const pyInputRef = useRef<HTMLTextAreaElement>(null)
  const [pyConsole, setPyConsole] = useState('')
  const [pyReady, setPyReady] = useState(false)
  const pyodideRef = useRef<any>(null)

  useEffect(() => {
    let cancelled = false
    const ensurePyodide = async () => {
      try {
        if (!window.loadPyodide) {
          const s = document.createElement('script')
          s.src = 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js'
          s.async = true
          s.onload = async () => {
            if (cancelled) return
            try {
              pyodideRef.current = await window.loadPyodide!({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full' })
              if (!cancelled) setPyReady(true)
            } catch {
              /* ignore load errors at runtime */
            }
          }
          document.body.appendChild(s)
        } else {
          pyodideRef.current = await window.loadPyodide!({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full' })
          if (!cancelled) setPyReady(true)
        }
      } catch {
        /* ignore */
      }
    }
    ensurePyodide()
    return () => { cancelled = true }
  }, [])

  const runPy = async () => {
    setPyConsole('')
    if (!pyodideRef.current) {
      setPyConsole('Pyodide no está listo.')
      return
    }
    try {
      const code = pyInputRef.current?.value ?? ''
      pyodideRef.current.runPython(`
import sys, io
_stdout = sys.stdout
sys.stdout = io.StringIO()
`)
      pyodideRef.current.runPython(code)
      const out = pyodideRef.current.runPython('sys.stdout.getvalue()')
      pyodideRef.current.runPython('sys.stdout = _stdout')
      setPyConsole(String(out || '').trim())
    } catch (e: any) {
      setPyConsole(`Error: ${e?.message ?? String(e)}`)
    }
  }

  // C# helpers
  const csInputRef = useRef<HTMLTextAreaElement>(null)
  const openFiddle = async () => {
    try {
      await navigator.clipboard.writeText(csInputRef.current?.value ?? '')
    } catch {
      /* ignore copy errors */
    }
    window.open('https://dotnetfiddle.net/', '_blank', 'noopener')
  }

  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-bold">Playground</h1>
      <div className="flex gap-2">
        <button aria-label="Cambiar a JavaScript" onClick={()=>setTab('js')} className={`px-3 py-2 rounded-xl border ${tab==='js'?'bg-slate-900 border-slate-700':'border-slate-800'}`}>JavaScript</button>
        <button aria-label="Cambiar a Python" onClick={()=>setTab('py')} className={`px-3 py-2 rounded-xl border ${tab==='py'?'bg-slate-900 border-slate-700':'border-slate-800'}`}>Python</button>
        <button aria-label="Cambiar a C#" onClick={()=>setTab('cs')} className={`px-3 py-2 rounded-xl border ${tab==='cs'?'bg-slate-900 border-slate-700':'border-slate-800'}`}>C#</button>
      </div>

      {/* JS */}
      {tab==='js' && (
        <div className="card space-y-3">
          <textarea ref={jsInputRef} aria-label="Editor de JavaScript" defaultValue={initialTab==='js' && initialCode ? initialCode : `// Escribe JS aquí\nconsole.log('Hola desde JS')\nconst nombre='Linus'\nconsole.log('Hola, '+nombre)`} className="w-full min-h-[220px] bg-slate-900 border border-slate-700 rounded-xl p-3 font-mono" />
          <div className="flex gap-2 items-center">
            <button aria-label="Ejecutar código JavaScript" onClick={runJs} className="btn">▶ Ejecutar JS</button>
            <button aria-label="Limpiar consola de JavaScript" onClick={()=>setJsConsole('')} className="px-3 py-2 rounded-xl border border-slate-700">🧹 Limpiar</button>
          </div>
          <pre role="status" aria-live="polite" className="code whitespace-pre-wrap min-h-[120px]">{jsConsole}</pre>
        </div>
      )}

      {/* Python */}
      {tab==='py' && (
        <div className="card space-y-3">
          <textarea ref={pyInputRef} aria-label="Editor de Python" defaultValue={initialTab==='py' && initialCode ? initialCode : `# Escribe Python aquí\nprint('Hola desde Python')\nfor i in range(3):\n  print('Contador:', i)`} className="w-full min-h-[220px] bg-slate-900 border border-slate-700 rounded-xl p-3 font-mono" />
          <div className="flex gap-2 items-center text-sm">
            <button aria-label="Ejecutar código Python" onClick={runPy} className="btn">▶ Ejecutar Python</button>
            <span className="text-slate-400">{pyReady? 'Pyodide listo ✓':'Cargando Pyodide…'}</span>
            <button aria-label="Limpiar consola de Python" onClick={()=>setPyConsole('')} className="px-3 py-2 rounded-xl border border-slate-700">🧹 Limpiar</button>
          </div>
          <pre role="status" aria-live="polite" className="code whitespace-pre-wrap min-h-[120px]">{pyConsole}</pre>
        </div>
      )}

      {/* C# */}
      {tab==='cs' && (
        <div className="card space-y-3">
          <textarea ref={csInputRef} aria-label="Editor de C#" defaultValue={initialTab==='cs' && initialCode ? initialCode : `// C# — copia/abre en .NET Fiddle\nusing System;\npublic class Program {\n  public static void Main(){\n    Console.WriteLine("Hola desde C#");\n    Console.WriteLine(3+5);\n  }\n}`} className="w-full min-h-[220px] bg-slate-900 border border-slate-700 rounded-xl p-3 font-mono" />
          <div className="flex gap-2 items-center text-sm">
            <button onClick={openFiddle} className="btn">↗ Abrir en .NET Fiddle</button>
            <button onClick={async()=>{ try { await navigator.clipboard.writeText(csInputRef.current?.value ?? '') } catch {} }} className="px-3 py-2 rounded-xl border border-slate-700">📋 Copiar</button>
            <span className="text-slate-400">La ejecución nativa de C# en navegador requiere WASM/Blazor.</span>
          </div>
          <pre className="code whitespace-pre-wrap text-slate-400">La ejecución se realiza en .NET Fiddle o Try .NET.</pre>
        </div>
      )}
    </section>
  )
}
