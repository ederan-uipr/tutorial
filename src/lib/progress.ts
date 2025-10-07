import { doc, getDoc, setDoc } from 'firebase/firestore'
import { getFirebase } from './firebase'

const LS_KEY = 'quiz_device_id'

function getDeviceId(): string {
  let id = localStorage.getItem(LS_KEY)
  if (!id) {
    id = crypto.getRandomValues(new Uint32Array(4)).join('-')
    localStorage.setItem(LS_KEY, id)
  }
  return id
}

export async function saveProgress(quizId: string, data: any) {
  const { db } = getFirebase()
  const device = getDeviceId()
  if (db) {
    const ref = doc(db, 'progress', `${device}__${quizId}`)
    await setDoc(ref, { device, quizId, data, updatedAt: Date.now() }, { merge: true })
  } else {
    localStorage.setItem(`progress:${quizId}`, JSON.stringify({ device, data, updatedAt: Date.now() }))
  }
}

export async function loadProgress<T = any>(quizId: string): Promise<T | null> {
  const { db } = getFirebase()
  const device = getDeviceId()
  if (db) {
    const ref = doc(db, 'progress', `${device}__${quizId}`)
    const snap = await getDoc(ref)
    if (snap.exists()) return (snap.data().data as T) ?? null
    return null
  }
  const raw = localStorage.getItem(`progress:${quizId}`)
  return raw ? (JSON.parse(raw).data as T) : null
}

