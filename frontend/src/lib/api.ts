export type Health = { status: string; database: string }

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, init)
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`)
  return response.json() as Promise<T>
}

export const getHealth = () => request<Health>('/health')

export function createAnalysis(file: File, widthFt: number) {
  const body = new FormData()
  body.append('file', file)
  body.append('scale_ft', String(widthFt))
  return request<unknown>('/api/analyses', { method: 'POST', body })
}
