import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock, Mail } from '@/components/icons'
import Logo from '@/components/Logo'
import { useSEO } from '@/hooks/useSEO'
import { useAuth } from '@/hooks/useAuth'
import { DEMO_CREDENTIALS } from '@/services/authService'

export default function AdminLogin() {
  useSEO({ title: 'Admin Login | Leba Lee Moses Services', description: 'Staff login for the Leba Lee Moses Services admin dashboard.' })
  const { authed, login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (authed) return <Navigate to="/admin" replace />

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const ok = await login({ email, password })
    setLoading(false)
    if (ok) navigate('/admin')
    else setError('Incorrect email or password. Please try again.')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-flow-gradient px-5 py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl sm:p-10"
      >
        <div className="flex justify-center">
          <Logo />
        </div>
        <h1 className="mt-7 text-center font-display text-2xl font-bold text-depth-900">Admin Login</h1>
        <p className="mt-1.5 text-center text-sm text-depth-900/50">Sign in to manage service requests.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block">
            <span className="mb-1.5 block font-display text-sm font-medium text-depth-900">Email</span>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-depth-900/30" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@lebaleemoses.co.bw"
                className="w-full rounded-xl border border-depth-900/15 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-current focus:outline-none focus:ring-2 focus:ring-current/20"
              />
            </div>
          </label>
          <label className="block">
            <span className="mb-1.5 block font-display text-sm font-medium text-depth-900">Password</span>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-depth-900/30" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-depth-900/15 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-current focus:outline-none focus:ring-2 focus:ring-current/20"
              />
            </div>
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 rounded-xl bg-mist px-4 py-3 font-mono text-[11px] leading-relaxed text-depth-900/45">
          Demo credentials — email: {DEMO_CREDENTIALS.email} · password: {DEMO_CREDENTIALS.password}
        </div>
      </motion.div>
    </div>
  )
}
