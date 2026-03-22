'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'
import styles from './AppHeader.module.css'

interface AppHeaderProps {
  user: User | null
}

export default function AppHeader({ user }: AppHeaderProps) {
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  const getInitial = () => {
    if (!user) return '?'
    const name =
      (user.user_metadata?.name as string) ||
      user.email ||
      ''
    return name.charAt(0).toUpperCase()
  }

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <svg className={styles.logoIcon} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M14 3C9 3 5 7.5 5 12c0 5.5 5 10 9 13 4-3 9-7.5 9-13 0-4.5-4-9-9-9z" fill="#52B788" opacity="0.9"/>
          <path d="M14 3C14 3 14 10 14 25" stroke="#1E3D2A" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M10 10C10 10 11 8 14 9" stroke="#1E3D2A" strokeWidth="1.2" strokeLinecap="round"/>
          <path d="M18 13C18 13 16 11 14 13" stroke="#1E3D2A" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
        <span className={styles.logoText}>
          Mi Viaje <span>Iguazú</span>
        </span>
      </div>

      {user && (
        <div className={styles.userSection}>
          <div className={styles.avatar} role="img" aria-label="Avatar del usuario">
            {getInitial()}
          </div>
          <button
            className={styles.logoutBtn}
            onClick={handleLogout}
            aria-label="Cerrar sesión"
          >
            Salir
          </button>
        </div>
      )}
    </header>
  )
}
