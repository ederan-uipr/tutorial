import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
type FirebaseApp = any
type Firestore = any

let app: FirebaseApp | null = null
let db: Firestore | null = null

const cfg = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export function getFirebase() {
  // Require at least apiKey and projectId to proceed
  if (!cfg.apiKey || !cfg.projectId) return { app: null as FirebaseApp | null, db: null as Firestore | null }
  if (!app) {
    app = initializeApp(cfg as any)
  }
  if (!db) {
    db = getFirestore(app)
  }
  return { app, db }
}
