'use client'

import { useState, useMemo } from 'react'
import { Keyword } from '@/lib/api'

interface KeywordTableProps {
  keywords: Keyword[]
}

type SortField = 'keyword' | 'search_volume' | 'difficulty'
type SortDirection = 'asc' | 'desc'
type SourceFilter = 'all' | 'google_suggest' | 'paa' | 'reddit'

export default function KeywordTable({ keywords }: KeywordTableProps) {
  const [sortField, setSortField] = useState<SortField>('search_volume')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const filteredAndSortedKeywords = useMemo(() => {
    let filtered = keywords

    // Filter by source
    if (sourceFilter !== 'all') {
      filtered = filtered.filter(kw => kw.source === sourceFilter)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(kw => 
        kw.keyword.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Sort
    return [...filtered].sort((a, b) => {
      let aVal: any = a[sortField]
      let bVal: any = b[sortField]

      // Handle null values
      if (aVal === null || aVal === undefined) return 1
      if (bVal === null || bVal === undefined) return -1

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase()
        bVal = bVal.toLowerCase()
      }

      if (sortDirection === 'asc') {
        return aVal > bVal ? 1 : -1
      } else {
        return aVal < bVal ? 1 : -1
      }
    })
  }, [keywords, sortField, sortDirection, sourceFilter, searchTerm])

  const getSourceBadge = (source: string) => {
    const badges: Record<string, { label: string; color: string }> = {
      google_suggest: { label: 'Google', color: 'bg-blue-100 text-blue-800' },
      paa: { label: 'PAA', color: 'bg-green-100 text-green-800' },
      reddit: { label: 'Reddit', color: 'bg-orange-100 text-orange-800' },
    }
    const badge = badges[source] || { label: source, color: 'bg-gray-100 text-gray-800' }
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badge.color}`}>
        {badge.label}
      </span>
    )
  }

  const getTrendIcon = (trend: string) => {
    const icons: Record<string, string> = {
      up: '📈',
      down: '📉',
      stable: '➡️',
      unknown: '❓',
    }
    return icons[trend] || '❓'
  }

  const getDifficultyColor = (difficulty: number | null) => {
    if (!difficulty) return 'text-gray-400'
    if (difficulty < 30) return 'text-green-600'
    if (difficulty < 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="overflow-hidden">
      {/* Filters */}
      <div className="p-4 bg-gray-50 border-b space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Search keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-sm"
          />
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as SourceFilter)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-sm bg-white"
          >
            <option value="all">All Sources</option>
            <option value="google_suggest">Google Suggest</option>
            <option value="paa">People Also Ask</option>
            <option value="reddit">Reddit</option>
          </select>
        </div>
        <p className="text-xs text-gray-500">
          Showing {filteredAndSortedKeywords.length} of {keywords.length} keywords
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('keyword')}
              >
                <div className="flex items-center gap-2">
                  Keyword
                  {sortField === 'keyword' && (
                    <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Source
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('search_volume')}
              >
                <div className="flex items-center gap-2">
                  Volume
                  {sortField === 'search_volume' && (
                    <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('difficulty')}
              >
                <div className="flex items-center gap-2">
                  Difficulty
                  {sortField === 'difficulty' && (
                    <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trend
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredAndSortedKeywords.map((keyword) => (
              <tr key={keyword.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    {keyword.url ? (
                      <a 
                        href={keyword.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-primary-600 hover:underline"
                      >
                        {keyword.keyword}
                      </a>
                    ) : (
                      keyword.keyword
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  {getSourceBadge(keyword.source)}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {keyword.search_volume?.toLocaleString() || 'N/A'}
                </td>
                <td className={`px-6 py-4 text-sm font-medium ${getDifficultyColor(keyword.difficulty)}`}>
                  {keyword.difficulty !== null ? `${keyword.difficulty}/100` : 'N/A'}
                </td>
                <td className="px-6 py-4 text-sm">
                  <span title={keyword.trend_direction}>
                    {getTrendIcon(keyword.trend_direction)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredAndSortedKeywords.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No keywords match your filters
        </div>
      )}
    </div>
  )
}

