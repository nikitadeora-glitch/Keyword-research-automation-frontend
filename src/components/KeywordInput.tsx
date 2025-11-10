'use client'

import { useState } from 'react'
import { startResearch } from '@/lib/api'

interface KeywordInputProps {
  onResearchStarted: (researchId: number) => void
}

export default function KeywordInput({ onResearchStarted }: KeywordInputProps) {
  const [keyword, setKeyword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!keyword.trim()) {
      setError('Please enter a keyword')
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      console.log('Starting research for keyword:', keyword.trim())
      const research = await startResearch(keyword.trim())
      console.log('Research created successfully:', research)
      console.log('Calling onResearchStarted with ID:', research.id)
      onResearchStarted(research.id)
      setKeyword('')
    } catch (err) {
      setError('Failed to start research. Please try again.')
      console.error('Error starting research:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="keyword" className="block text-sm font-medium text-gray-700 mb-2">
            Enter Seed Keyword
          </label>
          <div className="flex gap-3">
            <input
              id="keyword"
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="e.g., python programming, digital marketing, healthy recipes"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
              disabled={isSubmitting}
            />
            <button
              type="submit"
              disabled={isSubmitting || !keyword.trim()}
              className="px-8 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Researching...
                </span>
              ) : (
                'Research Keywords'
              )}
            </button>
          </div>
        </div>
        
        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}
        
        <p className="text-xs text-gray-500">
          💡 Tip: Try specific niches or questions for better results (e.g., "best running shoes for beginners")
        </p>
      </form>
    </div>
  )
}

