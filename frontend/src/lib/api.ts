const API_URL = import.meta.env.VITE_API_URL || '/api'

export type ApiError = {
  message: string
  details?: unknown
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  const body = await response.json()

  if (!response.ok) {
    throw {
      message: body.message || 'Request failed',
      details: body.details,
    } satisfies ApiError
  }

  return body.data as T
}
