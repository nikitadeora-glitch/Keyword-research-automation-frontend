'use client'

import { ResearchStats } from '@/lib/api'

interface StatsCardsProps {
  stats: ResearchStats
}

export default function StatsCards({ stats }: StatsCardsProps) {
  // Safety check: return null if stats are incomplete
  if (!stats || stats.total_keywords === 0) {
    return null
  }

  const cards = [
    {
      title: 'Total Keywords',
      value: stats.total_keywords.toLocaleString(),
      icon: '🔤',
      color: 'blue',
    },
    {
      title: 'Avg. Search Volume',
      value: stats.avg_search_volume 
        ? Math.round(stats.avg_search_volume).toLocaleString() 
        : 'N/A',
      icon: '📊',
      color: 'green',
    },
    {
      title: 'Avg. Difficulty',
      value: stats.avg_difficulty 
        ? `${Math.round(stats.avg_difficulty)}/100` 
        : 'N/A',
      icon: '🎯',
      color: 'orange',
    },
    {
      title: 'Sources',
      value: stats.source_breakdown?.length?.toString() || '0',
      icon: '🌐',
      color: 'purple',
    },
  ]

  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    orange: 'bg-orange-50 text-orange-600',
    purple: 'bg-purple-50 text-purple-600',
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600 mb-1">
                {card.title}
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {card.value}
              </p>
            </div>
            <div className={`w-12 h-12 rounded-full ${colorClasses[card.color]} flex items-center justify-center text-2xl`}>
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

