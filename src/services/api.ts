/**
 * Base API client.
 *
 * This is the single point of contact between the frontend and a future
 * REST backend. Swap BASE_URL for your real API origin and every service
 * file in this folder will start talking to it — no other code changes.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

function authHeaders(): Record<string, string> {
  const token = localStorage.getItem('llms_admin_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new ApiError(body.message || `Request failed with ${res.status}`, res.status)
  }
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export const api = {
  get: <T,>(path: string) =>
    fetch(`${BASE_URL}${path}`, { headers: { ...authHeaders() } }).then((r) => handle<T>(r)),

  post: <T,>(path: string, data: unknown, isFormData = false) =>
    fetch(`${BASE_URL}${path}`, {
      method: 'POST',
      headers: isFormData ? { ...authHeaders() } : { 'Content-Type': 'application/json', ...authHeaders() },
      body: isFormData ? (data as FormData) : JSON.stringify(data),
    }).then((r) => handle<T>(r)),

  patch: <T,>(path: string, data: unknown) =>
    fetch(`${BASE_URL}${path}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(data),
    }).then((r) => handle<T>(r)),

  delete: <T,>(path: string) =>
    fetch(`${BASE_URL}${path}`, { method: 'DELETE', headers: { ...authHeaders() } }).then((r) => handle<T>(r)),
}
