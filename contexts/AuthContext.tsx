'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase, User } from '../lib/supabase'
import { useRouter } from 'next/navigation'

interface AuthContextType {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signInWithId: (studentId: string) => Promise<void>
  signUp: (email: string, password: string, role: string, userData: any) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Get initial session
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        await fetchUserProfile(session.user.id)
      }
      setLoading(false)
    }

    getSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          await fetchUserProfile(session.user.id)
        } else {
          setUser(null)
        }
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const fetchUserProfile = async (userId: string) => {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) {
      console.error('Error fetching user profile:', error)
      return
    }

    setUser(data)
  }

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      throw new Error(error.message)
    }

    if (data.user) {
      await fetchUserProfile(data.user.id)
      router.push('/dashboard')
    }
  }

  const signInWithId = async (studentId: string) => {
    // Check if student ID exists in the students table
    const { data: studentData, error: studentError } = await supabase
      .from('students')
      .select('user_id')
      .eq('student_id', studentId)
      .single()

    if (studentError || !studentData) {
      throw new Error('Student ID not found')
    }

    // Fetch the user profile using the user_id from students table
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', studentData.user_id)
      .single()

    if (userError || !userData) {
      throw new Error('User profile not found')
    }

    // Set the user and redirect to dashboard
    setUser(userData)
    router.push('/dashboard')
  }

  const signUp = async (email: string, password: string, role: string, userData: any) => {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    })

    if (authError) {
      throw new Error(authError.message)
    }

    if (authData.user) {
      // Create user profile in users table
      const { error: profileError } = await supabase
        .from('users')
        .insert([
          {
            id: authData.user.id,
            email,
            role,
            ...userData,
          },
        ])

      if (profileError) {
        throw new Error(profileError.message)
      }

      // Create role-specific profile
      if (role === 'student') {
        const { error: studentError } = await supabase
          .from('students')
          .insert([
            {
              user_id: authData.user.id,
              first_name: userData.first_name,
              last_name: userData.last_name,
            },
          ])

        if (studentError) {
          console.error('Error creating student profile:', studentError)
        }
      } else if (role === 'teacher') {
        const { error: teacherError } = await supabase
          .from('teachers')
          .insert([
            {
              user_id: authData.user.id,
              first_name: userData.first_name,
              last_name: userData.last_name,
            },
          ])

        if (teacherError) {
          console.error('Error creating teacher profile:', teacherError)
        }
      }

      await fetchUserProfile(authData.user.id)
      router.push('/dashboard')
    }
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) {
      throw new Error(error.message)
    }
    setUser(null)
    router.push('/login')
  }

  const value = {
    user,
    loading,
    signIn,
    signInWithId,
    signUp,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
