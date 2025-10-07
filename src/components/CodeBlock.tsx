import { useState } from 'react'

type Props = {
  code: string
  className?: string
  ariaLabel?: string
}

export default function CodeBlock({ code, className = '', ariaLabel = 'Bloque de código' }: Props){
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try{
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }catch{
      // fallback: select text via temp textarea
      const ta = document.createElement('textarea')
      ta.value = code
      document.body.appendChild(ta)
      ta.select()
      try{ document.execCommand('copy') }catch{}
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }
  }

  return (
    <div className={`relative group`}>
      <pre aria-label={ariaLabel} className={`code whitespace-pre-wrap ${className}`}>{code}</pre>
      <button
        aria-label={copied? 'Copiado' : 'Copiar código'}
        onClick={copy}
        className="absolute top-2 right-2 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-slate-50/80 dark:bg-slate-900/60 hover:brightness-110"
      >
        {copied? 'Copiado ✓' : 'Copiar'}
      </button>
    </div>
  )
}

