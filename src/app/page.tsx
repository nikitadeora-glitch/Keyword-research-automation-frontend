'use client'

import { useState } from 'react'
import KeywordInput from '@/components/KeywordInput'
import KeywordTable from '@/components/KeywordTable'
import TrendChart from '@/components/TrendChart'
import ExportButton from '@/components/ExportButton'
import StatsCards from '@/components/StatsCards'
import { useKeywordResearch, useResearchStats } from '@/hooks/useKeywordResearch'

export default function Home() {
  const [researchId, setResearchId] = useState<number | null>(null)
  const { data: research, isLoading, refetch } = useKeywordResearch(researchId)
  const { data: stats } = useResearchStats(researchId)

  const handleStartResearch = (id: number) => {
    console.log('Starting research with ID:', id)
    setResearchId(id)
  }

  const handleReset = () => {
    setResearchId(null)
  }

  const handleManualRefresh = () => {
    console.log('Manual refresh triggered')
    refetch()
  }

  // Manual test function to load research ID 13
  const testLoadResearch = () => {
    console.log('✅ Loading research ID 13 (77 keywords)...')
    setResearchId(13)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                🔍 Keyword Research Tool
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Discover keywords from Google Suggest, People Also Ask, and Reddit
              </p>
            </div>
            {researchId && (
              <button
                onClick={handleReset}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                New Search
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Input - Show when no results */}
        {!researchId && (
          <div className="mb-8">
            <KeywordInput onResearchStarted={handleStartResearch} />
            
            {/* Debug: Test button to load existing research */}
            <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800 mb-2">🧪 Debug Mode: Test with existing data</p>
              <div className="flex gap-3">
                <button
                  onClick={testLoadResearch}
                  className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
                >
                  Load Research ID 13 (77 keywords)
                </button>
                <button
                  onClick={() => setResearchId(16)}
                  className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
                >
                  Load Research ID 16 (burger - 73 keywords)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Status Display */}
        {researchId && research && (
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="text-sm font-medium text-blue-900">
                  Status: <span className="capitalize">{research.status}</span>
                </div>
                {research.keywords && (
                  <div className="text-sm text-blue-700">
                    Keywords found: {research.keywords.length}
                  </div>
                )}
              </div>
              <button
                onClick={handleManualRefresh}
                className="px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded hover:bg-blue-200 transition-colors"
              >
                🔄 Refresh
              </button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {(isLoading || research?.status === 'processing' || research?.status === 'pending') && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-600 mb-4"></div>
              <div className="absolute top-0 left-0 animate-spin rounded-full h-16 w-16 border-r-4 border-green-500" style={{animationDirection: 'reverse'}}></div>
            </div>
            <p className="text-lg font-semibold text-gray-800 mt-4">
              {research?.status === 'processing' 
                ? '🔍 Searching Google...' 
                : research?.status === 'pending'
                ? '⏳ Starting...'
                : 'Loading...'}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Usually takes 3-5 seconds
            </p>
            {research?.status === 'processing' && (
              <div className="mt-4 bg-blue-50 px-6 py-3 rounded-lg">
                <p className="text-xs text-blue-700">
                  Fetching keyword suggestions from Google Autocomplete...
                </p>
              </div>
            )}
          </div>
        )}

        {/* Results */}
        {research && research.status === 'completed' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            {stats && stats.total_keywords > 0 && <StatsCards stats={stats} />}

            {/* Chart */}
            {research.keywords && research.keywords.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Keyword Trends
                  </h2>
                  <ExportButton researchId={researchId!} />
                </div>
                <TrendChart keywords={research.keywords} />
              </div>
            )}

            {/* Table */}
            {research.keywords && research.keywords.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b">
                  <h2 className="text-xl font-semibold text-gray-900">
                    All Keywords ({research.keywords.length})
                  </h2>
                </div>
                <KeywordTable keywords={research.keywords} />
              </div>
            )}

            {/* No Results */}
            {(!research.keywords || research.keywords.length === 0) && (
              <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
                <p className="text-gray-500">No keywords found</p>
              </div>
            )}
          </div>
        )}

        {/* Error State */}
        {research && research.status === 'failed' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <p className="text-red-800 font-medium">Research Failed</p>
            <p className="text-red-600 text-sm mt-2">
              {research.error_message || 'An error occurred during research'}
            </p>
            <button
              onClick={handleReset}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </main>
  )
}

