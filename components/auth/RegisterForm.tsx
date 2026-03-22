'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import styles from './LoginForm.module.css'

export default function RegisterForm() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.')
      return
    }

    setLoading(true)
    const supabase = createClient()
    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
      },
    })

    if (authError) {
      setError(authError.message || 'Error al registrarte. Intentá de nuevo.')
      setLoading(false)
      return
    }

    setSuccess(true)
    setTimeout(() => {
      router.push('/login')
    }, 2000)
  }

  if (success) {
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
          <h1 className={styles.title}>¡Listo! 🎉</h1>
          <p className={styles.subtitle}>Revisá tu email para confirmar tu cuenta. Redirigiendo al login...</p>
        </div>
      </div>
    )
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

        <h1 className={styles.title}>Crear cuenta 🌿</h1>
        <p className={styles.subtitle}>Unite al viaje y llevá tu itinerario</p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {error && (
            <div className={styles.error} role="alert">
              {error}
            </div>
          )}

          <div className={styles.field}>
            <label htmlFor="name" className={styles.label}>Nombre</label>
            <input
              id="name"
              type="text"
              className={styles.input}
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Tu nombre"
              required
              autoComplete="given-name"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="reg-email" className={styles.label}>Email</label>
            <input
              id="reg-email"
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
            <label htmlFor="reg-password" className={styles.label}>Contraseña</label>
            <input
              id="reg-password"
              type="password"
              className={styles.input}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              required
              autoComplete="new-password"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="confirm-password" className={styles.label}>Confirmar contraseña</label>
            <input
              id="confirm-password"
              type="password"
              className={styles.input}
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="Repetí la contraseña"
              required
              autoComplete="new-password"
            />
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={loading}
          >
            {loading ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        <p className={styles.footer}>
          ¿Ya tenés cuenta?{' '}
          <Link href="/login">Ingresá acá</Link>
        </p>
      </div>
    </div>
  )
}
