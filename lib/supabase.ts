import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database tables
export interface User {
  id: string
  email: string
  role: 'student' | 'teacher' | 'admin' | 'parent'
  created_at: string
  updated_at: string
}

export interface Student {
  id: string
  user_id: string
  first_name: string
  last_name: string
  date_of_birth?: string
  phone_number?: string
  address?: string
  created_at: string
  updated_at: string
}

export interface Teacher {
  id: string
  user_id: string
  first_name: string
  last_name: string
  specialization?: string
  phone_number?: string
  created_at: string
  updated_at: string
}

export interface Course {
  id: string
  teacher_id: string
  title: string
  description: string
  price: number
  duration: number
  level: 'beginner' | 'intermediate' | 'advanced'
  is_published: boolean
  created_at: string
  updated_at: string
}

export interface Exam {
  id: string
  course_id: string
  title: string
  description: string
  duration: number
  total_questions: number
  passing_score: number
  is_published: boolean
  created_at: string
  updated_at: string
}

export interface Question {
  id: string
  exam_id: string
  question_text: string
  question_type: 'multiple_choice' | 'true_false' | 'short_answer'
  points: number
  created_at: string
  updated_at: string
}

export interface Choice {
  id: string
  question_id: string
  choice_text: string
  is_correct: boolean
  created_at: string
  updated_at: string
}

export interface StudentExamAttempt {
  id: string
  student_id: string
  exam_id: string
  started_at: string
  completed_at?: string
  score?: number
  status: 'in_progress' | 'completed' | 'graded'
  created_at: string
  updated_at: string
}

export interface StudentAnswer {
  id: string
  attempt_id: string
  question_id: string
  choice_id?: string
  answer_text?: string
  is_correct?: boolean
  points_earned: number
  created_at: string
  updated_at: string
}

export interface StudentActivity {
  id: string
  student_id: string
  activity_type: 'login' | 'course_view' | 'video_watch' | 'exam_start' | 'exam_complete'
  description: string
  metadata?: any
  created_at: string
}
