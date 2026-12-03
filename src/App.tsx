import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import { AppLayout } from '@/layouts/AppLayout'
import { ProtectedRoute } from '@/components/routing/ProtectedRoute'
import Landing from '@/pages/Landing'
import { Login, Signup } from '@/pages/Auth'

const ForgotPassword = lazy(() => import('@/pages/ForgotPassword'))
const ResetPassword = lazy(() => import('@/pages/ResetPassword'))
const AuthCallback = lazy(() => import('@/pages/AuthCallback'))
const Onboarding = lazy(() => import('@/pages/Onboarding'))
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const Exercises = lazy(() => import('@/pages/Exercises'))
const ExerciseDetail = lazy(() => import('@/pages/ExerciseDetail'))
const WorkoutBuilder = lazy(() => import('@/pages/WorkoutBuilder'))
const WorkoutDetail = lazy(() => import('@/pages/WorkoutDetail'))
const WorkoutRunner = lazy(() => import('@/pages/WorkoutRunner'))
const Plans = lazy(() => import('@/pages/Plans'))
const PlanBuilder = lazy(() => import('@/pages/PlanBuilder'))
const Progress = lazy(() => import('@/pages/Progress'))
const Profile = lazy(() => import('@/pages/Profile'))
const SessionDetail = lazy(() => import('@/pages/SessionDetail'))
const AiCoach = lazy(() => import('@/pages/AiCoach'))
const Nutrition = lazy(() => import('@/pages/Nutrition'))

function PageFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="w-7 h-7 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" aria-label="Loading page" />
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
        <BrowserRouter>
        <Suspense fallback={<PageFallback />}>
        <Routes>
          {/* Public routes */}
          <Route path="/"                element={<Landing />} />
          <Route path="/login"           element={<Login />} />
          <Route path="/signup"          element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password"  element={<ResetPassword />} />
          <Route path="/auth/callback"   element={<AuthCallback />} />

          {/* Protected standalone routes (No sidebar, onboarding permitted) */}
          <Route element={<ProtectedRoute requireOnboarding={false} />}>
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/workouts/:id/run" element={<WorkoutRunner />} />
            <Route path="/workouts/quick" element={<WorkoutRunner />} />
          </Route>

          {/* Protected app routes — require completed onboarding */}
          <Route element={<ProtectedRoute requireOnboarding={true} />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/workouts"  element={<Navigate to="/dashboard" replace />} />
              <Route path="/workouts/new" element={<WorkoutBuilder />} />
              <Route path="/workouts/:id" element={<WorkoutDetail />} />
              <Route path="/workouts/:id/edit" element={<WorkoutBuilder />} />
              <Route path="/plans" element={<Plans />} />
              <Route path="/plans/new" element={<PlanBuilder />} />
              <Route path="/exercises" element={<Exercises />} />
              <Route path="/exercises/:slug" element={<ExerciseDetail />} />
              <Route path="/nutrition" element={<Nutrition />} />
              <Route path="/history" element={<Navigate to="/progress" replace />} />
              <Route path="/history/:id" element={<SessionDetail />} />
              <Route path="/progress"  element={<Progress />} />
              <Route path="/ai-coach"  element={<AiCoach />} />
              <Route path="/profile"   element={<Profile />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  )
}
