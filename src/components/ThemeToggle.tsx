import { useEffect, useState } from 'react'

const KEY = 'theme' // 'dark' | 'light' | 'system'

function applyTheme(next: 'dark' | 'light'){
  const root = document.documentElement
  if (next === 'dark') root.classList.add('dark')
  else root.classList.remove('dark')
}

export default function ThemeToggle(){
  const [mode, setMode] = useState<'dark'|'light'|'system'>(() => (localStorage.getItem(KEY) as any) || 'system')

  useEffect(() => {
    if (mode === 'system'){
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      applyTheme(prefersDark ? 'dark' : 'light')
    } else {
      applyTheme(mode)
    }
    localStorage.setItem(KEY, mode)
  }, [mode])

  return (
    <div className="ml-2 inline-flex items-center gap-1">
      <button aria-label="Tema claro" className="px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700" onClick={()=>setMode('light')}>🌞</button>
      <button aria-label="Tema oscuro" className="px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700" onClick={()=>setMode('dark')}>🌙</button>
      <button aria-label="Seguir sistema" className="px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700" onClick={()=>setMode('system')}>🖥️</button>
    </div>
  )
}
