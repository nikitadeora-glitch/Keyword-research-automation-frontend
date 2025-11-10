import { useQuery } from '@tanstack/react-query'
import { getResearch, getResearchStats, KeywordResearch, ResearchStats } from '@/lib/api'

export function useKeywordResearch(researchId: number | null) {
  return useQuery<KeywordResearch>({
    queryKey: ['research', researchId],
    queryFn: () => getResearch(researchId!),
    enabled: !!researchId,
    refetchInterval: (query) => {
      // Poll every 2 seconds if still processing or pending
      const data = query.state.data
      if (!data || data.status === 'processing' || data.status === 'pending') {
        return 2000  // Poll every 2 seconds
      }
      return false  // Stop polling when completed or failed
    },
    staleTime: 0,  // Always consider data stale
    gcTime: 0,  // Don't cache
  })
}

export function useResearchStats(researchId: number | null) {
  return useQuery<ResearchStats>({
    queryKey: ['research-stats', researchId],
    queryFn: () => getResearchStats(researchId!),
    enabled: !!researchId,
    refetchInterval: (query) => {
      // Poll every 2 seconds if still processing or pending
      const data = query.state.data
      if (!data || data.status === 'processing' || data.status === 'pending') {
        return 2000  // Poll every 2 seconds
      }
      return false  // Stop polling when completed
    },
    staleTime: 0,  // Always consider data stale
    gcTime: 0,  // Don't cache
  })
}

