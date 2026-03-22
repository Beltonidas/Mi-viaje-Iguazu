import RegisterForm from '@/components/auth/RegisterForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Registrarse · Mi Viaje Iguazú',
}

export default function RegisterPage() {
  return <RegisterForm />
}
