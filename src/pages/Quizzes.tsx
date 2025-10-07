import { useEffect, useState } from 'react'
import { loadProgress, saveProgress } from '../lib/progress'

type Q = { id: string; text: string; options: string[]; answer: number; hint?: string }

const sampleQuiz: Q[] = [
  { id: 'q1', text: '¿Qué imprime console.log(2 + 2)?', options: ['22', '4', '2+2'], answer: 1 },
  { id: 'q2', text: '¿Qué método agrega al final de una lista en Python?', options: ['append', 'push', 'addLast'], answer: 0 },
  { id: 'q3', text: '¿Cuál es el operador de interpolación en C#?', options: ['${}', 'format()', '$"..."'], answer: 2 },
]

const QUIZ_ID = 'intro-mix-v1'

export default function Quizzes(){
  const [answers, setAnswers] = useState<number[]>(Array(sampleQuiz.length).fill(-1))
  const [score, setScore] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const correct = sampleQuiz.reduce((acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0), 0)

  useEffect(() => {
    (async () => {
      const stored = await loadProgress<number[]>(QUIZ_ID)
      if (stored && Array.isArray(stored) && stored.length === sampleQuiz.length) {
        setAnswers(stored)
        setScore(stored.reduce((acc, ans, i) => acc + (ans === sampleQuiz[i].answer ? 1 : 0), 0))
      }
      setLoading(false)
    })()
  }, [])

  const submit = async () => {
    await saveProgress(QUIZ_ID, answers)
    setScore(correct)
  }

  if (loading) return <div className="card">Cargando…</div>

  return (
    <article className="card space-y-4">
      <h1 className="text-2xl font-bold">Quizzes y Progreso</h1>
      <p>Responde y guarda tu progreso. Si configuraste Firestore, se sincroniza; de lo contrario, se guarda localmente.</p>

      {sampleQuiz.map((q, idx) => (
        <div key={q.id} className="space-y-2">
          <h3 className="font-semibold">{idx+1}. {q.text}</h3>
          <div className="flex flex-col gap-2">
            {q.options.map((opt, i) => (
              <label key={i} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name={`q-${idx}`}
                  aria-label={`Pregunta ${idx+1} opción ${i+1}`}
                  checked={answers[idx] === i}
                  onChange={() => setAnswers(a => { const b=[...a]; b[idx]=i; return b })}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>
      ))}

      <div className="flex items-center gap-3">
        <button className="btn" aria-label="Guardar progreso" onClick={submit}>💾 Guardar progreso</button>
        {score !== null && (
          <span role="status" aria-live="polite" className="text-emerald-300">Puntaje: {score}/{sampleQuiz.length}</span>
        )}
      </div>
    </article>
  )
}

