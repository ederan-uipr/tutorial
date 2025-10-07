import { NavLink, Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'


const link = 'px-3 py-2 rounded-xl text-slate-300 hover:bg-slate-900'
const active = 'bg-slate-900 text-white'


export default function Navbar(){
return (
<header className="sticky top-0 z-10 backdrop-blur border-b border-slate-800 bg-slate-950/80">
<div className="container flex items-center justify-between py-2">
<Link to="/" className="flex items-center gap-2">
<img src="/assets/logo.svg" alt="Aprende Código" className="h-8" />
</Link>
<nav className="flex gap-1 flex-wrap items-center" aria-label="Navegación principal">
<NavLink to="/" end className={({isActive}) => `${link} ${isActive?active:''}`}>Inicio</NavLink>
<NavLink to="/html" className={({isActive}) => `${link} ${isActive?active:''}`}>HTML</NavLink>
<NavLink to="/css" className={({isActive}) => `${link} ${isActive?active:''}`}>CSS</NavLink>
<NavLink to="/javascript" className={({isActive}) => `${link} ${isActive?active:''}`}>JavaScript</NavLink>
<NavLink to="/python" className={({isActive}) => `${link} ${isActive?active:''}`}>Python</NavLink>
<NavLink to="/csharp" className={({isActive}) => `${link} ${isActive?active:''}`}>C#</NavLink>
<NavLink to="/playground" className={({isActive}) => `ml-1 ${link} ${isActive?active:''}`}>Playground ▶</NavLink>
<NavLink to="/quizzes" className={({isActive}) => `${link} ${isActive?active:''}`}>Quizzes</NavLink>
<ThemeToggle />
</nav>
</div>
</header>
)
}
