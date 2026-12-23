export type Health = { status: string; database: string }

export type Method = 'unet' | 'classic'

export type Room = { name: string; area_sqft: number; area_marla: number }

export type Results = {
  method: Method
  doors: number | null
  windows: number | null
  wall_lines: number
  pixels_per_foot: number
  rooms: Room[]
  total_sqft: number
  total_marla: number
}

export type Analysis = {
  id: number
  filename: string
  width_ft: number
  status: 'pending' | 'done' | 'failed'
  results: Results | null
  created_at: string
  image_url: string
  overlay_url: string | null
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, init)
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(typeof body?.detail === 'string' ? body.detail : `${response.status} ${response.statusText}`)
  }
  return response.json() as Promise<T>
}

export const getHealth = () => request<Health>('/health')

export const listAnalyses = () => request<Analysis[]>('/api/analyses')

export const getAnalysis = (id: string) => request<Analysis>(`/api/analyses/${id}`)

export function createAnalysis(file: File, widthFt: number, method: Method) {
  const body = new FormData()
  body.append('file', file)
  body.append('scale_ft', String(widthFt))
  body.append('method', method)
  return request<Analysis>('/api/analyses', { method: 'POST', body })
}
