import { useCallback, useState } from 'react'
import { isAuthenticated, login as loginService, logout as logoutService, type LoginPayload } from '@/services/authService'

export function useAuth() {
  const [authed, setAuthed] = useState(isAuthenticated())

  const login = useCallback(async (payload: LoginPayload) => {
    const ok = await loginService(payload)
    setAuthed(ok)
    return ok
  }, [])

  const logout = useCallback(() => {
    logoutService()
    setAuthed(false)
  }, [])

  return { authed, login, logout }
}
