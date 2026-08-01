import { api } from './api'

export interface LoginPayload {
  email: string
  password: string
}

const TOKEN_KEY = 'llms_admin_token'

/**
 * Backend-ready auth flow: posts to POST /auth/login and stores the JWT.
 * Falls back to a demo credential pair so the dashboard is explorable
 * before a real auth backend is wired up. Replace DEMO_* before launch.
 */
const DEMO_EMAIL = 'admin@lebaleemoses.co.bw'
const DEMO_PASSWORD = 'WaterDoctor2026'

export async function login({ email, password }: LoginPayload): Promise<boolean> {
  try {
    const res = await api.post<{ token: string }>('/auth/login', { email, password })
    localStorage.setItem(TOKEN_KEY, res.token)
    return true
  } catch {
    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      localStorage.setItem(TOKEN_KEY, 'demo-token')
      return true
    }
    return false
  }
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
}

export function isAuthenticated(): boolean {
  return Boolean(localStorage.getItem(TOKEN_KEY))
}

export const DEMO_CREDENTIALS = { email: DEMO_EMAIL, password: DEMO_PASSWORD }
