'use client'

import { useAuth } from '../../../contexts/AuthContext'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, Teacher, Course, Exam } from '../../../lib/supabase'
import { BookOpen, Calendar, BarChart3, Video, Users, LogOut, Bell, User } from 'lucide-react'

export default function StudentDashboard() {
  const { user, signOut } = useAuth()
  const router = useRouter()
  const [teacher, setTeacher] = useState<Teacher | null>(null)
  const [courses, setCourses] = useState<Course[]>([])
  const [exams, setExams] = useState<Exam[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }

    if (user.role !== 'student') {
      router.push('/dashboard')
      return
    }

    fetchStudentData()
  }, [user, router])

  const fetchStudentData = async () => {
    try {
      setLoading(true)
      
      // Fetch teacher information (this would typically come from a course enrollment or similar)
      const { data: teacherData } = await supabase
        .from('teachers')
        .select('*')
        .limit(1)
        .single()

      if (teacherData) {
        setTeacher(teacherData)
      }

      // Fetch courses (mock data for now - would come from enrollments)
      const { data: coursesData } = await supabase
        .from('courses')
        .select('*')
        .eq('is_published', true)
        .limit(4)

      if (coursesData) {
        setCourses(coursesData)
      }

      // Fetch upcoming exams
      const { data: examsData } = await supabase
        .from('exams')
        .select('*')
        .eq('is_published', true)
        .limit(5)

      if (examsData) {
        setExams(examsData)
      }

    } catch (error) {
      console.error('Error fetching student data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <BookOpen className="h-8 w-8 text-primary-600" />
              </div>
              <div className="ml-4 text-xl font-bold text-gray-900">Student Dashboard</div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <Bell className="h-6 w-6" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-primary-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {user?.email}
                </span>
              </div>
              <button
                onClick={handleSignOut}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-gray-500 hover:text-gray-700"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Sign out
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome back, Student!
          </h1>
          <p className="text-gray-600">
            Ready to continue your learning journey? Here's what's happening today.
          </p>
        </div>

        {/* Teacher Information */}
        {teacher && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Users className="h-5 w-5 mr-2 text-primary-600" />
              Your Teacher
            </h2>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">
                  {teacher.first_name} {teacher.last_name}
                </h3>
                <p className="text-sm text-gray-500">{teacher.specialization || 'General Education'}</p>
                <p className="text-sm text-gray-500">{teacher.phone_number || 'Contact information available'}</p>
              </div>
            </div>
            <div className="mt-4">
              <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700">
                Contact Teacher
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Courses Section */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-primary-600" />
              Your Courses
            </h2>
            <div className="space-y-4">
              {courses.length > 0 ? (
                courses.map((course) => (
                  <div key={course.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                    <h3 className="font-medium text-gray-900">{course.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{course.description}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-gray-400">{course.level}</span>
                      <button className="text-sm text-primary-600 hover:text-primary-700">
                        View Course
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">No courses enrolled yet.</p>
              )}
            </div>
          </div>

          {/* Exams Section */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2 text-primary-600" />
              Upcoming Exams
            </h2>
            <div className="space-y-4">
              {exams.length > 0 ? (
                exams.map((exam) => (
                  <div key={exam.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                    <h3 className="font-medium text-gray-900">{exam.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{exam.description}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-gray-400">{exam.duration} minutes</span>
                      <button className="text-sm text-primary-600 hover:text-primary-700">
                        Start Exam
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">No upcoming exams.</p>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors">
              <Video className="h-8 w-8 text-primary-600 mb-2" />
              <span className="text-sm font-medium">Watch Videos</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors">
              <BookOpen className="h-8 w-8 text-primary-600 mb-2" />
              <span className="text-sm font-medium">Study Materials</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors">
              <BarChart3 className="h-8 w-8 text-primary-600 mb-2" />
              <span className="text-sm font-medium">Progress Report</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
