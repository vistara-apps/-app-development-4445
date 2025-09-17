import React from 'react'
import { DollarSign, TrendingUp, TrendingDown, Calendar } from 'lucide-react'

const CostSummary = ({ variant = 'current', data = {} }) => {
  const {
    totalCost = 0,
    previousCost = 0,
    trend = 0,
    timeframe = '30 days'
  } = data

  const isIncreasing = trend > 0
  const trendPercentage = Math.abs(trend)

  if (variant === 'trend') {
    return (
      <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-dark-text">Cost Trend</h3>
          <div className="flex items-center space-x-1 text-dark-muted">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">{timeframe}</span>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-dark-muted">Current Period</span>
            <span className="text-xl font-bold text-dark-text">
              ${totalCost.toLocaleString()}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-dark-muted">Previous Period</span>
            <span className="text-lg text-dark-muted">
              ${previousCost.toLocaleString()}
            </span>
          </div>
          
          <div className="flex items-center justify-between pt-2 border-t border-dark-border">
            <span className="text-dark-muted">Change</span>
            <div className="flex items-center space-x-2">
              {isIncreasing ? (
                <TrendingUp className="w-4 h-4 text-red-500" />
              ) : (
                <TrendingDown className="w-4 h-4 text-green-500" />
              )}
              <span className={`font-semibold ${
                isIncreasing ? 'text-red-500' : 'text-green-500'
              }`}>
                {isIncreasing ? '+' : '-'}{trendPercentage.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-dark-text">Current Spend</h3>
        <DollarSign className="w-6 h-6 text-green-500" />
      </div>
      
      <div className="mb-2">
        <span className="text-3xl font-bold text-dark-text">
          ${totalCost.toLocaleString()}
        </span>
        <span className="text-dark-muted ml-2">this month</span>
      </div>
      
      <div className="flex items-center space-x-2">
        {isIncreasing ? (
          <>
            <TrendingUp className="w-4 h-4 text-red-500" />
            <span className="text-red-500 text-sm font-medium">
              +{trendPercentage.toFixed(1)}% from last month
            </span>
          </>
        ) : (
          <>
            <TrendingDown className="w-4 h-4 text-green-500" />
            <span className="text-green-500 text-sm font-medium">
              -{trendPercentage.toFixed(1)}% from last month
            </span>
          </>
        )}
      </div>
    </div>
  )
}

export default CostSummary