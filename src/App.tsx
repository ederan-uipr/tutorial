import { Outlet, Link, NavLink } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'


export default function App(){
return (
<div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
<Navbar />
<main className="container py-6">
<Outlet />
</main>
<Footer />
</div>
)
}
