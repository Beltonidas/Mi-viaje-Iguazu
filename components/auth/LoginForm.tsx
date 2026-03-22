'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import styles from './LoginForm.module.css'

export default function LoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const supabase = createClient()
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      setError('Email o contraseña incorrectos. Intentá de nuevo.')
      setLoading(false)
      return
    }

    router.push('/')
    router.refresh()
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logoMark}>
          <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M14 3C9 3 5 7.5 5 12c0 5.5 5 10 9 13 4-3 9-7.5 9-13 0-4.5-4-9-9-9z" fill="#52B788" opacity="0.9"/>
            <path d="M14 3C14 3 14 10 14 25" stroke="#1E3D2A" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M10 10C10 10 11 8 14 9" stroke="#1E3D2A" strokeWidth="1.2" strokeLinecap="round"/>
            <path d="M18 13C18 13 16 11 14 13" stroke="#1E3D2A" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          <span>Mi Viaje <em>Iguazú</em></span>
        </div>

        <h1 className={styles.title}>Bienvenido 👋</h1>
        <p className={styles.subtitle}>Ingresá para ver tu itinerario</p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {error && (
            <div className={styles.error} role="alert">
              {error}
            </div>
          )}

          <div className={styles.field}>
            <label htmlFor="email" className={styles.label}>Email</label>
            <input
              id="email"
              type="email"
              className={styles.input}
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
              autoComplete="email"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password" className={styles.label}>Contraseña</label>
            <input
              id="password"
              type="password"
              className={styles.input}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={loading}
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        <p className={styles.footer}>
          ¿No tenés cuenta?{' '}
          <Link href="/register">Registrate acá</Link>
        </p>
      </div>
    </div>
  )
}
