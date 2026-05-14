import { getAccessToken } from '@/lib/session'

const API_BASE = import.meta.env.VITE_API_BASE ?? '/api'

export class ApiError extends Error {
  code: number
  status: number
  payload: unknown

  constructor(message: string, code: number, status: number, payload: unknown) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
    this.payload = payload
  }
}

export interface ApiEnvelope<T> {
  retcode: number
  message: string
  data: T
}

type RequestOptions = {
  auth?: boolean
}

function toBody(body: unknown) {
  if (
    body == null ||
    typeof body === 'string' ||
    body instanceof FormData ||
    body instanceof URLSearchParams ||
    body instanceof Blob
  ) {
    return body
  }

  return JSON.stringify(body)
}

export async function requestJson<T>(
  path: string,
  init: RequestInit = {},
  options: RequestOptions = {},
): Promise<T> {
  const headers = new Headers(init.headers)
  headers.set('Accept', 'application/json')

  if (options.auth !== false) {
    const token = getAccessToken()
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }
  }

  if (init.body && !(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    ...init,
    body: toBody(init.body),
    headers,
  })

  const payload = (await response.json().catch(() => ({}))) as ApiEnvelope<T>

  if (!response.ok || payload.retcode !== 0) {
    throw new ApiError(
      payload.message || `HTTP ${response.status}`,
      payload.retcode ?? response.status,
      response.status,
      payload,
    )
  }

  return payload.data
}

