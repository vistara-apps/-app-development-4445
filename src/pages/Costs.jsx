import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Chart from '../components/Chart'
import CostSummary from '../components/CostSummary'
import Table from '../components/Table'
import { DollarSign, TrendingUp, Lightbulb, CheckCircle, Clock, X } from 'lucide-react'

const Costs = () => {
  const { costs, recommendations, implementRecommendation } = useApp()
  const [activeTab, setActiveTab] = useState('overview')

  // Calculate cost summaries
  const currentMonthCost = costs.reduce((sum, cost) => sum + cost.daily_cost, 0)
  const lastMonthCost = currentMonthCost * 0.89 // Mock previous month
  const costTrend = ((currentMonthCost - lastMonthCost) / lastMonthCost) * 100

  const costSummaryData = {
    totalCost: currentMonthCost,
    previousCost: lastMonthCost,
    trend: costTrend,
    timeframe: '30 days'
  }

  // Prepare chart data
  const costChartData = costs.map(cost => ({
    timestamp: cost.timestamp,
    daily_cost: cost.daily_cost,
    compute_cost: cost.compute_cost,
    storage_cost: cost.storage_cost,
    network_cost: cost.network_cost
  }))

  // Recommendations table columns
  const recommendationColumns = [
    {
      header: 'Recommendation',
      accessor: 'description',
      render: (value) => (
        <div className="max-w-md">
          <span className="text-sm text-dark-text">{value}</span>
        </div>
      )
    },
    {
      header: 'Potential Savings',
      accessor: 'potential_savings',
      render: (value) => (
        <span className="text-sm font-semibold text-green-500">
          ${value.toFixed(2)}/month
        </span>
      )
    },
    {
      header: 'Confidence',
      accessor: 'confidence',
      render: (value) => (
        <span className="text-sm text-dark-text">
          {(value * 100).toFixed(0)}%
        </span>
      )
    },
    {
      header: 'Type',
      accessor: 'type',
      render: (value) => (
        <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
          {value.replace('_', ' ')}
        </span>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (value) => (
        <div className="flex items-center space-x-1">
          {value === 'implemented' ? (
            <>
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-500">Implemented</span>
            </>
          ) : (
            <>
              <Clock className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-yellow-500">Pending</span>
            </>
          )}
        </div>
      )
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (value, row) => (
        row.status === 'pending' ? (
          <button
            onClick={() => implementRecommendation(row.recommendation_id)}
            className="text-sm bg-primary text-white px-3 py-1 rounded hover:bg-primary/80 transition-colors"
          >
            Implement
          </button>
        ) : null
      )
    }
  ]

  // Calculate total potential savings
  const totalPotentialSavings = recommendations
    .filter(rec => rec.status === 'pending')
    .reduce((sum, rec) => sum + rec.potential_savings, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Cost Optimization</h1>
          <p className="text-dark-muted mt-1">Monitor spending and optimize cloud costs</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm">Monthly Cost</p>
              <p className="text-2xl font-bold text-dark-text">
                ${currentMonthCost.toFixed(0)}
              </p>
              <p className={`text-sm ${costTrend > 0 ? 'text-red-500' : 'text-green-500'}`}>
                {costTrend > 0 ? '+' : ''}{costTrend.toFixed(1)}% vs last month
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm">Potential Savings</p>
              <p className="text-2xl font-bold text-dark-text">
                ${totalPotentialSavings.toFixed(0)}
              </p>
              <p className="text-green-500 text-sm">Per month</p>
            </div>
            <Lightbulb className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm">Recommendations</p>
              <p className="text-2xl font-bold text-dark-text">
                {recommendations.filter(rec => rec.status === 'pending').length}
              </p>
              <p className="text-blue-500 text-sm">Active</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-dark-border">
        <nav className="-mb-px flex space-x-8">
          {['overview', 'recommendations', 'anomalies'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                py-2 px-1 border-b-2 font-medium text-sm capitalize transition-colors
                ${activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-dark-muted hover:text-dark-text hover:border-dark-muted'
                }
              `}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-4">
                  Daily Cost Trend (30 days)
                </h3>
                <Chart
                  variant="area"
                  data={costChartData}
                  dataKey="daily_cost"
                  color="#f59e0b"
                  height={300}
                />
              </div>
            </div>
            
            <div className="space-y-6">
              <CostSummary variant="current" data={costSummaryData} />
              <CostSummary variant="trend" data={costSummaryData} />
            </div>
          </div>

          {/* Cost Breakdown */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">
              Cost Breakdown by Category
            </h3>
            <Chart
              variant="bar"
              data={costChartData.slice(-7)}
              dataKey="compute_cost"
              color="#10b981"
              height={250}
            />
          </div>
        </div>
      )}

      {/* Recommendations Tab */}
      {activeTab === 'recommendations' && (
        <div className="space-y-6">
          <div className="bg-blue-500/10 border border-blue-500 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Lightbulb className="w-6 h-6 text-blue-500 mt-1" />
              <div>
                <h3 className="font-semibold text-blue-400">AI-Powered Recommendations</h3>
                <p className="text-blue-300 text-sm mt-1">
                  Based on usage patterns and industry best practices, we've identified 
                  opportunities to save ${totalPotentialSavings.toFixed(2)} per month.
                </p>
              </div>
            </div>
          </div>

          <Table
            variant="data"
            columns={recommendationColumns}
            data={recommendations}
          />
        </div>
      )}

      {/* Anomalies Tab */}
      {activeTab === 'anomalies' && (
        <div className="space-y-6">
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">
              Cost Anomaly Detection
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-4 bg-red-500/10 border border-red-500 rounded-lg">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-red-400">Unusual Compute Spike</h4>
                    <span className="text-xs text-red-400">2 hours ago</span>
                  </div>
                  <p className="text-red-300 text-sm mt-1">
                    Compute costs increased by 280% compared to normal baseline. 
                    Investigate EC2 instance scaling behavior.
                  </p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-red-400 text-sm font-medium">Impact: $156.23</span>
                    <button className="text-red-400 hover:text-red-300 text-sm underline">
                      Investigate
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 bg-yellow-500/10 border border-yellow-500 rounded-lg">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-yellow-400">Storage Growth Pattern</h4>
                    <span className="text-xs text-yellow-400">6 hours ago</span>
                  </div>
                  <p className="text-yellow-300 text-sm mt-1">
                    Storage costs growing 15% faster than expected. 
                    Consider data lifecycle policies.
                  </p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-yellow-400 text-sm font-medium">Trend: +15%</span>
                    <button className="text-yellow-400 hover:text-yellow-300 text-sm underline">
                      Review
                    </button>
                  </div>
                </div>
              </div>

              <div className="text-center py-8 text-dark-muted">
                <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No other anomalies detected in the last 24 hours</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Costs