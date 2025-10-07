import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App'
import Intro from './pages/Intro'
import HtmlPage from './pages/HtmlPage'
import CssPage from './pages/CssPage'
import JavaScriptPage from './pages/JavaScriptPage'
import PythonPage from './pages/PythonPage'
import CSharpPage from './pages/CSharpPage'
import Playground from './pages/Playground'
import ExtenderContenido from './pages/ExtenderContenido'
import PythonListas from './pages/PythonListas'
import Quizzes from './pages/Quizzes'
import BlazorWasm from './pages/BlazorWasm'


const router = createBrowserRouter([
{
path: '/',
element: <App />,
children: [
{ index: true, element: <Intro /> },
{ path: 'html', element: <HtmlPage /> },
{ path: 'css', element: <CssPage /> },
{ path: 'javascript', element: <JavaScriptPage /> },
{ path: 'python', element: <PythonPage /> },
{ path: 'csharp', element: <CSharpPage /> },
{ path: 'playground', element: <Playground /> },
{ path: 'guia-extender', element: <ExtenderContenido /> },
{ path: 'python-listas', element: <PythonListas /> },
{ path: 'quizzes', element: <Quizzes /> },
{ path: 'blazor', element: <BlazorWasm /> },
],
},
])


ReactDOM.createRoot(document.getElementById('root')!).render(
<React.StrictMode>
<RouterProvider router={router} />
</React.StrictMode>
)
