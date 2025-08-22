'use client'

import { useAuth } from '../../contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && user) {
      // Redirect based on user role
      switch (user.role) {
        case 'student':
          router.push('/dashboard/student')
          break
        case 'teacher':
          router.push('/dashboard/teacher')
          break
        case 'admin':
          router.push('/dashboard/admin')
          break
        case 'parent':
          router.push('/dashboard/parent')
          break
        default:
          router.push('/login')
      }
    } else if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Redirecting to your dashboard...</p>
      </div>
    </div>
  )
}
