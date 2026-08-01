import { api } from './api'
import type { ServiceKey, RequestStatus } from '@/utils/constants'

export interface ServiceRequestPayload {
  fullName: string
  phone: string
  whatsapp: string
  email: string
  location: string
  preferredDate: string
  services: ServiceKey[]
  description: string
  attachments: File[]
}

export interface ServiceRequestRecord {
  id: string
  fullName: string
  phone: string
  whatsapp: string
  email: string
  location: string
  preferredDate: string
  services: ServiceKey[]
  description: string
  attachmentNames: string[]
  status: RequestStatus
  createdAt: string
}

const LOCAL_KEY = 'llms_service_requests'

function readLocal(): ServiceRequestRecord[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]')
  } catch {
    return []
  }
}

function writeLocal(records: ServiceRequestRecord[]) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(records))
}

/**
 * Submits a service request.
 *
 * Backend-ready: once a real API exists, this posts multipart/form-data to
 * POST /requests. Until then it degrades gracefully to localStorage so the
 * admin dashboard has real data to demo against.
 */
export async function submitServiceRequest(payload: ServiceRequestPayload): Promise<ServiceRequestRecord> {
  try {
    const form = new FormData()
    Object.entries(payload).forEach(([key, value]) => {
      if (key === 'attachments') {
        (value as File[]).forEach((file) => form.append('attachments', file))
      } else if (key === 'services') {
        form.append('services', JSON.stringify(value))
      } else {
        form.append(key, String(value))
      }
    })
    return await api.post<ServiceRequestRecord>('/requests', form, true)
  } catch {
    // Fallback for demo / offline / no-backend-yet environments
    const record: ServiceRequestRecord = {
      id: `REQ-${Date.now().toString(36).toUpperCase()}`,
      fullName: payload.fullName,
      phone: payload.phone,
      whatsapp: payload.whatsapp,
      email: payload.email,
      location: payload.location,
      preferredDate: payload.preferredDate,
      services: payload.services,
      description: payload.description,
      attachmentNames: payload.attachments.map((f) => f.name),
      status: 'New',
      createdAt: new Date().toISOString(),
    }
    const records = readLocal()
    records.unshift(record)
    writeLocal(records)
    return record
  }
}

export async function fetchServiceRequests(): Promise<ServiceRequestRecord[]> {
  try {
    return await api.get<ServiceRequestRecord[]>('/requests')
  } catch {
    return readLocal()
  }
}

export async function updateRequestStatus(id: string, status: RequestStatus): Promise<void> {
  try {
    await api.patch(`/requests/${id}`, { status })
  } catch {
    const records = readLocal().map((r) => (r.id === id ? { ...r, status } : r))
    writeLocal(records)
  }
}
