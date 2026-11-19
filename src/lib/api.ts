const BASE_URL = 'http://localhost:3000'

async function request<T = any>(endpoint: string, options: RequestInit = {}): Promise<{ data: T }> {
  const headers = new Headers({
    'Content-Type': 'application/json',
    ...options.headers,
  })

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  const data = await response.json()
  return { data }
}

export const api = {
  get: <T = any>(url: string) => request<T>(url),
  post: <T = any>(url: string, body: unknown) => request<T>(url, {
    method: 'POST',
    body: JSON.stringify(body),
  }),
}