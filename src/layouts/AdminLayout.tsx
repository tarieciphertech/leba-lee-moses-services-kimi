import { LogOut, LayoutDashboard } from '@/components/icons'
import Logo from '@/components/Logo'
import { useAuth } from '@/hooks/useAuth'
import { useNavigate } from 'react-router-dom'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-mist">
      <header className="sticky top-0 z-30 border-b border-depth-900/8 bg-white">
        <div className="container-page flex h-[68px] items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="hidden items-center gap-1.5 rounded-full bg-current/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-current sm:flex">
              <LayoutDashboard className="h-3 w-3" /> Admin
            </span>
          </div>
          <button
            onClick={() => {
              logout()
              navigate('/admin/login')
            }}
            className="flex items-center gap-2 rounded-full border border-depth-900/15 px-4 py-2 font-display text-sm font-medium text-depth-900/70 transition-colors hover:border-red-300 hover:text-red-500"
          >
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>
      </header>
      <main className="container-page py-10">{children}</main>
    </div>
  )
}
