import { env } from '@/config/env'

type RequestOptions = RequestInit & {
  params?: Record<string, string | number | boolean | undefined>
}

function createUrl(path: string, params?: RequestOptions['params']) {
  const url = new URL(path, env.apiBaseUrl || window.location.origin)

  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.set(key, String(value))
    }
  })

  return url.toString()
}

export async function request<T>(path: string, options: RequestOptions = {}) {
  const { params, headers, ...init } = options
  const response = await fetch(createUrl(path, params), {
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    ...init,
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  return response.json() as Promise<T>
}
