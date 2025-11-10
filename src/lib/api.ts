import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

console.log('API Configuration:', {
  API_URL,
  baseURL: `${API_URL}/api`
})

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    const method = response.config.method?.toUpperCase()
    const url = response.config.url
    const status = response.status
    const dataSize = JSON.stringify(response.data).length
    
    console.log(`✅ ${method} ${url} → ${status} (${(dataSize / 1024).toFixed(1)}KB)`)
    
    return response
  },
  (error) => {
    const method = error.config?.method?.toUpperCase()
    const url = error.config?.url
    const status = error.response?.status || 'Network Error'
    
    console.error(`❌ ${method} ${url} → ${status}`, error.message)
    
    return Promise.reject(error)
  }
)

export interface Keyword {
  id: number
  keyword: string
  source: 'google_suggest' | 'paa' | 'reddit'
  search_volume: number | null
  difficulty: number | null
  trend_direction: 'up' | 'down' | 'stable' | 'unknown'
  url: string | null
  created_at: string
}

export interface KeywordResearch {
  id: number
  seed_keyword: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  created_at: string
  updated_at: string
  error_message: string | null
  keywords: Keyword[]
  keyword_count: number
}

export interface ResearchStats {
  total_keywords: number
  status: string
  avg_search_volume: number | null
  avg_difficulty: number | null
  source_breakdown: Array<{ source: string; count: number }>
  trend_breakdown: Array<{ trend_direction: string; count: number }>
  keywords_with_volume: number
  keywords_with_difficulty: number
}

// API Functions
export const startResearch = async (seedKeyword: string): Promise<KeywordResearch> => {
  const response = await api.post('/research/', { seed_keyword: seedKeyword })
  return response.data
}

export const getResearch = async (researchId: number): Promise<KeywordResearch> => {
  const response = await api.get(`/research/${researchId}/`)
  return response.data
}

export const getResearchStats = async (researchId: number): Promise<ResearchStats> => {
  const response = await api.get(`/research/${researchId}/stats/`)
  return response.data
}

export const exportResearchCSV = async (researchId: number): Promise<Blob> => {
  const response = await api.get(`/research/${researchId}/export/`, {
    responseType: 'blob',
  })
  return response.data
}

export const listResearch = async (): Promise<KeywordResearch[]> => {
  const response = await api.get('/research/')
  return response.data
}

export const deleteResearch = async (researchId: number): Promise<void> => {
  await api.delete(`/research/${researchId}/`)
}

