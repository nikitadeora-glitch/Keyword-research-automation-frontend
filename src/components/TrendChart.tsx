'use client'

import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Keyword } from '@/lib/api'

interface TrendChartProps {
  keywords: Keyword[]
}

export default function TrendChart({ keywords }: TrendChartProps) {
  const chartData = useMemo(() => {
    // Group by source
    const sourceData: Record<string, { source: string; count: number; avgVolume: number; avgDifficulty: number }> = {}

    keywords.forEach(kw => {
      if (!sourceData[kw.source]) {
        sourceData[kw.source] = {
          source: kw.source,
          count: 0,
          avgVolume: 0,
          avgDifficulty: 0,
        }
      }
      sourceData[kw.source].count++
      if (kw.search_volume) {
        sourceData[kw.source].avgVolume += kw.search_volume
      }
      if (kw.difficulty) {
        sourceData[kw.source].avgDifficulty += kw.difficulty
      }
    })

    // Calculate averages
    return Object.values(sourceData).map(data => ({
      source: data.source.replace('_', ' ').toUpperCase(),
      'Keywords Found': data.count,
      'Avg Volume': Math.round(data.avgVolume / data.count) || 0,
      'Avg Difficulty': Math.round(data.avgDifficulty / data.count) || 0,
    }))
  }, [keywords])

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="source" />
          <YAxis yAxisId="left" orientation="left" stroke="#0ea5e9" />
          <YAxis yAxisId="right" orientation="right" stroke="#f59e0b" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #e5e7eb',
              borderRadius: '8px'
            }}
          />
          <Legend />
          <Bar yAxisId="left" dataKey="Keywords Found" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
          <Bar yAxisId="right" dataKey="Avg Difficulty" fill="#f59e0b" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

